import { NextResponse } from "next/server";
import { generateText, Output } from "ai";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { getModels } from "@/lib/ai-config";
import { getPartPrices } from "@/lib/search";
import {
  checkEmergency,
  buildEmergencyResponse,
  enforceSafetyFlags,
} from "@/lib/safety";
import { saveDiagnosis } from "@/lib/supabase";

// ──────────────────────────────────────────────────────────────────────────────
// Rate limit – 8 request per jam per pengguna (berdasarkan IP terpercaya)
// ──────────────────────────────────────────────────────────────────────────────
// ponytail: in-memory Map untuk rate limiting; upgrade ke Upstash/Redis saat butuh persistent multi-instance state
const rateLimit = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const limit = rateLimit.get(ip);
  if (!limit || now > limit.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + 60 * 60 * 1000 });
    return false;
  }
  if (limit.count >= 8) return true;
  limit.count++;
  return false;
}

function getClientIp(req: Request): string {
  // Hanya gunakan header tepercaya dari reverse proxy / edge server yang di-overwrite oleh infrastruktur
  // Client TIDAK bisa memalsukan header ini karena ditimpa di edge:
  const cfIp = req.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const vercelIp = req.headers.get("x-vercel-forwarded-for");
  if (vercelIp) return vercelIp.split(",")[0].trim();

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  // x-forwarded-for sengaja diabaikan karena mudah dipalsukan oleh client
  return "127.0.0.1";
}

// ──────────────────────────────────────────────────────────────────────────────
// Schema input
// ──────────────────────────────────────────────────────────────────────────────
const historyMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().max(2000),
});

const inputSchema = z.object({
  motor: z.string().min(2).max(100),
  message: z.string().min(1).max(1000),
  history: z.array(historyMessageSchema).max(10).default([]),
  // Jumlah giliran "tanya" yang sudah terjadi sebelum pesan ini
  askCount: z.number().int().min(0).max(2).default(0),
});

// ──────────────────────────────────────────────────────────────────────────────
// Schema output – dua varian yang dibedakan oleh field "jenis"
// ──────────────────────────────────────────────────────────────────────────────
const tanyaSchema = z.object({
  jenis: z.literal("tanya"),
  pertanyaan: z.string(),
  opsi: z.array(z.string()).min(2).max(4),
});

const hasilSchema = z.object({
  jenis: z.literal("hasil"),
  mode: z.enum(["perbaikan", "modifikasi"]),
  ringkasan: z.string(),
  kemungkinan_penyebab: z.array(z.string()),
  tingkat_keparahan: z.enum(["ringan", "sedang", "berat"]),
  keputusan: z.object({
    label: z.enum([
      "Bisa servis sendiri",
      "Cek sendiri dulu, ke bengkel jika tidak membaik",
      "Wajib ke bengkel",
    ]),
    alasan: z.string(),
  }),
  bisa_diy: z.boolean(),
  langkah_diy: z.array(z.string()),
  wajib_ke_bengkel: z.boolean(),
  sparepart: z.array(
    z.object({
      // komponen: nama komponen yang sama untuk setiap pilihan (mis. "V-Belt CVT")
      komponen: z.string(),
      nama: z.string(),
      tingkat: z.enum(["standar", "aftermarket", "racing"]),
      // fungsi: part ini untuk apa dan menggantikan apa
      fungsi: z.string(),
      // performa: bedanya dengan pilihan lain (tarikan, grip, respons)
      performa: z.string(),
      catatan_keawetan: z.string(),
      catatan_kecocokan: z.string(),
      // nama_jasa: kata kunci untuk lookup tabel biaya jasa; null jika tidak ada
      nama_jasa: z.string().nullable(),
    })
  ),
  // Pertanyaan penutup: budget + preferensi urutan (termurah/termahal). Opsional untuk data lama.
  pertanyaan_lanjutan: z.string().nullable().optional(),
  disclaimer: z.string(),
});

const outputSchema = z.discriminatedUnion("jenis", [tanyaSchema, hasilSchema]);

// ──────────────────────────────────────────────────────────────────────────────
// Helpers – baca file statis
// ──────────────────────────────────────────────────────────────────────────────
function readFile(filePath: string): string {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return "";
  }
}

// Parse tabel Markdown biaya-jasa.md → Map<keyword lowercase, {min,max}>
function parseBiayaJasa(
  md: string
): Map<string, { min: number; max: number }> {
  const map = new Map<string, { min: number; max: number }>();
  const lines = md.split("\n");
  for (const line of lines) {
    const cols = line
      .split("|")
      .map((c) => c.trim())
      .filter(Boolean);
    // Baris data: 4 kolom, kolom ke-2 dan ke-3 adalah angka
    if (cols.length >= 3) {
      const minStr = cols[1].replace(/\./g, "").replace(",", ".");
      const maxStr = cols[2].replace(/\./g, "").replace(",", ".");
      const minVal = parseInt(minStr, 10);
      const maxVal = parseInt(maxStr, 10);
      if (!isNaN(minVal) && !isNaN(maxVal) && minVal > 0) {
        map.set(cols[0].toLowerCase(), { min: minVal, max: maxVal });
      }
    }
  }
  return map;
}

// Cari baris paling relevan di tabel berdasarkan nama_jasa
function lookupBiayaJasa(
  namaJasa: string | null,
  table: Map<string, { min: number; max: number }>
): { min: number; max: number } | null {
  if (!namaJasa) return null;
  const keyword = namaJasa.toLowerCase();
  // Exact match dulu
  if (table.has(keyword)) return table.get(keyword)!;
  // Partial match
  for (const [key, val] of table) {
    if (keyword.includes(key) || key.includes(keyword)) return val;
  }
  return null;
}

// ──────────────────────────────────────────────────────────────────────────────
// POST handler
// ──────────────────────────────────────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_MODEL || !process.env.GEMINI_FALLBACK_MODEL) {
      return NextResponse.json(
        { error: "Konfigurasi AI belum lengkap di server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const parsed = inputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Input tidak valid." }, { status: 400 });
    }

    const { motor, message, history, askCount } = parsed.data;
    const ip = getClientIp(req);

    // ── Safety Check — SEBELUM Gemini dipanggil ──────────────────────────────
    // Layer deterministik: keyword matching murni, <1ms, immune terhadap prompt injection.
    const safetyResult = checkEmergency(message, history);
    if (safetyResult.isEmergency && safetyResult.scenario) {
      return NextResponse.json(
        buildEmergencyResponse(safetyResult.scenario, motor),
        { status: 200 }
      );
    }
    // ─────────────────────────────────────────────────────────────────────────

    // ── Rate Limit Check — Batas 8 request per jam per pengguna ──────────────
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Batas penggunaan tercapai (maksimal 8 konsultasi per jam). Silakan coba lagi nanti." },
        { status: 429 }
      );
    }
    // ─────────────────────────────────────────────────────────────────────────

    const { primaryModel, fallbackModel } = getModels();

    // Bangun system prompt
    const systemPrompt = readFile(
      path.join(process.cwd(), "prompts", "chat.md")
    );

    const biayaJasaMd = readFile(
      path.join(process.cwd(), "knowledge", "biaya-jasa.md")
    );
    const biayaJasaTable = parseBiayaJasa(biayaJasaMd);

    // Instruksi tambahan berdasarkan askCount
    const clarificationNote =
      askCount >= 2
        ? "\n\nPENTING: Kamu sudah bertanya 2 kali. Giliran ini WAJIB memberikan jenis \"hasil\", bukan \"tanya\"."
        : askCount === 0
        ? "\n\n## Status Klarifikasi\nKamu sudah bertanya 0 kali. Ini giliran pertama. " +
          "WAJIB pakai jenis \"tanya\" dulu dan ajukan satu pertanyaan klarifikasi yang paling penting " +
          "(standar/racing, part yang sudah diganti, atau preferensi standar/racing). " +
          "Jangan langsung memberi jenis \"hasil\" kecuali pengguna sudah menyebutkan ketiga hal itu sekaligus."
        : "\n\n## Status Klarifikasi\nKamu sudah bertanya 1 kali. Kamu masih boleh mengajukan 1 pertanyaan klarifikasi lagi, " +
          "atau langsung memberi jenis \"hasil\" jika informasi sudah cukup. Jangan mengulang pertanyaan yang sudah dijawab.";

    const systemFull = `${systemPrompt}

## Data Motor Pengguna
Motor: ${motor}

## Tabel Biaya Jasa Bengkel (sumber resmi, wajib diikuti)
${biayaJasaMd}
${clarificationNote}`;

    // Susun pesan history untuk model
    // Vercel AI SDK: messages array dengan role user/assistant
    const messages: { role: "user" | "assistant"; content: string }[] = [
      ...history.slice(-10).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user", content: message },
    ];


    let aiOutput: z.infer<typeof outputSchema>;
    try {
      const { output } = await generateText({
        model: primaryModel,
        system: systemFull,
        messages,
        output: Output.object({ schema: outputSchema }),
        abortSignal: AbortSignal.timeout(28000),
      });
      aiOutput = output;
    } catch (primaryError) {
      console.error("Primary model failed, trying fallback:", primaryError);
      try {
        const { output } = await generateText({
          model: fallbackModel,
          system: systemFull,
          messages,
          output: Output.object({ schema: outputSchema }),
          abortSignal: AbortSignal.timeout(28000),
        });
        aiOutput = output;
      } catch (fallbackError) {
        console.error("Fallback model failed:", fallbackError);
        return NextResponse.json(
          { error: "Layanan sedang ramai, coba lagi nanti." },
          { status: 503 }
        );
      }
    }

    // Jika jenis "tanya" → kembalikan langsung, tanpa rate limit pencarian harga
    if (aiOutput.jenis === "tanya") {
      return NextResponse.json(aiOutput);
    }

    // ── Post-AI Safety Enforcement ────────────────────────────────────────────
    // Mencegah AI menghasilkan instruksi DIY berbahaya untuk komponen kritis.
    // Hanya berlaku untuk jenis "hasil"; tidak mengubah struktur apapun.
    const safeOutput = enforceSafetyFlags(aiOutput, message, motor);

    // Ambil harga sparepart
    const partNames = safeOutput.sparepart.map((p) => p.nama);
    const prices = await getPartPrices(partNames, motor);

    const sparepartWithExtras = safeOutput.sparepart.map((p, i) => {
      const harga = prices[i] || null;

      // Lookup biaya jasa dari tabel
      const jasaData = lookupBiayaJasa(p.nama_jasa, biayaJasaTable);
      const biaya_jasa = jasaData
        ? { min: jasaData.min, max: jasaData.max }
        : p.nama_jasa
        ? { min: null, max: null, keterangan: "tidak tersedia" }
        : null;

      return {
        komponen: p.komponen,
        nama: p.nama,
        tingkat: p.tingkat,
        fungsi: p.fungsi,
        performa: p.performa,
        catatan_keawetan: p.catatan_keawetan,
        catatan_kecocokan: p.catatan_kecocokan,
        harga,
        biaya_jasa,
      };
    });

    // Urutkan pilihan tiap komponen dari TERMURAH ke TERMAHAL.
    // Komponen diurutkan berdasarkan kemunculan pertamanya agar hasil stabil.
    const groupOrder: string[] = [];
    for (const p of sparepartWithExtras) {
      const key = (p.komponen || p.nama).toLowerCase();
      if (!groupOrder.includes(key)) groupOrder.push(key);
    }
    const priceValue = (p: (typeof sparepartWithExtras)[number]) =>
      p.harga?.min ?? p.harga?.max ?? Number.POSITIVE_INFINITY;
    // Urutan tampil: default termurah → termahal. Jika pengguna minta yang
    // termahal dulu, balik urutannya tanpa mengubah data.
    const wantsMostExpensiveFirst =
      /\b(termahal|paling mahal|mahal ke murah|dari mahal|high to low)\b/i.test(
        message
      ) && !/\b(termurah|paling murah|murah ke mahal|dari murah|low to high)\b/i.test(message);
    const finalSpareparts: typeof sparepartWithExtras = [];
    groupOrder.forEach((key) => {
      const group = sparepartWithExtras
        .filter((p) => (p.komponen || p.nama).toLowerCase() === key)
        .sort((a, b) =>
          wantsMostExpensiveFirst
            ? priceValue(b) - priceValue(a)
            : priceValue(a) - priceValue(b)
        );
      finalSpareparts.push(...group);
    });

    // Simpan riwayat diagnosa ke Supabase (silent fail jika belum ada tabel/gagal)
    const initialKeluhan =
      history.find((h) => h.role === "user")?.content || message;
    let totalMin = 0;
    let totalMax = 0;
    let hasPrice = false;
    for (const p of finalSpareparts) {
      if (p.harga?.min != null) {
        totalMin += p.harga.min;
        hasPrice = true;
      }
      if (p.harga?.max != null) {
        totalMax += p.harga.max;
        hasPrice = true;
      }
    }

    await saveDiagnosis({
      motor,
      keluhan: initialKeluhan,
      hasil: {
        mode: safeOutput.mode,
        ringkasan: safeOutput.ringkasan,
        kemungkinan_penyebab: safeOutput.kemungkinan_penyebab,
        keputusan: safeOutput.keputusan,
        bisa_diy: safeOutput.bisa_diy,
        langkah_diy: safeOutput.langkah_diy,
        wajib_ke_bengkel: safeOutput.wajib_ke_bengkel,
        disclaimer: safeOutput.disclaimer,
      },
      sparepart: finalSpareparts,
      harga: hasPrice ? { min: totalMin, max: totalMax } : null,
      severity: safeOutput.tingkat_keparahan,
    });

    return NextResponse.json({
      jenis: "hasil",
      mode: safeOutput.mode,
      ringkasan: safeOutput.ringkasan,
      kemungkinan_penyebab: safeOutput.kemungkinan_penyebab,
      tingkat_keparahan: safeOutput.tingkat_keparahan,
      keputusan: safeOutput.keputusan,
      bisa_diy: safeOutput.bisa_diy,
      langkah_diy: safeOutput.langkah_diy,
      wajib_ke_bengkel: safeOutput.wajib_ke_bengkel,
      sparepart: finalSpareparts,
      pertanyaan_lanjutan: safeOutput.pertanyaan_lanjutan ?? null,
      disclaimer: safeOutput.disclaimer,
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan internal." },
      { status: 500 }
    );
  }
}

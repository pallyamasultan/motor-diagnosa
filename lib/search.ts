/**
 * lib/search.ts
 *
 * Pencarian harga sparepart motor — Garage 77.
 *
 * Alur:
 * 1. Cek cache Supabase (price_snapshots) per part.
 * 2. Part yang belum di-cache (atau kedaluwarsa) → cari via Tavily (paralel).
 * 3. Semua hasil Tavily diekstrak sekali oleh Gemini (batch, hemat token).
 * 4. Hasil disimpan ke Supabase.
 *
 * Fix bug "batas 4 part":
 * - Dulu: parts.slice(0, 4) → part ke-5+ selalu null tanpa alasan.
 * - Sekarang: semua part diproses, tanpa batas keras.
 *   Rate limit harga tetap ada di route.ts (IP-based), bukan di sini.
 *
 * Fallback graceful:
 * - Jika SUPABASE_URL / SUPABASE_SERVICE_KEY kosong → cache di-skip,
 *   Tavily + Gemini tetap berjalan normal.
 * - Jika Tavily gagal untuk satu part → part itu null, sisanya tetap jalan.
 * - Jika Gemini batch gagal → semua uncached part null (tidak crash).
 */

import { generateText, Output } from "ai";
import { z } from "zod";
import { getModels } from "./ai-config";
import { getCachedPrice, upsertCachedPrice } from "./supabase";

// Tanggal lokal dibentuk di sisi kode, bukan oleh model AI
const TODAY = new Date().toLocaleDateString("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// TTL cache:
//   Ada harga  → 2 hari  (harga marketplace cukup stabil harian)
//   Null       → 6 jam   (coba lagi lebih cepat jika memang ada produk)
const TTL_HIT_MS  = 2 * 24 * 60 * 60 * 1000;
const TTL_MISS_MS = 6 * 60 * 60 * 1000;

// Schema Zod untuk ekstraksi batch Gemini
const batchPriceSchema = z.object({
  parts: z.array(
    z.object({
      harga_min:  z.number().nullable(),
      harga_max:  z.number().nullable(),
      sumber_url: z.string().nullable(),
    })
  ),
});

export type PriceResult = {
  min:        number | null;
  max:        number | null;
  sumber_url: string | null;
  tanggal:    string;
} | null;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Buat cache key yang konsisten dari nama part + nama motor. */
function makeCacheKey(partName: string, motor: string): string {
  return `${partName.toLowerCase().trim()}_${motor.toLowerCase().trim()}`;
}

/** ISO string UTC untuk expires_at yang disimpan ke Supabase. */
function expiresAtISO(ttlMs: number): string {
  return new Date(Date.now() + ttlMs).toISOString();
}

// ─── Fungsi Utama ─────────────────────────────────────────────────────────────

export async function getPartPrices(
  parts: string[],
  motor: string
): Promise<PriceResult[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey || parts.length === 0) return parts.map(() => null);

  const now = Date.now();

  // ── Langkah 1: Cek cache Supabase untuk semua part (paralel) ──────────────
  const cachedResults: (PriceResult | undefined)[] = await Promise.all(
    parts.map(async (partName) => {
      const key = makeCacheKey(partName, motor);
      const row = await getCachedPrice(key);
      if (!row) return undefined;

      // Periksa apakah cache masih berlaku
      const expiresAt = new Date(row.expires_at).getTime();
      if (expiresAt <= now) return undefined; // kedaluwarsa → fetch ulang

      return {
        min:        row.harga_min,
        max:        row.harga_max,
        sumber_url: row.sumber_url,
        tanggal:    row.tanggal,
      } satisfies PriceResult;
    })
  );

  // ── Langkah 2: Tentukan part yang perlu dicari ────────────────────────────
  const uncachedIndexes = parts
    .map((_, i) => i)
    .filter((i) => cachedResults[i] === undefined);

  if (uncachedIndexes.length === 0) {
    // Semua hit cache → selesai
    return parts.map((_, i) => cachedResults[i] ?? null);
  }

  // ── Langkah 3: Tavily search paralel untuk semua part yang belum di-cache ─
  const searchResults: Record<number, { snippets: string; url: string | null }> = {};

  await Promise.all(
    uncachedIndexes.map(async (i) => {
      const partName = parts[i];
      const query = `harga ${partName} ${motor} (shopee ATAU tokopedia ATAU bukalapak)`;
      try {
        const res = await fetch("https://api.tavily.com/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key:      apiKey,
            query,
            search_depth: "basic",
            max_results:  5,
          }),
        });
        if (!res.ok) throw new Error(`Tavily HTTP ${res.status}`);
        const data = await res.json();
        const snippets = (data.results as Array<{ url: string; content: string }>)
          .map((r) => `URL: ${r.url}\nContent: ${r.content}`)
          .join("\n\n");
        const topUrl: string | null = data.results?.[0]?.url ?? null;
        searchResults[i] = { snippets, url: topUrl };
      } catch (err) {
        console.error(`[search] Tavily failed for "${partName}":`, err);
        searchResults[i] = { snippets: "", url: null };
      }
    })
  );

  // ── Langkah 4: Satu panggilan Gemini untuk ekstraksi semua part sekaligus ─
  const partBlocks = uncachedIndexes
    .map((i) => {
      const { snippets } = searchResults[i];
      return (
        `### Part ${i + 1}: ${parts[i]} ${motor}\n` +
        (snippets || "(Tidak ada hasil pencarian)")
      );
    })
    .join("\n\n---\n\n");

  try {
    const { primaryModel } = getModels();
    const extraction = await generateText({
      model: primaryModel,
      system:
        `Kamu adalah asisten ekstraksi data harga sparepart motor Indonesia.\n` +
        `Tugas: Untuk SETIAP blok "### Part N: ..." berikut, ekstrak rentang harga min dan max dalam Rupiah (integer).\n` +
        `Aturan:\n` +
        `1. HANYA gunakan angka yang benar-benar ada di teks. Jangan mengarang harga.\n` +
        `2. Jika ada beberapa harga, ambil rentang terendah (min) dan tertinggi (max) yang masuk akal.\n` +
        `3. Jika tidak ada harga ditemukan, isi null untuk harga_min dan harga_max.\n` +
        `4. sumber_url: URL yang paling relevan mencantumkan harga tersebut, atau null jika tidak ada.\n` +
        `5. Urutan output array harus sesuai urutan blok Part 1, Part 2, dst.`,
      prompt: `Ekstrak harga dari hasil pencarian berikut:\n\n${partBlocks}`,
      output: Output.object({ schema: batchPriceSchema }),
      abortSignal: AbortSignal.timeout(20000),
    });

    const extractedParts = extraction.output?.parts ?? [];

    // ── Langkah 5: Simpan hasil ke Supabase + gabungkan ke cachedResults ────
    await Promise.all(
      uncachedIndexes.map(async (idx, pos) => {
        const partName  = parts[idx];
        const partKey   = makeCacheKey(partName, motor);
        const extracted = extractedParts[pos] ?? null;

        const hasPrice =
          extracted &&
          (extracted.harga_min !== null || extracted.harga_max !== null);

        const ttlMs      = hasPrice ? TTL_HIT_MS : TTL_MISS_MS;
        const expiresAt  = expiresAtISO(ttlMs);

        const priceResult: PriceResult = extracted
          ? {
              min:        extracted.harga_min,
              max:        extracted.harga_max,
              sumber_url: extracted.sumber_url,
              tanggal:    TODAY,
            }
          : null;

        // Simpan ke Supabase (upsert — jika key sudah ada, timpa)
        await upsertCachedPrice({
          part_key:   partKey,
          motor,
          part_name:  partName,
          harga_min:  extracted?.harga_min ?? null,
          harga_max:  extracted?.harga_max ?? null,
          sumber_url: extracted?.sumber_url ?? null,
          tanggal:    TODAY,
          expires_at: expiresAt,
        });

        cachedResults[idx] = priceResult;
      })
    );
  } catch (err) {
    console.error("[search] Batch Gemini extraction failed:", err);
    // Jika Gemini gagal, isi uncached dengan null — tidak crash, tidak menipu
    uncachedIndexes.forEach((idx) => {
      cachedResults[idx] = null;
    });
  }

  // ── Langkah 6: Susun hasil akhir sesuai urutan parts asli ─────────────────
  return parts.map((_, i) => cachedResults[i] ?? null);
}

/**
 * lib/search.ts
 *
 * Pencarian harga sparepart motor — Garage 77.
 *
 * Alur:
 * 1. Cek cache Supabase (price_snapshots) per part — paralel.
 *    Baris cache bernilai NULL dianggap miss agar langsung dicari ulang.
 * 2. Part yang belum di-cache → cari via Tavily dengan hingga 3-4 varian query
 *    bertahap (dari spesifik motor ke umum tanpa nama motor) sampai snippet
 *    mengandung angka harga (Rp).
 * 3. Ekstraksi Gemini dalam mini-batch ≤ 3 part — paralel antar batch (timeout 60 s).
 *    Kalau timeout, retry 1× dengan batch ≤ 1 part.
 * 4. Fallback regex kalau Gemini gagal atau mengembalikan null padahal snippet
 *    mengandung angka Rp.
 * 5. Simpan hanya hasil yang BERHASIL menemukan harga ke Supabase.
 *    Jika semua upaya tetap gagal (null), JANGAN simpan NULL ke Supabase.
 */

import { generateText, Output } from "ai";
import { z } from "zod";
import { getModels } from "./ai-config";
import { getCachedPrice, upsertCachedPrice } from "./supabase";

// ─── Konstanta ────────────────────────────────────────────────────────────────

const TODAY = new Date().toLocaleDateString("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const TTL_HIT_MS = 2 * 24 * 60 * 60 * 1000; // 2 hari — ada harga

const GEMINI_TIMEOUT_MS  = 60_000; // 60 detik per panggilan Gemini
const BATCH_SIZE         = 3;      // maks part per panggilan Gemini
const SNIPPET_MAX_CHARS  = 500;    // potong konten per hasil Tavily
const TAVILY_MAX_RESULTS = 3;      // cukup 3 hasil — hemat token

// ─── Schema Zod ───────────────────────────────────────────────────────────────

const batchPriceSchema = z.object({
  parts: z.array(
    z.object({
      harga_min:  z.number().nullable(),
      harga_max:  z.number().nullable(),
      sumber_url: z.string().nullable(),
    })
  ),
});

// ─── Types ────────────────────────────────────────────────────────────────────

export type PriceResult = {
  min:        number | null;
  max:        number | null;
  sumber_url: string | null;
  tanggal:    string;
} | null;

type SearchSnippet  = { snippets: string; url: string | null };
type ExtractedPrice = { harga_min: number | null; harga_max: number | null; sumber_url: string | null };

// ─── Helpers ──────────────────────────────────────────────────────────────────

function makeCacheKey(partName: string, motor: string): string {
  return `${partName.toLowerCase().trim()}_${motor.toLowerCase().trim()}`;
}

function expiresAtISO(ttlMs: number): string {
  return new Date(Date.now() + ttlMs).toISOString();
}

/**
 * Sederhanakan nama motor untuk query pencarian:
 * - "Honda Vario 110 / 125 / 150" → shortMotor: "Vario 125", brandModel: "Honda Vario"
 */
function simplifyMotorName(motor: string): { shortMotor: string; brandModel: string } {
  const cleaned = motor
    .replace(/\([^)]*\)/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Jika ada "/", ambil bagian pertama + angka pertama jika ada, mis. "Honda Vario 110 / 125 / 150"
  const slashParts = cleaned.split("/").map((s) => s.trim()).filter(Boolean);
  const firstSegment = slashParts[0] || cleaned;
  const secondNum = slashParts[1]?.match(/^\d{2,4}/)?.[0];

  const brandMatch = firstSegment.match(/^(honda|yamaha|suzuki|kawasaki)\s+([a-z0-9-]+)/i);
  const brandModel = brandMatch ? `${brandMatch[1]} ${brandMatch[2]}` : firstSegment;

  // Hilangkan merek untuk versi singkat, pakai cc kedua bila seri (mis. Vario 125)
  let shortMotor = firstSegment.replace(/^(honda|yamaha|suzuki|kawasaki)\s+/i, "").trim();
  if (secondNum && /\d{2,4}$/.test(shortMotor)) {
    shortMotor = shortMotor.replace(/\d{2,4}$/, secondNum);
  }

  return {
    shortMotor: shortMotor || cleaned,
    brandModel: brandModel || cleaned,
  };
}

/**
 * Bersihkan nama part dari kode aki/part spesifik atau tanda kurung
 * agar query awal lebih mudah ditemukan di marketplace.
 */
function cleanPartName(partName: string): string {
  return partName
    .replace(/\([^)]*\)/g, " ")
    // Hapus kode aki umum (GTZ5S, GTZ6V, YTZ5S, YTX7A, dll)
    .replace(/\b[GY]T[XZ]\d+[A-Z0-9-]*\b/gi, " ")
    .replace(/\s*\/\s*/g, " ")
    .replace(/\b(standar|original|oem|aftermarket|racing)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Buat 3-4 varian query untuk satu part secara bertahap:
 * 1. Spesifik part + motor singkat
 * 2. Sinonim part + merek/model motor
 * 3. Nama part umum + "motor harga"
 * 4. Fallback terakhir: tanpa nama motor, cuma nama part + "harga"
 */
function buildQueryVariants(partName: string, motor: string): string[] {
  const { shortMotor, brandModel } = simplifyMotorName(motor);
  const basePart = cleanPartName(partName) || partName.trim();
  const lower = basePart.toLowerCase();

  const queries: string[] = [];

  if (/\b(aki|accu)\b/.test(lower)) {
    // Untuk Aki, jangan pakai kode spesifik (GTZ5S / GTZ6V) di query pertama
    queries.push(`aki motor ${shortMotor} harga`);
    queries.push(`aki kering ${brandModel} harga`);
    queries.push(`aki motor matic bebek harga`);
    queries.push(`aki motor harga`);
  } else if (/\b(flasher|relay sein|sein)\b/.test(lower)) {
    queries.push(`flasher sein ${shortMotor} harga`);
    queries.push(`relay sein ${brandModel} harga`);
    queries.push(`flasher lampu sein motor harga`);
    queries.push(`flasher sein harga`);
  } else if (/\b(v-?belt|vanbelt|roller)\b/.test(lower)) {
    queries.push(`${basePart} ${shortMotor} harga`);
    queries.push(`vanbelt roller ${brandModel} harga`);
    queries.push(`v-belt motor matic harga`);
    queries.push(`${basePart} harga`);
  } else if (/\b(kampas rem|brake pad)\b/.test(lower)) {
    queries.push(`${basePart} ${shortMotor} harga`);
    queries.push(`kampas rem ${brandModel} harga`);
    queries.push(`kampas rem motor harga`);
    queries.push(`${basePart} harga`);
  } else if (/\b(piston|seher|turun mesin|paking|ring seher)\b/.test(lower)) {
    queries.push(`${basePart} ${shortMotor} harga`);
    queries.push(`piston seher ${brandModel} harga`);
    queries.push(`paket piston paking motor harga`);
    queries.push(`${basePart} harga`);
  } else {
    queries.push(`${basePart} ${shortMotor} harga`);
    queries.push(`${basePart} ${brandModel} harga`);
    queries.push(`${basePart} motor harga`);
    queries.push(`${basePart} harga`);
  }

  // Deduplikasi sambil mempertahankan urutan
  return Array.from(new Set(queries.map((q) => q.replace(/\s+/g, " ").trim()).filter(Boolean)));
}

/**
 * Fallback: ekstrak angka Rp dari teks snippet pakai regex.
 * Contoh cocok: "Rp 15.000", "Rp15.000", "Rp 15,000", "Rp 1.500.000", "IDR 15.000"
 * Hanya ambil angka yang benar-benar ada di teks — tidak mengarang.
 */
function extractPriceByRegex(snippets: string, url: string | null): ExtractedPrice {
  const pattern = /(?:Rp\.?|IDR)\s*([\d]{1,3}(?:[.,][\d]{3})*(?:[.,][\d]{1,2})?|[\d]{4,9})/gi;
  const matches: number[] = [];

  let m: RegExpExecArray | null;
  while ((m = pattern.exec(snippets)) !== null) {
    // Jika format ribuan pakai koma (mis. 15,000) atau titik (15.000), bersihkan pemisah ribuan
    let token = m[1];
    if (/^\d{1,3}(?:,\d{3})+$/.test(token)) {
      token = token.replace(/,/g, "");
    } else {
      token = token.replace(/\./g, "").replace(/,\d{1,2}$/, "");
    }
    const val = parseInt(token, 10);
    // Harga sparepart motor: 1.000 – 50.000.000 Rp (filter noise)
    if (!isNaN(val) && val >= 1_000 && val <= 50_000_000) {
      matches.push(val);
    }
  }

  if (matches.length === 0) {
    return { harga_min: null, harga_max: null, sumber_url: null };
  }

  const sorted = [...matches].sort((a, b) => a - b);
  return {
    harga_min:  sorted[0],
    harga_max:  sorted[sorted.length - 1],
    sumber_url: url,
  };
}

/**
 * Jalankan satu query Tavily dan kembalikan snippets + topUrl.
 */
async function runTavilyQuery(query: string, apiKey: string): Promise<SearchSnippet> {
  const res = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key:      apiKey,
      query,
      search_depth: "basic",
      max_results:  TAVILY_MAX_RESULTS,
    }),
  });
  if (!res.ok) throw new Error(`Tavily HTTP ${res.status}`);
  const data = await res.json();
  const results = (data.results ?? []) as Array<{ url: string; content: string }>;
  const snippets = results
    .map((r) => `URL: ${r.url}\nContent: ${r.content.slice(0, SNIPPET_MAX_CHARS)}`)
    .join("\n\n");
  const topUrl: string | null = results[0]?.url ?? null;
  return { snippets, url: topUrl };
}

/**
 * Cari satu part dengan beberapa varian query berurutan hingga menemukan
 * snippet yang mengandung angka harga (Rp).
 */
async function searchPartWithVariants(
  partName: string,
  motor: string,
  apiKey: string
): Promise<SearchSnippet> {
  const variants = buildQueryVariants(partName, motor);
  const collectedSnippets: string[] = [];
  let bestUrl: string | null = null;

  for (const q of variants) {
    try {
      const result = await runTavilyQuery(q, apiKey);
      if (!result.snippets) continue;

      if (!bestUrl && result.url) bestUrl = result.url;

      const regexHit = extractPriceByRegex(result.snippets, result.url);
      if (regexHit.harga_min !== null) {
        // Varian ini langsung punya angka harga Rp → cukup, hemat kuota
        return result;
      }

      // Simpan snippet walau belum ada Rp jelas (siapa tahu Gemini bisa baca konteksnya)
      collectedSnippets.push(result.snippets);
    } catch (err) {
      console.error(`[search] Tavily failed for "${partName}" (query: "${q}"):`, err);
    }
  }

  return {
    snippets: collectedSnippets.join("\n\n").slice(0, SNIPPET_MAX_CHARS * TAVILY_MAX_RESULTS),
    url:      bestUrl,
  };
}

/**
 * Satu panggilan Gemini untuk batch kecil part.
 * Throws jika gagal (agar caller bisa retry).
 */
async function geminiExtractBatch(
  partEntries: Array<{ idx: number; partName: string; snippets: string; url: string | null }>,
  motor: string
): Promise<Map<number, ExtractedPrice>> {
  const { primaryModel } = getModels();

  const partBlocks = partEntries
    .map((e, pos) =>
      `### Part ${pos + 1}: ${e.partName} ${motor}\n` +
      (e.snippets || "(Tidak ada hasil pencarian)")
    )
    .join("\n\n---\n\n");

  const extraction = await generateText({
    model:  primaryModel,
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
    abortSignal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
  });

  const extracted = extraction.output?.parts ?? [];
  const result = new Map<number, ExtractedPrice>();
  partEntries.forEach((e, pos) => {
    const item = extracted[pos] ?? { harga_min: null, harga_max: null, sumber_url: null };
    // Jika Gemini mengembalikan null tapi snippet sebenarnya punya angka Rp, gunakan regex fallback
    if (item.harga_min === null && item.harga_max === null && e.snippets) {
      const regexFallback = extractPriceByRegex(e.snippets, e.url);
      if (regexFallback.harga_min !== null) {
        result.set(e.idx, regexFallback);
        return;
      }
    }
    result.set(e.idx, item);
  });
  return result;
}

/**
 * Ekstrak harga untuk satu batch dengan retry 1×.
 * Jika kedua upaya Gemini gagal, fallback ke regex.
 * Mengembalikan Map<idx, ExtractedPrice> — tidak pernah throw.
 */
async function extractWithRetry(
  partEntries: Array<{ idx: number; partName: string; snippets: string; url: string | null }>,
  motor: string
): Promise<Map<number, ExtractedPrice>> {
  // Upaya 1: batch normal
  try {
    return await geminiExtractBatch(partEntries, motor);
  } catch (err) {
    console.warn(`[search] Gemini batch (${partEntries.length} part) failed, retrying 1-by-1:`, (err as Error).message);
  }

  // Upaya 2: retry satu per satu (batch size 1)
  const result = new Map<number, ExtractedPrice>();
  await Promise.all(
    partEntries.map(async (entry) => {
      try {
        const singleResult = await geminiExtractBatch([entry], motor);
        const val = singleResult.get(entry.idx);
        if (val) result.set(entry.idx, val);
      } catch (err2) {
        console.warn(`[search] Gemini retry failed for "${entry.partName}", using regex fallback:`, (err2 as Error).message);
        result.set(entry.idx, extractPriceByRegex(entry.snippets, entry.url));
      }
    })
  );

  return result;
}

// ─── Fungsi Utama ─────────────────────────────────────────────────────────────

export async function getPartPrices(
  parts: string[],
  motor: string
): Promise<PriceResult[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey || parts.length === 0) return parts.map(() => null);

  const now = Date.now();

  // ── Langkah 1: Cek cache Supabase (paralel) ──────────────────────────────
  const cachedResults: (PriceResult | undefined)[] = await Promise.all(
    parts.map(async (partName) => {
      const key = makeCacheKey(partName, motor);
      const row = await getCachedPrice(key);
      if (!row) return undefined;
      // Jangan pakai baris cache lama yang bernilai NULL — cari ulang
      if (row.harga_min === null && row.harga_max === null) return undefined;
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
  const uncachedIndexes = parts.map((_, i) => i).filter((i) => cachedResults[i] === undefined);

  if (uncachedIndexes.length === 0) {
    return parts.map((_, i) => cachedResults[i] ?? null);
  }

  // ── Langkah 3: Tavily search paralel dengan multi-varian query ────────────
  const searchResults: Record<number, SearchSnippet> = {};

  await Promise.all(
    uncachedIndexes.map(async (i) => {
      searchResults[i] = await searchPartWithVariants(parts[i], motor, apiKey);
    })
  );

  // ── Langkah 4: Ekstraksi Gemini dalam mini-batch ≤ BATCH_SIZE, paralel ────
  const chunks: number[][] = [];
  for (let i = 0; i < uncachedIndexes.length; i += BATCH_SIZE) {
    chunks.push(uncachedIndexes.slice(i, i + BATCH_SIZE));
  }

  const allExtracted = new Map<number, ExtractedPrice>();
  await Promise.all(
    chunks.map(async (chunk) => {
      const partEntries = chunk.map((idx) => ({
        idx,
        partName: parts[idx],
        snippets: searchResults[idx]?.snippets ?? "",
        url:      searchResults[idx]?.url ?? null,
      }));
      const chunkResult = await extractWithRetry(partEntries, motor);
      chunkResult.forEach((val, idx) => allExtracted.set(idx, val));
    })
  );

  // ── Langkah 5: Simpan HANYA hasil yang punya harga ke Supabase ───────────
  await Promise.all(
    uncachedIndexes.map(async (idx) => {
      const partName  = parts[idx];
      const partKey   = makeCacheKey(partName, motor);
      const extracted = allExtracted.get(idx) ?? { harga_min: null, harga_max: null, sumber_url: null };

      const hasPrice = extracted.harga_min !== null || extracted.harga_max !== null;

      if (!hasPrice) {
        // Jangan simpan NULL ke Supabase agar percobaan berikutnya langsung cari ulang
        cachedResults[idx] = null;
        return;
      }

      const priceResult: PriceResult = {
        min:        extracted.harga_min,
        max:        extracted.harga_max,
        sumber_url: extracted.sumber_url,
        tanggal:    TODAY,
      };

      try {
        await upsertCachedPrice({
          part_key:   partKey,
          motor,
          part_name:  partName,
          harga_min:  extracted.harga_min,
          harga_max:  extracted.harga_max,
          sumber_url: extracted.sumber_url,
          tanggal:    TODAY,
          expires_at: expiresAtISO(TTL_HIT_MS),
        });
      } catch (err) {
        console.error(`[search] upsertCachedPrice failed for "${partName}":`, err);
      }

      cachedResults[idx] = priceResult;
    })
  );

  // ── Langkah 6: Susun hasil akhir sesuai urutan parts asli ─────────────────
  return parts.map((_, i) => cachedResults[i] ?? null);
}

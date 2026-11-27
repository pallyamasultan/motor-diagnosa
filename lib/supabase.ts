/**
 * lib/supabase.ts
 *
 * Supabase client untuk Garage 77 — SERVER SIDE ONLY.
 * Client ini menggunakan service-role key dan wajib hanya dipanggil
 * dari kode server (API routes, Server Components, lib/).
 * Jangan import file ini dari komponen client ("use client").
 *
 * Env vars yang diperlukan (di .env.local):
 *   SUPABASE_URL          — Project URL dari Settings > API
 *   SUPABASE_SERVICE_KEY  — service_role key (bukan anon key)
 */

// Gunakan fetch API native (tersedia di Node 18+ dan Next.js runtime),
// tanpa perlu install @supabase/supabase-js agar zero extra dependency.
// Jika project sudah punya @supabase/supabase-js, ganti implementasi ini.

export interface PriceSnapshot {
  part_key: string;       // "<nama_part_lower>_<motor_lower>"
  motor: string;
  part_name: string;
  harga_min: number | null;
  harga_max: number | null;
  sumber_url: string | null;
  tanggal: string;        // tanggal lokal (id-ID)
  expires_at: string;     // ISO 8601 UTC — kapan cache kedaluwarsa
  created_at?: string;
}

export interface DiagnosisRecord {
  id?: number;
  motor: string;
  keluhan: string;
  hasil: Record<string, unknown>;
  sparepart: unknown[];
  harga: { min: number | null; max: number | null } | null;
  severity: string | null;
  created_at?: string;
}

type SupabaseRow = PriceSnapshot & { id?: number };

function getSupabaseConfig(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  return { url, key };
}

/**
 * Ambil satu baris cache dari tabel price_snapshots.
 * Mengembalikan null jika baris tidak ditemukan atau Supabase belum dikonfigurasi.
 */
export async function getCachedPrice(
  partKey: string
): Promise<PriceSnapshot | null> {
  const config = getSupabaseConfig();
  if (!config) return null;

  const url =
    `${config.url}/rest/v1/price_snapshots` +
    `?part_key=eq.${encodeURIComponent(partKey)}` +
    `&select=*&limit=1`;

  try {
    const res = await fetch(url, {
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
      },
      // Jangan cache di edge — butuh data segar setiap kali
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows: SupabaseRow[] = await res.json();
    return rows[0] ?? null;
  } catch (err) {
    console.error("[supabase] getCachedPrice error:", err);
    return null;
  }
}

/**
 * Simpan atau perbarui satu baris cache (upsert pada part_key).
 * Jika Supabase belum dikonfigurasi, operasi ini di-skip secara diam-diam.
 */
export async function upsertCachedPrice(
  snapshot: Omit<PriceSnapshot, "created_at">
): Promise<void> {
  const config = getSupabaseConfig();
  if (!config) return;

  const url = `${config.url}/rest/v1/price_snapshots`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
        // Prefer: resolution=merge-duplicates → upsert berdasarkan primary key
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(snapshot),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error("[supabase] upsertCachedPrice failed:", res.status, text);
    }
  } catch (err) {
    console.error("[supabase] upsertCachedPrice error:", err);
  }
}

/**
 * Simpan satu hasil diagnosa ke tabel diagnoses di Supabase.
 * Jika Supabase belum dikonfigurasi atau tabel belum ada, operasi ini di-skip secara diam-diam.
 */
// ponytail: simpan langsung via REST tanpa queue; upgrade ke background worker jika throughput tinggi
export async function saveDiagnosis(
  diagnosis: Omit<DiagnosisRecord, "id" | "created_at">
): Promise<void> {
  const config = getSupabaseConfig();
  if (!config) return;

  const url = `${config.url}/rest/v1/diagnoses`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(diagnosis),
      // Batasi waktu simpan riwayat agar tidak menahan respons ke pengguna.
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error("[supabase] saveDiagnosis failed:", res.status, text);
    }
  } catch (err) {
    console.error("[supabase] saveDiagnosis error:", err);
  }
}

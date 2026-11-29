/**
 * lib/affiliate-links.ts
 *
 * Sumber tunggal tautan affiliate untuk tombol "Beli" di kartu sparepart.
 *
 * Aturan:
 * - AI tidak boleh mengarang tautan. Semua tautan hanya berasal dari file ini.
 * - Jika nama part belum punya tautan langsung, pengguna diarahkan ke etalase
 *   umum (AFFILIATE_SHOWCASE_URL).
 * - Untuk menambah tautan langsung, isi AFFILIATE_LINKS secara manual:
 *
 *     { keywords: ["busi"], url: "https://..." }
 *
 *   Pencocokan dilakukan dengan `includes` tanpa membedakan huruf besar/kecil,
 *   jadi "Busi NGK", "busi iridium", dan "busi standar" sama-sama cocok.
 */

/** Etalase umum — fallback untuk semua part yang belum punya tautan langsung. */
export const AFFILIATE_SHOWCASE_URL = "https://lynk.id/pallyama_sultan";

export interface AffiliateLink {
  /** Kata kunci nama part (huruf besar/kecil tidak dibedakan). */
  keywords: string[];
  /** Tautan langsung ke produk di toko/etalase. */
  url: string;
}

/**
 * Daftar tautan langsung per part.
 *
 * Sengaja dikosongkan dulu; isi manual saat tautan produk sudah tersedia.
 * Contoh struktur:
 *   { keywords: ["busi"], url: "https://contoh-toko.example/busi" },
 *   { keywords: ["oli"], url: "https://contoh-toko.example/oli" },
 *   { keywords: ["aki", "accu"], url: "https://contoh-toko.example/aki" },
 */
export const AFFILIATE_LINKS: AffiliateLink[] = [];

/** Cari entri tautan langsung yang cocok dengan nama part. */
function findAffiliateLink(namaPart: string): AffiliateLink | null {
  const nama = namaPart.toLowerCase();
  return (
    AFFILIATE_LINKS.find((entry) =>
      entry.keywords.some((keyword) => nama.includes(keyword.toLowerCase()))
    ) ?? null
  );
}

/**
 * Tautan affiliate untuk sebuah part.
 * Mengembalikan tautan langsung jika ada, atau etalase umum sebagai fallback.
 */
export function getAffiliateLink(namaPart: string): string {
  return findAffiliateLink(namaPart)?.url ?? AFFILIATE_SHOWCASE_URL;
}

/** Apakah part ini punya tautan langsung (bukan fallback etalase)? */
export function hasDirectAffiliateLink(namaPart: string): boolean {
  return findAffiliateLink(namaPart) !== null;
}

/** Label tombol yang sesuai dengan jenis tautannya. */
export function getAffiliateLabel(namaPart: string): "Beli di Toko" | "Lihat di Etalase" {
  return hasDirectAffiliateLink(namaPart) ? "Beli di Toko" : "Lihat di Etalase";
}

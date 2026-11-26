import type { MotorType } from "./motor-data";

/**
 * Data kurasi inspirasi modifikasi tampilan motor.
 *
 * CATATAN: Estimasi biaya di sini adalah perkiraan umum pasar Indonesia,
 * bukan hasil pencarian harga real-time. Untuk harga aktual, gunakan fitur
 * diagnosa AI (melakukan pencarian web langsung).
 */

export type Kesulitan = "Mudah" | "Sedang" | "Ahli";

export interface KategoriModifikasi {
  id: string;
  nama: string;
  emoji: string;
}

export interface ModifikasiItem {
  id: string;
  kategori: string; // id kategori
  nama: string;
  deskripsi: string;
  estimasiBiaya: string;
  kesulitan: Kesulitan;
  tipeCocok: MotorType[];
}

export const KATEGORI_MODIFIKASI: KategoriModifikasi[] = [
  { id: "velg", nama: "Velg / Roda", emoji: "🛞" },
  { id: "knalpot", nama: "Knalpot", emoji: "💨" },
  { id: "stiker", nama: "Stiker / Livery", emoji: "🎨" },
  { id: "lampu", nama: "Lampu", emoji: "💡" },
  { id: "spion", nama: "Spion", emoji: "🪞" },
  { id: "setang", nama: "Setang", emoji: "🛠️" },
];

export const MODIFIKASI: ModifikasiItem[] = [
  // ── Velg ──
  {
    id: "velg-racing-17",
    kategori: "velg",
    nama: "Velg racing ring 17",
    deskripsi: "Tampilan lebih sporty dan stabil di kecepatan menengah.",
    estimasiBiaya: "Rp 1,5 jt – 3 jt",
    kesulitan: "Sedang",
    tipeCocok: ["Sport", "Bebek"],
  },
  {
    id: "velg-jari",
    kategori: "velg",
    nama: "Velg palang / jari-jari",
    deskripsi: "Nuansa retro & gagah, cocok untuk motor klasik dan scrambler.",
    estimasiBiaya: "Rp 800 rb – 2 jt",
    kesulitan: "Sedang",
    tipeCocok: ["Classic", "Cruiser", "Offroad"],
  },
  {
    id: "velg-warna",
    kategori: "velg",
    nama: "Repaint / sticker velg",
    deskripsi: "Cara termurah mengubah tampilan tanpa ganti velg.",
    estimasiBiaya: "Rp 150 rb – 500 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Matic", "Bebek"],
  },

  // ── Knalpot ──
  {
    id: "knalpot-racing",
    kategori: "knalpot",
    nama: "Knalpot racing / full system",
    deskripsi: "Suara lebih garang. Perhatikan batas kebisingan & aturan lalu lintas.",
    estimasiBiaya: "Rp 700 rb – 3,5 jt",
    kesulitan: "Sedang",
    tipeCocok: ["Sport", "Bebek"],
  },
  {
    id: "knalpot-standar-aftermarket",
    kategori: "knalpot",
    nama: "Knalpot aftermarket (suara halus)",
    deskripsi: "Tampilan lebih premium dengan suara tetap nyaman harian.",
    estimasiBiaya: "Rp 500 rb – 1,5 jt",
    kesulitan: "Mudah",
    tipeCocok: ["Matic"],
  },
  {
    id: "knalpot-chrome",
    kategori: "knalpot",
    nama: "Knalpot chrome / megaphone",
    deskripsi: "Ikon motor klasik & cruiser, finishing mengkilap.",
    estimasiBiaya: "Rp 600 rb – 2 jt",
    kesulitan: "Sedang",
    tipeCocok: ["Classic", "Cruiser"],
  },

  // ── Stiker / Livery ──
  {
    id: "full-body-sticker",
    kategori: "stiker",
    nama: "Full body sticker / cutting",
    deskripsi: "Ubah total tampilan dengan desain custom sesuai selera.",
    estimasiBiaya: "Rp 300 rb – 1,2 jt",
    kesulitan: "Mudah",
    tipeCocok: ["Matic", "Sport"],
  },
  {
    id: "striping-retro",
    kategori: "stiker",
    nama: "Striping / lis retro",
    deskripsi: "Garis klasik menambah kesan vintage yang rapi.",
    estimasiBiaya: "Rp 100 rb – 400 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Classic", "Bebek"],
  },
  {
    id: "wrap-carbon",
    kategori: "stiker",
    nama: "Wrap serat karbon",
    deskripsi: "Detail aksen carbon pada fairing atau panel bodi.",
    estimasiBiaya: "Rp 200 rb – 700 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Matic", "Sport"],
  },

  // ── Lampu ──
  {
    id: "lampu-led-projie",
    kategori: "lampu",
    nama: "Lampu utama LED / projector",
    deskripsi: "Pencahayaan lebih terang dan tampilan modern.",
    estimasiBiaya: "Rp 200 rb – 800 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Matic", "Sport", "Bebek"],
  },
  {
    id: "sein-led-sequential",
    kategori: "lampu",
    nama: "Sein LED sequential",
    deskripsi: "Efek menyala berurutan yang modern dan eye-catching.",
    estimasiBiaya: "Rp 150 rb – 500 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Matic", "Sport"],
  },
  {
    id: "lampu-klasik-bulat",
    kategori: "lampu",
    nama: "Lampu utama bulat retro",
    deskripsi: "Ciri khas cafe racer / classic, gampang dipasang.",
    estimasiBiaya: "Rp 300 rb – 900 rb",
    kesulitan: "Sedang",
    tipeCocok: ["Classic", "Cruiser"],
  },

  // ── Spion ──
  {
    id: "spion-bar-end",
    kategori: "spion",
    nama: "Spion bar end",
    deskripsi: "Spion di ujung setang, tampilan agresif khas sport.",
    estimasiBiaya: "Rp 100 rb – 400 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Sport"],
  },
  {
    id: "spion-oval",
    kategori: "spion",
    nama: "Spion oval / billet",
    deskripsi: "Bentuk oval modern, cocok untuk skutik harian.",
    estimasiBiaya: "Rp 80 rb – 300 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Matic", "Bebek"],
  },
  {
    id: "spion-chrome-bulat",
    kategori: "spion",
    nama: "Spion bulat chrome",
    deskripsi: "Sentuhan klasik dengan material krom.",
    estimasiBiaya: "Rp 100 rb – 350 rb",
    kesulitan: "Mudah",
    tipeCocok: ["Classic", "Cruiser"],
  },

  // ── Setang ──
  {
    id: "setang-clip-on",
    kategori: "setang",
    nama: "Setang jepit / clip-on",
    deskripsi: "Posisi berkendara lebih sporty, khas motor fairing.",
    estimasiBiaya: "Rp 200 rb – 700 rb",
    kesulitan: "Ahli",
    tipeCocok: ["Sport"],
  },
  {
    id: "setang-tinggi",
    kategori: "setang",
    nama: "Setang tinggi (ape hanger)",
    deskripsi: "Tampilan gagah ala cruiser, perlu penyesuaian kabel.",
    estimasiBiaya: "Rp 300 rb – 1 jt",
    kesulitan: "Ahli",
    tipeCocok: ["Cruiser"],
  },
  {
    id: "setang-pipa",
    kategori: "setang",
    nama: "Setang pipa / handlebar",
    deskripsi: "Setang lurus atau lengkung sederhana untuk cafe racer.",
    estimasiBiaya: "Rp 150 rb – 500 rb",
    kesulitan: "Sedang",
    tipeCocok: ["Classic"],
  },
];

export function kategoriNama(id: string): string {
  return KATEGORI_MODIFIKASI.find((k) => k.id === id)?.nama ?? id;
}

export function kategoriEmoji(id: string): string {
  return KATEGORI_MODIFIKASI.find((k) => k.id === id)?.emoji ?? "🛠️";
}

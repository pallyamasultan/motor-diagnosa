import type { Metadata } from "next";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";

export const metadata: Metadata = {
  title: "Modifikasi Motor",
  description:
    "14 kategori modifikasi motor: CVT, kaki-kaki, pengereman, suspensi, knalpot, mesin, kelistrikan, body, lampu, jok, baut, ban, oli, dan kopling. Tanya part, harga toko asli, dan link produknya.",
};

type KategoriModifikasi = {
  id: string;
  nama: string;
  ringkas: string;
  parts: string[];
  emoji: string;
};

const KATEGORI: KategoriModifikasi[] = [
  {
    id: "kirian-cvt",
    nama: "Kirian / CVT",
    ringkas:
      "Area CVT kiri untuk matic: roller, per, kampas ganda, dan komponen pendukungnya.",
    parts: ["roller", "per CVT", "kampas ganda", "mangkok ganda", "v-belt"],
    emoji: "⚙️",
  },
  {
    id: "kaki-kaki",
    nama: "Kaki-kaki",
    ringkas:
      "Menopang dan menstabilkan motor. Perhatikan ukuran dan kecocokan dengan as roda.",
    parts: [
      "velg",
      "ban",
      "tromol",
      "arm",
      "swingarm",
      "as roda",
      "spacer",
      "bracket",
    ],
    emoji: "🛞",
  },
  {
    id: "pengereman",
    nama: "Pengereman",
    ringkas:
      "Sistem rem menyangkut keselamatan. Pemasangan wajib di bengkel, jangan dikerjakan sendiri.",
    parts: [
      "master rem",
      "kaliper",
      "piringan",
      "bracket kaliper",
      "selang braided",
      "kampas rem",
    ],
    emoji: "🛑",
  },
  {
    id: "suspensi",
    nama: "Suspensi",
    ringkas:
      "Per dan shockbreaker untuk kenyamanan serta kestabilan saat menikung dan melewati jalan rusak.",
    parts: ["shock depan", "shock belakang", "per", "oil seal"],
    emoji: "🌀",
  },
  {
    id: "knalpot",
    nama: "Knalpot",
    ringkas:
      "Mengubah suara dan aliran gas buang. Cek aturan kebisingan dan emisi di daerahmu.",
    parts: ["knalpot racing", "header", "db killer", "bracket knalpot"],
    emoji: "💨",
  },
  {
    id: "mesin-bore-up",
    nama: "Mesin / Bore-up",
    ringkas:
      "Naik kapasitas dan aliran tenaga. Risiko tinggi: wajib dikerjakan bengkel berpengalaman.",
    parts: [
      "blok",
      "piston",
      "noken as",
      "klep",
      "throttle body",
      "injektor",
      "ECU",
      "koil",
    ],
    emoji: "🔧",
  },
  {
    id: "kelistrikan",
    nama: "Kelistrikan",
    ringkas:
      "Pengapian dan suplai daya. Salah pasang bisa menyebabkan korsleting.",
    parts: ["busi racing", "aki"],
    emoji: "⚡",
  },
  {
    id: "body-tampilan",
    nama: "Body & Tampilan",
    ringkas:
      "Panel, fairing, dan warna. Utamakan kecocokan dudukan agar tidak bergetar.",
    parts: ["fairing", "cover bodi", "behel", "decal / stiker"],
    emoji: "🎨",
  },
  {
    id: "lampu",
    nama: "Lampu",
    ringkas:
      "Lampu utama, sein, dan rem. Pastikan tidak menyilaukan pengendara lain.",
    parts: ["lampu utama LED", "lampu sein", "lampu rem", "relay"],
    emoji: "💡",
  },
  {
    id: "jok-kenyamanan",
    nama: "Jok & Kenyamanan",
    ringkas:
      "Kontak tubuh dengan motor: pegangan, posisi duduk, dan sudut pandang.",
    parts: ["stang", "handgrip", "spion", "footstep"],
    emoji: "🪑",
  },
  {
    id: "baut-detail",
    nama: "Baut & Detail",
    ringkas:
      "Sentuhan kecil yang menentukan kerapian dan tahan getaran.",
    parts: [
      "baut titanium",
      "bracket",
      "jalu paddock",
      "tutup tangki CNC",
    ],
    emoji: "🔩",
  },
  {
    id: "ban",
    nama: "Ban",
    ringkas:
      "Satu-satunya kontak ke aspal. Cocokkan ukuran dengan velg dan gaya berkendara.",
    parts: ["ban depan", "ban belakang", "tube / tubeless"],
    emoji: "🛞",
  },
  {
    id: "oli-pelumas",
    nama: "Oli & Pelumas",
    ringkas:
      "Menjaga gesekan dan suhu. Ikuti spesifikasi oli pabrikan.",
    parts: ["oli mesin", "oli gardan", "oli shock", "gemuk / grease"],
    emoji: "🛢️",
  },
  {
    id: "kopling-transmisi",
    nama: "Kopling & Transmisi Manual",
    ringkas:
      "Khusus motor manual/kopling: perpindahan tenaga dan gigi.",
    parts: ["kampas kopling", "per kopling", "gir", "rantai"],
    emoji: "🔗",
  },
];

function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export default function ModifikasiPage() {
  return (
    <HomePageShell>
      {/* Kepala halaman */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-12 lg:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
          Modifikasi / Tampilan &amp; Performa
        </p>
        <h1 className="mt-4 max-w-[720px] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
          Modifikasi Motor
        </h1>
        <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-[#6B7280]">
          Pilih kategori, lalu ceritakan bebas apa yang mau kamu ubah. Pak Eko
          langsung memberi 2–3 pilihan part lengkap dengan harga toko asli dan
          link produknya.
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#4B5563]">
            14 kategori
          </span>
          <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#4B5563]">
            Semua tipe motor
          </span>
          <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#4B5563]">
            Harga toko asli
          </span>
        </div>
      </section>

      {/* Peringatan */}
      <section className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 rounded-xl border border-[#FECDCA] bg-[#FEF3F2] p-5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEE4E2] text-sm font-bold text-[#B42318]">
            !
          </span>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            <strong className="font-semibold text-[#B42318]">Peringatan:</strong>{" "}
            Part racing bisa menghilangkan garansi pabrik dan wajib pasang di
            bengkel.
          </p>
        </div>
      </section>

      {/* 14 kategori */}
      <section
        aria-label="Kategori modifikasi"
        className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KATEGORI.map((item, index) => {
            const tanya =
              `Saya mau modifikasi ${item.nama}. Bagian yang saya minati: ${item.parts.join(", ")}. ` +
              "Beri 2-3 pilihan part per komponen dari termurah ke termahal, lengkap dengan fungsi, performa, keawetan, dan cocok buat siapa.";

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors hover:border-[#FF6B00]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF0E5] text-lg">
                    <span aria-hidden="true">{item.emoji}</span>
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-bold tracking-[-0.01em]">
                  {item.nama}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  {item.ringkas}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.parts.map((part) => (
                    <span
                      key={part}
                      className="rounded-md bg-[#F3F4F6] px-2 py-1 text-[11px] font-medium text-[#4B5563]"
                    >
                      {part}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/diagnosa?q=${encodeURIComponent(tanya)}`}
                  className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
                >
                  Tanya Modifikasi Ini
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
            />
            <path strokeLinecap="round" d="M12 9v4M12 17h.01" />
          </svg>
          <p className="text-xs leading-relaxed text-[#4B5563]">
            <strong className="font-semibold text-[#1A1A1A]">Catatan:</strong>{" "}
            modifikasi tetap harus memperhatikan keselamatan. Sistem rem,
            kelistrikan, dan bahan bakar wajib dikerjakan mekanik bengkel fisik.
            Harga yang tampil berasal dari pencarian toko aktual; jika part tidak
            ditemukan, hasil akan menyebutkannya dengan jujur.
          </p>
        </div>
      </section>
    </HomePageShell>
  );
}


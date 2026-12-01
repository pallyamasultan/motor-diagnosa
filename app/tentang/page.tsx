import type { Metadata } from "next";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";

export const metadata: Metadata = {
  title: "Tentang GARAGE77",
  description:
    "GARAGE77 adalah platform tanya masalah motor untuk pengendara Indonesia. Kenali cara kerja, bengkel rekanan, dan batasan diagnosa AI.",
};

const LANGKAH = [
  {
    nomor: 1,
    judul: "Pilih Motor Kamu",
    teks: "Masukkan merk & tipe motor kamu seperti Honda Vario, BeAT, Yamaha NMAX, Aerox, Scoopy, hingga Supra X. Database kami mencakup motor harian Indonesia.",
    chip: "Matic, Bebek, & Sport Komuter",
    icon: "bike" as const,
    gelap: false,
  },
  {
    nomor: 2,
    judul: "Ceritakan Keluhannya",
    teks: "Pilih atau ketik gejala dengan bahasa sehari-hari. Mulai dari “gredeg saat tarikan awal”, “suara tik-tik di silinder”, sampai “mati mendadak sehabis menerjang genangan hujan”.",
    chip: "Bisa upload rekaman audio/suara",
    icon: "sound" as const,
    gelap: true,
  },
  {
    nomor: 3,
    judul: "Baca Hasil & Estimasi Harga",
    teks: "Dapatkan daftar komponen yang dicurigai aus (misal: mangkok ganda kotor, roller peyang, busi mati) lengkap dengan kisaran harga suku cadang resmi dan ongkos pasang normal.",
    chip: "Cegah “getok harga” di kasir",
    icon: "receipt" as const,
    gelap: false,
  },
];

const BENGKEL = [
  {
    kota: "Jakarta",
    alamat: "Jl. Otista Raya & Palmerah",
  },
  {
    kota: "Bandung",
    alamat: "Jl. Pungkur & Cicaheum",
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

function StepIcon({ name }: { name: "bike" | "sound" | "receipt" }) {
  if (name === "bike") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        className="h-3.5 w-3.5 text-[#FF6B00]"
        aria-hidden="true"
      >
        <circle cx="5.5" cy="17.5" r="3.5" />
        <circle cx="18.5" cy="17.5" r="3.5" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17.5h4.5l3-7H20M14 6h3l2 3M6 9h5l2.5 5"
        />
      </svg>
    );
  }
  if (name === "sound") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        className="h-3.5 w-3.5 text-[#FF6B00]"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12h2l2-5 3 10 3-14 3 12 2-3h3"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      className="h-3.5 w-3.5 text-[#FF6B00]"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z"
      />
      <path strokeLinecap="round" d="M9 7h6M9 11h6" />
    </svg>
  );
}

export default function TentangPage() {
  return (
    <HomePageShell>
      {/* Kepala halaman */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-12 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
          Tentang / GARAGE77
        </p>
        <h1 className="mt-4 max-w-[720px] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
          Tentang GARAGE77
        </h1>
        <p className="mt-5 max-w-[720px] text-[15px] leading-relaxed text-[#6B7280]">
          GARAGE77 adalah platform tanya masalah motor untuk pengendara
          Indonesia. Ceritakan keluhan motormu, AI bantu diagnosa penyebabnya,
          lalu kasih estimasi harga sparepart dari toko asli. Estimasi awal AI,
          bukan pengganti pemeriksaan mekanik.
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#4B5563]">
            Tanpa login
          </span>
          <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#4B5563]">
            Gratis
          </span>
          <span className="rounded-md bg-[#F3F4F6] px-3 py-1.5 text-xs font-medium text-[#4B5563]">
            Estimasi terbuka
          </span>
        </div>
      </section>

      {/* Cara kerja */}
      <section aria-labelledby="cara-kerja-title" className="bg-[#F3F4F6]">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
              Cara Kerja
            </p>
            <h2
              id="cara-kerja-title"
              className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em]"
            >
              Tiga langkah, hasil yang jelas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
              Tidak perlu paham istilah rumit otomotif. Cukup ikuti petunjuk
              visual praktis ini.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LANGKAH.map((langkah) => (
              <div
                key={langkah.nomor}
                className="flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${
                    langkah.gelap ? "bg-[#1F2937]" : "bg-[#FF6B00]"
                  }`}
                >
                  {langkah.nomor}
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-[-0.01em]">
                  {langkah.judul}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280]">
                  {langkah.teks}
                </p>
                <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-md bg-[#F3F4F6] px-3 py-2 text-xs font-medium text-[#4B5563]">
                  <StepIcon name={langkah.icon} />
                  {langkah.chip}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bengkel rekanan */}
      <section
        aria-labelledby="bengkel-title"
        className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
              Bengkel Rekanan
            </p>
            <h2
              id="bengkel-title"
              className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em]"
            >
              Bengkel Rekanan &amp; Operasional
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#6B7280]">
              Butuh pemeriksaan langsung? Kunjungi bengkel rekanan GARAGE77 di
              kota berikut.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-md bg-[#F3F4F6] px-3 py-2 text-xs font-medium text-[#4B5563]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-4 w-4 text-[#FF6B00]"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
            </svg>
            Jam Operasional: 08.00 - 17.00 WIB
          </span>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {BENGKEL.map((bengkel) => (
            <div
              key={bengkel.kota}
              className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0E5] text-[#FF6B00]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <h3 className="text-lg font-bold">{bengkel.kota}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
                {bengkel.alamat}
              </p>
              <p className="mt-2 text-xs text-[#9CA3AF]">
                Buka setiap hari, 08.00 - 17.00 WIB.
              </p>
            </div>
          ))}
        </div>

        {/* Batasan & CTA */}
        <div className="mt-10 grid gap-5 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00] text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.45.6 1.2.6 2.2h6c0-1 0-1.75.6-2.2A6 6 0 0 0 12 3Z"
                />
              </svg>
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-[-0.02em]">
                Mulai dari keluhan terkecil
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                Hasil diagnosa adalah estimasi awal, bukan pemeriksaan fisik.
                Untuk masalah rem, kelistrikan, dan sistem bahan bakar, selalu
                periksakan motor ke bengkel demi keselamatan.
              </p>
            </div>
          </div>

          <Link
            href="/diagnosa"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
          >
            Mulai Diagnosa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </HomePageShell>
  );
}

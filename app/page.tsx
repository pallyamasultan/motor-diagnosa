import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHeroSearch } from "@/components/home/HomeHeroSearch";
import { HomeNav } from "@/components/home/HomeNav";
import {
  MOTOR_DATA,
  type BrandId,
  type MotorModel,
} from "@/knowledge/motor-data";
import {
  motorAltText,
  motorImagePath,
  typeSilhouettePath,
  hasMotorPhoto,
} from "@/lib/motor-images";

export const metadata: Metadata = {
  title: { absolute: "GARAGE77 — Solusi Tanya Masalah Motor Tanpa Boncos" },
  description:
    "Platform tanya masalah motor No. 1 di Indonesia. Kenali penyakit motor dari suara, getaran, atau tarikan sebelum ke bengkel. Gratis dan jelas.",
};

const STATS = [
  { value: "14.200+", label: "Kasus Matic Teratasi", highlight: true },
  { value: "Rp 150rb-an", label: "Rata-rata Penghematan Biaya", highlight: false },
  { value: "85+ Tipe", label: "Motor Honda & Yamaha", highlight: false },
  { value: "3 Menit", label: "Waktu Pengecekan Mandiri", highlight: true },
];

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

interface PopularMotor {
  brandId: BrandId;
  modelId: string;
  brandLabel: string;
  title: string;
  badge: string;
  keluhan: string[];
}

const POPULAR_MOTORS: PopularMotor[] = [
  {
    brandId: "honda",
    modelId: "vario-160",
    brandLabel: "Honda Motor",
    title: "Vario 160 / 150",
    badge: "Matic 160cc",
    keluhan: [
      "Gredeg RPM Rendah (CVT)",
      "Waterpump bocor rembes",
      "Roller CVT peyang 12.000 km",
    ],
  },
  {
    brandId: "honda",
    modelId: "beat",
    brandLabel: "Honda Motor",
    title: "BeAT eSP / Deluxe",
    badge: "Matic 110cc",
    keluhan: [
      "Aki cepat drop / ISS mati",
      "Starter halus lambat merespons",
      "Kampas rem belakang cepat habis",
    ],
  },
  {
    brandId: "yamaha",
    modelId: "nmax-155",
    brandLabel: "Yamaha Motor",
    title: "NMAX 155 Connected",
    badge: "Maxi 155cc",
    keluhan: [
      "Kode Error 12 (Spul/Soket terbakar)",
      "Tensioner rantai keteng kendor",
      "V-Belt bunyi cit-cit saat akselerasi",
    ],
  },
  {
    brandId: "honda",
    modelId: "pcx-160",
    brandLabel: "Honda Motor",
    title: "PCX 160 e:HEV/CBS",
    badge: "Matic 160cc",
    keluhan: [
      "Gredeg halus getar ke stang",
      "Kipas radiator kotor berdebu",
      "Busi cepat hitam tanda boros",
    ],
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

function MotorCardImage({
  brandId,
  model,
}: {
  brandId: BrandId;
  model: MotorModel;
}) {
  const brand = MOTOR_DATA[brandId];
  const src = hasMotorPhoto(brandId, model.id)
    ? motorImagePath(brandId, model.id)
    : typeSilhouettePath(model.type);

  return (
    <Image
      src={src}
      alt={motorAltText(brand.name, model)}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
      className="object-contain p-6"
      unoptimized
    />
  );
}

export default function Beranda() {
  return (
    <div
      data-theme="light"
      className="min-h-screen bg-white text-[#1A1A1A]"
      style={{ fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* ── 1. Navigasi atas ─────────────────────────────────────────── */}
      <HomeNav />

      <main>
        {/* ── 2. Hero ──────────────────────────────────────────────── */}
        <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 text-sm text-[#4B5563]">
                <span className="h-2 w-2 rounded-full bg-[#FF6B00]" aria-hidden="true" />
                Platform Tanya Masalah Motor No. 1 di Indonesia
              </p>

              <h1 className="mt-5 max-w-[620px] text-[clamp(2.15rem,4.4vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
                Motor bermasalah? Tanya dulu, jangan langsung boncos di bengkel.
              </h1>

              <p className="mt-5 max-w-[540px] text-[15px] leading-relaxed text-[#6B7280]">
                Bantu pengendara matic &amp; bebek kenali penyakit motor dari
                suara, getaran, atau tarikan sebelum ke bengkel. Gratis &amp;
                jelas tanpa basa-basi montir.
              </p>

              <HomeHeroSearch />

              <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#4B5563]">
                <li className="flex items-center gap-2">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FF6B00] text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  100% Gratis
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-4 w-4 text-[#FF6B00]"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 2.8 12V4.8A2 2 0 0 1 4.8 2.8H12a2 2 0 0 1 1.4.6l7.2 7.2a2 2 0 0 1 0 2.8Z"
                    />
                    <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
                  </svg>
                  Estimasi Harga Onderdil Asli
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-4 w-4 text-[#FF6B00]"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"
                    />
                    <path strokeLinecap="round" d="M8 10h8M8 14h5" />
                  </svg>
                  Bahasa Montir Santai
                </li>
              </ul>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-xl bg-[#0B0B0B] sm:min-h-[420px] lg:min-h-[500px]">
              <Image
                src="/hero-bikes/cbr250rr-racing.jpg"
                alt="Motor di bengkel rekanan GARAGE77"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-start gap-3 rounded-xl bg-white p-4 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.5)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-[#FF6B00]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.89a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] font-bold leading-tight">
                    Mekanik Berpengalaman Siap Membantu
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#6B7280]">
                    Verifikasi ratusan studi kasus CVT, kelistrikan &amp; mesin.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Bar statistik ─────────────────────────────────────── */}
        <section aria-label="Ringkasan GARAGE77" className="bg-[#F3F4F6]">
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-y-8 px-5 py-9 text-center sm:px-6 md:grid-cols-4 lg:px-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p
                  className={`text-2xl font-extrabold tracking-[-0.02em] ${
                    stat.highlight ? "text-[#FF6B00]" : "text-[#1A1A1A]"
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#6B7280]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 4. Tiga langkah ──────────────────────────────────────── */}
        <section
          aria-labelledby="cara-kerja-title"
          className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
              Tiga Langkah Ringkas
            </p>
            <h2
              id="cara-kerja-title"
              className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em]"
            >
              Cara Kerja Diagnosa GARAGE77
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
        </section>

        {/* ── 5. Motor yang sering didiagnosa ──────────────────────── */}
        <section aria-labelledby="motor-populer-title" className="bg-[#F3F4F6]">
          <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
                  Database Riwayat Paling Ramai
                </p>
                <h2
                  id="motor-populer-title"
                  className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em]"
                >
                  Motor yang Sering Didiagnosa
                </h2>
                <p className="mt-2 text-sm text-[#6B7280]">
                  Cek apakah keluhan motormu sama dengan ribuan pemilik motor
                  lainnya.
                </p>
              </div>
              <Link
                href="/motor"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#FF6B00] hover:text-[#E85F00]"
              >
                Lihat Semua Model Motor
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {POPULAR_MOTORS.map((item) => {
                const brand = MOTOR_DATA[item.brandId];
                const model = brand.models.find((m) => m.id === item.modelId);
                if (!model) return null;

                return (
                  <article
                    key={`${item.brandId}-${item.modelId}`}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E5E7EB] bg-[#EEF1F5]">
                      <MotorCardImage brandId={item.brandId} model={model} />
                      <span className="absolute right-3 top-3 rounded-md bg-[#1F2937] px-2 py-1 text-[11px] font-medium text-white">
                        {item.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs text-[#6B7280]">{item.brandLabel}</p>
                      <h3 className="mt-0.5 text-base font-bold leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                        Keluhan Umum:
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {item.keluhan.map((keluhan) => (
                          <li
                            key={keluhan}
                            className="flex items-start gap-2 text-xs leading-snug text-[#4B5563]"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={1.8}
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B00]"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
                              />
                              <path strokeLinecap="round" d="M12 9v4M12 17h.01" />
                            </svg>
                            {keluhan}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/motor/${item.brandId}/${item.modelId}`}
                        className="mt-auto flex items-center justify-between gap-2 rounded-md bg-[#F3F4F6] px-3 py-2.5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#E5E7EB]"
                      >
                        Lihat Masalah Umum
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 6. Banner bantuan ────────────────────────────────────── */}
        <section className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start gap-7 rounded-xl bg-[#E9EDF3] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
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
                <h2 className="text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
                  Bingung jelaskan ke mekanik bengkel?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                  Catat ringkasan diagnosa GARAGE77 atau cukup tunjukkan layar HP
                  kamu langsung ke montir langganan. Kamu tahu nama spare part
                  yang rusak, perkiraan biaya wajar, dan terhindar dari ganti
                  komponen yang sebetulnya masih sehat.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row lg:w-auto">
              <Link
                href="/diagnosa"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
              >
                Coba Diagnosa Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/biaya"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#D5DBE4] bg-white px-5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F8FAFC]"
              >
                Cek Harga Part
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── 7. Footer ──────────────────────────────────────────────── */}
      <footer className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-xl font-extrabold tracking-[-0.04em]">
                GARAGE<span className="text-[#FF6B00]">77</span>
              </p>
              <p className="mt-3 text-sm font-semibold">
                Solusi Tanya Masalah Motor Tanpa Boncos
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6B7280]">
                Platform digital diagnosa motor mandiri &amp; konsultasi mekanik
                komunitas terpercaya di Indonesia.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold">Bengkel Rekanan &amp; Operasional</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#6B7280]">
                <li className="flex items-start gap-2">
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
                      d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  Jakarta: Jl. Otista Raya &amp; Palmerah
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Bandung: Jl. Pungkur &amp; Cicaheum
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                  </svg>
                  Jam Operasional: 08.00 - 17.00 WIB
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold">Bantuan Mekanik</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6B7280]">
                Butuh respon cepat langsung dari mekanik bengkel rekanan?
              </p>
              <a
                href="https://wa.me/?text=Halo%20GARAGE77%2C%20saya%20butuh%20bantuan%20mekanik."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F3F4F6]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-[#25D366]"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Bantuan
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#E5E7EB] pt-5 text-[11px] text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
            <p>
              Estimasi awal dan diagnosa online bukan pengganti inspeksi mekanik
              fisik langsung.
            </p>
            <p>© 2025 GARAGE77. Dibuat untuk pengendara motor Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

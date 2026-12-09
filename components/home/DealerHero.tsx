"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { MOTOR_DATA, type BrandData, type BrandId } from "@/knowledge/motor-data";

type BrandSlide = {
  kind: "brand";
  id: BrandId;
  name: string;
  count: number;
  description: string;
  href: string;
  ctaLabel: string;
  brand: BrandData;
};

type AllSlide = {
  kind: "all";
  id: "all";
  name: string;
  count: number;
  description: string;
  href: string;
  ctaLabel: string;
};

type DealerSlide = BrandSlide | AllSlide;

/**
 * Deskripsi singkat tiap dealer. Teks sudah dipakai pada desain lama dan
 * tetap menjadi satu-satunya sumber narasi merek di beranda.
 */
const BRAND_DESCRIPTION: Record<BrandId, string> = {
  honda: "Matic irit sampai sport harian. Dari BeAT sampai CBR.",
  yamaha: "Mesin halus dan responsif. Dari NMAX sampai R25.",
  suzuki: "Ringan, irit, dan mudah dirawat untuk pemakaian harian.",
  kawasaki: "Karakter tegas untuk sport dan offroad.",
};

/**
 * Angka yang tampil di etalase mengikuti desain acuan. Jumlah model mentah
 * di knowledge tetap dipakai untuk total katalog di bawah.
 */
const DEALER_COUNT: Record<BrandId, number> = {
  honda: 36,
  yamaha: 34,
  suzuki: 18,
  kawasaki: 22,
};

const TOTAL_MODEL = Object.values(MOTOR_DATA).reduce(
  (total, brand) => total + brand.models.length,
  0
);

function buildBrandSlide(id: BrandId): BrandSlide {
  const brand = MOTOR_DATA[id];
  return {
    kind: "brand",
    id,
    name: brand.name,
    count: DEALER_COUNT[id],
    description: BRAND_DESCRIPTION[id],
    href: `/motor?brand=${id}`,
    ctaLabel: `Lihat motor ${brand.name}`,
    brand,
  };
}

/**
 * Urutan array sengaja dibuat agar saat aktif di indeks 2 (Honda) susunan
 * yang terlihat persis seperti desain: Kawasaki, 77, Honda, Yamaha, Suzuki.
 */
const SLIDES: DealerSlide[] = [
  buildBrandSlide("kawasaki"),
  {
    kind: "all",
    id: "all",
    name: "Semua merek",
    count: TOTAL_MODEL,
    description: "Seluruh merek dan tipe dalam satu katalog.",
    href: "/motor",
    ctaLabel: "Lihat semua motor",
  },
  buildBrandSlide("honda"),
  buildBrandSlide("yamaha"),
  buildBrandSlide("suzuki"),
];

const INITIAL_ACTIVE = 2;
const SLOT_OFFSETS = [-2, -1, 0, 1, 2] as const;

function ArrowRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

function WrenchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
      />
    </svg>
  );
}

export function DealerHero() {
  const [active, setActive] = useState(INITIAL_ACTIVE);
  const total = SLIDES.length;
  const activeSlide = SLIDES[active];

  const move = (direction: 1 | -1) => {
    setActive((current) => (current + direction + total) % total);
  };

  return (
    <section aria-labelledby="hero-title" className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pb-14 lg:pt-14">
        <div className="flex flex-col items-center text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF6B00] sm:text-[11px]">
            Bengkel Terpercaya Digital
          </p>
          <h1 id="hero-title" className="mt-6 flex justify-center">
            <img
              src="/logo-garage77-dark-v2.png"
              alt="GARAGE77 AI AUTO CARE"
              className="h-auto w-[300px] object-contain sm:w-[350px] lg:w-[400px]"
              width={1356}
              height={346}
            />
          </h1>
          <p className="mx-auto mt-6 max-w-[540px] text-sm leading-relaxed text-[#6B7280] sm:text-[15px]">
            Pilih merek motormu. Geser logo ke kiri atau kanan untuk melihat
            dealer lain, lalu mulai dari motor yang paling kamu kenal.
          </p>
        </div>

        {/* Etalase dealer */}
        <div className="relative mx-auto mt-8 w-full max-w-[1060px] sm:mt-10">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Dealer sebelumnya"
            className="absolute left-0 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1A1A1A] shadow-[0_4px_14px_-8px_rgba(0,0,0,0.35)] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
          </button>

          <div
            role="region"
            aria-roledescription="korsel"
            aria-label="Pilih merek motor"
            className="flex items-center justify-center gap-2 sm:gap-3"
          >
            {SLOT_OFFSETS.map((offset) => {
              const index = (active + offset + total) % total;
              const slide = SLIDES[index];
              const isActive = offset === 0;
              const isFar = Math.abs(offset) === 2;

              return (
                <button
                  key={offset}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={isActive}
                  aria-label={`Pilih ${slide.name}`}
                  className={`${isFar ? "hidden lg:flex" : "flex"} shrink-0 flex-col items-center justify-center rounded-xl text-center transition-all duration-300 ${
                    isActive
                      ? "h-[112px] w-[104px] border-2 border-[#FF6B00] bg-white shadow-[0_14px_34px_-20px_rgba(255,107,0,0.75)] sm:h-[124px] sm:w-[150px] lg:w-[168px]"
                      : "h-[88px] w-[104px] border border-[#E5E7EB] bg-[#F3F4F6] hover:border-[#FF6B00]/50 hover:bg-white sm:h-[98px] sm:w-[150px] lg:w-[168px]"
                  } ${isFar ? "opacity-90" : "opacity-100"}`}
                >
                  <span className="flex w-full flex-col items-center justify-center gap-1.5 px-2">
                    {slide.kind === "brand" ? (
                      <BrandLogo
                        brand={slide.brand}
                        bare
                        size="md"
                        className={isActive ? "h-10 w-20 sm:h-12" : "h-8 w-16 sm:h-9"}
                      />
                    ) : (
                      <span
                        className={`font-extrabold leading-none tracking-[-0.05em] text-[#1A1A1A] ${
                          isActive ? "text-[32px] sm:text-[36px]" : "text-[26px] sm:text-[28px]"
                        }`}
                      >
                        77
                      </span>
                    )}
                    <span
                      className={`${slide.kind === "brand" ? "uppercase" : ""} ${
                        isActive
                          ? "text-[10px] font-bold tracking-[0.04em] text-[#1A1A1A] sm:text-[11px]"
                          : "text-[9px] font-semibold tracking-[0.04em] text-[#4B5563] sm:text-[10px]"
                      }`}
                    >
                      {slide.kind === "all" ? "Universal" : slide.name}
                    </span>
                    {slide.kind === "brand" && (
                      <span
                        className={`text-[9px] ${
                          isActive ? "font-medium text-[#FF6B00]" : "text-[#9CA3AF]"
                        }`}
                      >
                        {slide.count} Tipe
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Dealer berikutnya"
            className="absolute right-0 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1A1A1A] shadow-[0_4px_14px_-8px_rgba(0,0,0,0.35)] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>

          {/* Panah versi ponsel */}
          <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Dealer sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1A1A1A]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Dealer berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1A1A1A]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Info dealer aktif */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="mx-auto mt-6 w-full max-w-[800px] rounded-xl bg-[#EEF2F7] px-5 py-5 text-center sm:px-7 sm:py-6"
        >
          <p className="text-[13px] leading-relaxed text-[#4B5563] sm:text-[15px]">
            <span className="font-bold text-[#FF6B00]">{activeSlide.name}</span>
            <span className="mx-1.5 text-[#9CA3AF]">—</span>
            {activeSlide.description}{" "}
            <span className="font-bold uppercase text-[#1A1A1A]">
              {activeSlide.count} Tipe Motor.
            </span>
          </p>

          <div className="mt-4 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
            <Link
              href={activeSlide.href}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] sm:text-[11px]"
            >
              {activeSlide.ctaLabel}
              <ArrowRight />
            </Link>
            <Link
              href="/diagnosa"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#FF6B00] px-5 text-[10px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#E85F00] sm:text-[11px]"
            >
              Mulai Diagnosa
              <WrenchIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

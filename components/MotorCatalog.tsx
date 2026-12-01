"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { MotorImage } from "@/components/MotorImage";
import { getModelContent } from "@/knowledge/model-content";
import { MOTOR_DATA, type BrandId, type MotorType } from "@/knowledge/motor-data";

type BrandFilter = BrandId | "semua";
type TipeFilter = "semua" | "matic" | "bebek" | "sport-trail";

const BRAND_FILTERS: { id: BrandFilter; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "honda", label: "Honda" },
  { id: "yamaha", label: "Yamaha" },
  { id: "suzuki", label: "Suzuki" },
  { id: "kawasaki", label: "Kawasaki" },
];

const TIPE_FILTERS: { id: TipeFilter; label: string; types: MotorType[] | null }[] = [
  { id: "semua", label: "Semua Tipe", types: null },
  { id: "matic", label: "Matic (Skuter)", types: ["Matic"] },
  { id: "bebek", label: "Bebek (Moped)", types: ["Bebek"] },
  {
    id: "sport-trail",
    label: "Sport / Trail",
    types: ["Sport", "Offroad", "Supermoto"],
  },
];

const PER_HALAMAN = 9;

function nomorHalaman(current: number, total: number): (number | "gap")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const dipilih = new Set([
    1,
    total,
    current - 1,
    current,
    current + 1,
  ]);
  const urut = [...dipilih]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const hasil: (number | "gap")[] = [];
  urut.forEach((n, i) => {
    if (i > 0 && n - urut[i - 1] > 1) hasil.push("gap");
    hasil.push(n);
  });
  return hasil;
}

export function MotorCatalog() {
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState<BrandFilter>("semua");
  const [tipe, setTipe] = useState<TipeFilter>("semua");
  const [halaman, setHalaman] = useState(1);
  const hasilRef = useRef<HTMLDivElement>(null);

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return Object.values(MOTOR_DATA).flatMap((brand) => {
      if (brandFilter !== "semua" && brand.id !== brandFilter) return [];
      const grupTipe = TIPE_FILTERS.find((t) => t.id === tipe);

      return brand.models
        .filter((model) => {
          // Cocokkan kata kunci ke merek, nama model, dan tipe motor.
          const haystack =
            `${brand.name} ${brand.id} ${model.name} ${model.type}`.toLowerCase();
          if (q && !haystack.includes(q)) return false;
          if (grupTipe?.types && !grupTipe.types.includes(model.type)) return false;
          return true;
        })
        .map((model) => ({ brand, model }));
    });
  }, [q, brandFilter, tipe]);

  const totalHasil = filtered.length;
  const totalHalaman = Math.max(1, Math.ceil(totalHasil / PER_HALAMAN));
  const halamanAktif = Math.min(halaman, totalHalaman);
  const mulai = (halamanAktif - 1) * PER_HALAMAN;
  const tampil = filtered.slice(mulai, mulai + PER_HALAMAN);
  const filterAktif = q.length > 0 || brandFilter !== "semua" || tipe !== "semua";

  const resetFilter = () => {
    setQuery("");
    setBrandFilter("semua");
    setTipe("semua");
    setHalaman(1);
  };

  const pindahHalaman = (next: number) => {
    const tujuan = Math.min(Math.max(next, 1), totalHalaman);
    setHalaman(tujuan);
    hasilRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* Pencarian & filter */}
      <section
        aria-label="Pencarian dan filter katalog"
        className="border-y border-[#E5E7EB] bg-[#F3F4F6]"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 py-6 sm:px-6 lg:px-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              hasilRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="flex flex-col gap-2 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-[0_2px_10px_rgba(16,24,40,0.05)] sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9CA3AF]"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path strokeLinecap="round" d="m16 16 4 4" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHalaman(1);
                }}
                placeholder="Cari motor, misal: Vario, Beat, NMAX, Aerox, Scoopy..."
                aria-label="Cari motor"
                className="h-12 w-full bg-transparent pl-12 pr-4 text-[15px] text-[#1A1A1A] outline-none placeholder:text-[#9CA3AF]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
            >
              Ketik &amp; Tekan Cari
            </button>
          </form>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <span className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-[#6B7280]">
                Pabrikan:
              </span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
                {BRAND_FILTERS.map((brand) => {
                  const active = brandFilter === brand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => {
                        setBrandFilter(brand.id);
                        setHalaman(1);
                      }}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                          : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                      }`}
                    >
                      {brand.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:justify-end">
              <span className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-[#6B7280]">
                Tipe Motor:
              </span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
                {TIPE_FILTERS.map((item) => {
                  const active = tipe === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTipe(item.id);
                        setHalaman(1);
                      }}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                          : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-5 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* Ringkasan hasil */}
        <div
          ref={hasilRef}
          className="flex scroll-mt-24 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-[#4B5563]" aria-live="polite">
            Menampilkan{" "}
            <strong className="font-semibold text-[#1A1A1A]">{totalHasil}</strong>{" "}
            unit
          </p>
          <p className="inline-flex items-center gap-2 text-xs text-[#6B7280]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-4 w-4 shrink-0 text-[#16A34A]"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m5 12.5 4.5 4.5L19 7.5"
              />
            </svg>
            Data terverifikasi mekanik komunitas
          </p>
        </div>

        {filterAktif && (
          <button
            type="button"
            onClick={resetFilter}
            className="mt-3 text-xs font-semibold text-[#FF6B00] underline-offset-4 hover:underline"
          >
            Reset pencarian &amp; filter
          </button>
        )}

        {/* Kosong */}
        {totalHasil === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-[#D1D5DB] bg-[#F9FAFB] px-6 py-16 text-center">
            <p className="text-lg font-bold text-[#1A1A1A]">
              Motor tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-[#6B7280]">
              Coba kata kunci lain atau ubah pilihan pabrikan dan tipe motor.
            </p>
            <button
              type="button"
              onClick={resetFilter}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#1A1A1A] px-5 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              Tampilkan Semua Motor
            </button>
          </div>
        )}

        {/* Kartu motor */}
        {totalHasil > 0 && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tampil.map(({ brand, model }) => {
              const content = getModelContent(model);
              return (
                <Link
                  key={`${brand.id}-${model.id}`}
                  href={`/motor/${brand.id}/${model.id}`}
                  aria-label={`Lihat masalah umum ${brand.name} ${model.name}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#FF6B00] hover:shadow-[0_8px_24px_rgba(16,24,40,0.08)]"
                >
                  <div className="relative">
                    <div className="[&>div]:rounded-none [&>div]:border-0 [&>div]:bg-[#F3F4F6]">
                      <MotorImage
                        brand={brand}
                        model={model}
                        ratio="card"
                        className="bg-[#F3F4F6]"
                      />
                    </div>
                    <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] shadow-sm backdrop-blur">
                      {brand.name}
                      <span className="mx-1 text-[#FF6B00]">•</span>
                      {model.type}
                    </span>
                    <span
                      className="absolute right-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#6B7280] shadow-sm backdrop-blur"
                      title="Tahun produksi"
                    >
                      {model.tahun}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#1A1A1A] transition-colors group-hover:text-[#FF6B00]">
                      {model.name}
                    </h3>

                    <div className="mt-3 rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8]">
                        KELUHAN UMUM:
                      </p>
                      <p className="mt-1 text-[13px] leading-snug text-[#1E3A8A]">
                        {content.keluhanUmum[0]}
                      </p>
                    </div>

                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-[#FF6B00]">
                      Lihat Masalah Umum
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 12h16M14 6l6 6-6 6"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Paginasi */}
        {totalHasil > 0 && (
          <div className="mt-10 flex flex-col gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-[#6B7280] sm:text-sm">
              Halaman {halamanAktif} dari {totalHalaman} <span className="mx-1 text-[#D1D5DB]">•</span> Total{" "}
              {totalHasil} Motor
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => pindahHalaman(halamanAktif - 1)}
                disabled={halamanAktif === 1}
                className="inline-flex h-9 items-center rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#4B5563] transition-colors hover:border-[#1A1A1A] hover:text-[#1A1A1A] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E5E7EB] disabled:hover:text-[#4B5563]"
              >
                &lt; Sebelumnya
              </button>

              {nomorHalaman(halamanAktif, totalHalaman).map((nomor, i) =>
                nomor === "gap" ? (
                  <span
                    key={`gap-${i}`}
                    className="px-1 text-xs text-[#9CA3AF]"
                    aria-hidden="true"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={nomor}
                    type="button"
                    onClick={() => pindahHalaman(nomor)}
                    aria-current={nomor === halamanAktif ? "page" : undefined}
                    className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-xs font-semibold transition-colors ${
                      nomor === halamanAktif
                        ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                        : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                    }`}
                  >
                    {nomor}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => pindahHalaman(halamanAktif + 1)}
                disabled={halamanAktif === totalHalaman}
                className="inline-flex h-9 items-center rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#4B5563] transition-colors hover:border-[#1A1A1A] hover:text-[#1A1A1A] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E5E7EB] disabled:hover:text-[#4B5563]"
              >
                Selanjutnya &gt;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

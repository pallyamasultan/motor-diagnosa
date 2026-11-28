"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { MotorImage } from "@/components/MotorImage";
import { MOTOR_DATA, type MotorType } from "@/knowledge/motor-data";

type Era = "semua" | "modern" | "klasik";

const TIPE: (MotorType | "semua")[] = [
  "semua",
  "Matic",
  "Bebek",
  "Sport",
  "Offroad",
  "Classic",
  "Cruiser",
  "Supermoto",
  "Listrik",
];

/** Klasifikasi era: modern bila tahun rilis terbaru >= 2010. */
function isModern(tahun: string): boolean {
  const years = tahun.match(/\d{4}/g)?.map(Number) ?? [];
  if (years.length === 0) return true;
  return Math.max(...years) >= 2010;
}

export function MotorCatalog() {
  const [query, setQuery] = useState("");
  const [tipe, setTipe] = useState<MotorType | "semua">("semua");
  const [era, setEra] = useState<Era>("semua");

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return Object.values(MOTOR_DATA).map((brand) => ({
      brand,
      models: brand.models.filter((m) => {
        // Cocokkan kata kunci ke merek, nama model, dan tipe motor.
        // Tanpa ini, pencarian "Honda"/"Yamaha" tidak menemukan apa pun
        // karena nama merek tidak pernah ikut dicocokkan.
        const haystack = `${brand.name} ${brand.id} ${m.name} ${m.type}`.toLowerCase();
        if (q && !haystack.includes(q)) return false;
        if (tipe !== "semua" && m.type !== tipe) return false;
        if (era === "modern" && !isModern(m.tahun)) return false;
        if (era === "klasik" && isModern(m.tahun)) return false;
        return true;
      }),
    }));
  }, [q, tipe, era]);

  const totalHasil = filtered.reduce((n, b) => n + b.models.length, 0);
  const filterAktif = tipe !== "semua" || era !== "semua" || q.length > 0;

  return (
    <div>
      {/* Kontrol */}
      <div className="sticky top-[67px] z-30 -mx-4 border-y border-line bg-paper/95 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="mono-label hidden shrink-0 sm:inline">Cari</span>
            <div className="relative flex-1">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path strokeLinecap="round" d="m16 16 4 4" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="NMAX, BeAT, KLX…"
                aria-label="Cari tipe motor"
                className="field py-2.5 pl-9 text-sm"
              />
            </div>
            <span className="mono-label shrink-0">
              {String(totalHasil).padStart(2, "0")} hasil
            </span>
            {filterAktif && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTipe("semua");
                  setEra("semua");
                }}
                className="shrink-0 border-b border-line-strong pb-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent hover:text-accent-deep"
              >
                Reset
              </button>
            )}
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {TIPE.map((t) => {
              const active = tipe === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTipe(t)}
                  aria-pressed={active}
                  className={`shrink-0 border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {t === "semua" ? "Semua tipe" : t}
                </button>
              );
            })}

            <span className="mx-1 h-5 w-px shrink-0 bg-line" aria-hidden="true" />

            {(["semua", "modern", "klasik"] as Era[]).map((e) => {
              const active = era === e;
              const label =
                e === "semua" ? "Semua era" : e === "modern" ? "Modern 2010+" : "Klasik";
              return (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEra(e)}
                  aria-pressed={active}
                  className={`shrink-0 border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-accent bg-accent-soft text-accent-deep"
                      : "border-line text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kosong */}
      {totalHasil === 0 && (
        <div className="mt-10 border border-line bg-surface px-6 py-16 text-center">
          <p className="display text-3xl text-line-strong">00</p>
          <p className="mt-3 font-bold text-ink">Motor tidak ditemukan</p>
          <p className="mt-1 text-sm text-muted">
            Coba kata kunci lain atau reset filter di atas.
          </p>
        </div>
      )}

      {/* Daftar per merek */}
      <div className="mt-12 space-y-16">
        {filtered
          .filter((entry) => entry.models.length > 0)
          .map(({ brand, models }, brandIndex) => (
            <section key={brand.id} aria-labelledby={`brand-${brand.id}`}>
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center bg-white p-1.5 ring-1 ring-line">
                    <BrandLogo brand={brand} size="md" />
                  </div>
                  <div>
                    <p className="mono-label">Merek 0{brandIndex + 1}</p>
                    <h2
                      id={`brand-${brand.id}`}
                      className="display scroll-mt-44 text-2xl text-ink sm:text-3xl"
                    >
                      {brand.name}
                    </h2>
                  </div>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  {String(models.length).padStart(2, "0")} tipe
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {models.map((model, i) => (
                  <Link
                    key={model.id}
                    href={`/motor/${brand.id}/${model.id}`}
                    className="group flex flex-col border border-line bg-paper transition-colors hover:border-accent"
                  >
                    <div className="relative">
                      <MotorImage
                        brand={brand}
                        model={model}
                        ratio="card"
                        className="border-0 border-b border-line bg-surface"
                      />
                      <span className="absolute left-2 top-2 bg-paper/90 px-1.5 py-0.5 font-mono text-[9px] text-faint backdrop-blur-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-3">
                      <p className="text-sm font-bold leading-tight text-ink transition-colors group-hover:text-accent-deep">
                        {model.name}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          {model.type}
                        </span>
                        <span className="font-mono text-[9px] text-faint">
                          {model.tahun}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}

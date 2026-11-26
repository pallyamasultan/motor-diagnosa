"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { MOTOR_DATA, type BrandId } from "@/knowledge/motor-data";

const QUICK_CHIPS = [
  "CVT gredek saat tarikan awal",
  "Mesin susah hidup pagi hari",
  "Rem bunyi berdecit",
  "Tarikan gas berat & ngempos",
];

/**
 * Pintu masuk cepat ke ruang diagnosa. Berada tepat di bawah etalase merek
 * agar pengguna bisa langsung menulis keluhan setelah memilih dealer.
 */
export function DiagnosisStarter() {
  const router = useRouter();
  const [selectedBrand, setSelectedBrand] = useState<BrandId | null>(null);
  const [symptom, setSymptom] = useState("");

  const go = (query?: string) => {
    const params = new URLSearchParams();
    if (selectedBrand) params.set("brand", selectedBrand);
    const q = (query ?? symptom).trim();
    if (q) params.set("q", q);
    router.push(params.toString() ? `/diagnosa?${params.toString()}` : "/diagnosa");
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    go();
  };

  return (
    <section
      aria-labelledby="starter-title"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">Lembar keluhan / 01</span>
            </div>
            <h2
              id="starter-title"
              className="display mt-3 text-3xl text-ink sm:text-4xl"
            >
              Langsung mulai.
            </h2>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
              Pilih merek, tulis gejalanya, lalu baca kartu hasil. Tanpa akun
              dan tanpa formulir panjang.
            </p>
            <div className="mt-4 hidden flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-faint lg:flex">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-good" /> Gratis
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-good" /> Tanpa login
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-good" /> 3 langkah
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-9">
            <div className="border-t border-ink pt-4">
              <div className="grid gap-4 md:grid-cols-[auto_1fr] md:gap-5">
                <fieldset className="min-w-0">
                  <legend className="mono-label mb-2">
                    01 — Pilih merek (opsional)
                  </legend>
                  <div className="grid grid-cols-4 gap-1.5 md:w-[318px]">
                    {(Object.keys(MOTOR_DATA) as BrandId[]).map((key) => {
                      const brand = MOTOR_DATA[key];
                      const active = selectedBrand === key;

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedBrand(active ? null : key)}
                          aria-pressed={active}
                          className={`flex flex-col items-center justify-center gap-1 border px-1 py-2 text-[9px] font-bold uppercase tracking-wide transition-colors ${
                            active
                              ? "border-accent bg-accent-soft text-accent-deep"
                              : "border-line bg-paper text-muted hover:border-line-strong hover:text-ink"
                          }`}
                        >
                          <span className="flex h-8 items-center justify-center">
                            <BrandLogo brand={brand} size="sm" />
                          </span>
                          <span>{brand.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="min-w-0">
                  <label htmlFor="starter-symptom" className="mono-label mb-2 block">
                    02 — Apa yang motor rasakan?
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="starter-symptom"
                      type="text"
                      value={symptom}
                      onChange={(event) => setSymptom(event.target.value)}
                      placeholder="Contoh: CVT gredek tiap tarikan awal…"
                      className="field h-[46px] flex-1 bg-paper"
                    />
                    <button
                      type="submit"
                      aria-label="Mulai diagnosa"
                      className="btn btn-accent h-[46px] shrink-0"
                    >
                      <span>Diagnosa</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 12h16M14 6l6 6-6 6"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="mono-label">Sering:</span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => go(chip)}
                    className="border-b border-transparent text-[11px] font-medium text-muted transition-colors hover:border-accent hover:text-accent-deep"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

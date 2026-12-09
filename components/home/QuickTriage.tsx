"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MOTOR_DATA, type BrandId } from "@/knowledge/motor-data";

const BRAND_ORDER: BrandId[] = ["yamaha", "honda", "suzuki", "kawasaki"];

const QUICK_CHIPS = [
  "CVT gredek saat tarikan awal",
  "Mesin susah hidup pagi hari",
  "Rem bunyi berdecit",
  "Tarikan gas berat & ngempos",
];

/**
 * Form triage cepat di beranda. Hanya menyusun tautan ke /diagnosa
 * (brand + q) — alur diagnosa yang sudah ada tidak diubah.
 */
export function QuickTriage() {
  const router = useRouter();
  const [brand, setBrand] = useState<BrandId>("honda");
  const [symptom, setSymptom] = useState("");

  const go = (query: string) => {
    const params = new URLSearchParams();
    params.set("brand", brand);
    const text = query.trim();
    if (text) params.set("q", text);
    router.push(`/diagnosa?${params.toString()}`);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    go(symptom);
  };

  return (
    <section aria-labelledby="triage-title" className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="max-w-[760px]">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6B00] sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" aria-hidden="true" />
            Triage Cepat
          </p>
          <h2
            id="triage-title"
            className="mt-3 text-[clamp(1.9rem,3.6vw,2.7rem)] font-extrabold tracking-[-0.035em] text-[#1A1A1A]"
          >
            Langsung mulai.
          </h2>
          <p className="mt-3 max-w-[620px] text-sm leading-relaxed text-[#6B7280]">
            Pilih merek, tulis gejalanya, lalu baca kartu hasil. Tanpa akun dan
            tanpa formulir panjang.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Gratis", "Tanpa login", "3 langkah"].map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-[#E5E7EB] bg-white px-2 py-1 text-[10px] font-medium text-[#4B5563]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-7 rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
              01 — Pilih merek (opsional)
            </span>
            <Link
              href="/motor"
              className="shrink-0 text-[11px] font-medium text-[#FF6B00] hover:text-[#E85F00]"
            >
              Semua Merek
            </Link>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BRAND_ORDER.map((id) => {
              const active = brand === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBrand(id)}
                  aria-pressed={active}
                  className={`h-11 rounded-md border text-sm transition-colors ${
                    active
                      ? "border-[#FF6B00] bg-white font-semibold text-[#FF6B00]"
                      : "border-transparent bg-[#F3F4F6] font-medium text-[#374151] hover:border-[#D1D5DB] hover:bg-white"
                  }`}
                >
                  {MOTOR_DATA[id].name}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <label
              htmlFor="quick-symptom"
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]"
            >
              02 — Apa yang motor rasakan?
            </label>
            <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md border border-[#E5E7EB] bg-white px-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-4 w-4 shrink-0 text-[#9CA3AF]"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m20 20-3.5-3.5" />
                </svg>
                <input
                  id="quick-symptom"
                  type="text"
                  value={symptom}
                  onChange={(event) => setSymptom(event.target.value)}
                  placeholder="Contoh: CVT gredek tiap tarikan awal..."
                  className="h-11 w-full min-w-0 bg-transparent text-sm text-[#1A1A1A] outline-none placeholder:text-[#9CA3AF]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#FF6B00] px-5 text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#E85F00]"
              >
                Diagnosa
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.3}
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
              Sering:
            </span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setSymptom(chip)}
                className="rounded-full bg-[#F3F4F6] px-3 py-1.5 text-[11px] font-medium text-[#4B5563] transition-colors hover:bg-[#FFF0E5] hover:text-[#E85F00]"
              >
                {chip}
              </button>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
}

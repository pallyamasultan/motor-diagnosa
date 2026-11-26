"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import {
  MODIFIKASI,
  KATEGORI_MODIFIKASI,
  kategoriNama,
  type Kesulitan,
} from "@/knowledge/modifikasi-data";
import type { MotorType } from "@/knowledge/motor-data";

const FILTER_TIPE: (MotorType | "semua")[] = [
  "semua",
  "Matic",
  "Sport",
  "Bebek",
  "Classic",
];

const KESULITAN_COLOR: Record<Kesulitan, string> = {
  Mudah: "border-good/40 bg-good/10 text-good",
  Sedang: "border-warn/40 bg-warn/10 text-warn",
  Ahli: "border-bad/40 bg-bad/10 text-bad",
};

export default function ModifikasiPage() {
  const [tipe, setTipe] = useState<MotorType | "semua">("semua");
  const [kategori, setKategori] = useState<string>("semua");

  const filtered = useMemo(() => {
    return MODIFIKASI.filter((item) => {
      if (tipe !== "semua" && !item.tipeCocok.includes(tipe)) return false;
      if (kategori !== "semua" && item.kategori !== kategori) return false;
      return true;
    });
  }, [tipe, kategori]);

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Kepala */}
        <header className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">Modifikasi / Tampilan</span>
            </div>
            <h1 className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl">
              Ubah tampilan.
              <br />
              <span className="serif-accent text-accent-deep">Jangan ubah nyawa.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Ide modifikasi visual yang umum dikerjakan, lengkap dengan
              perkiraan biaya dan tingkat kesulitan. Fokus pada tampilan;
              ubahan mesin berat ada di fase berikutnya.
            </p>
            <p className="mono-label mt-5">
              {String(MODIFIKASI.length).padStart(2, "0")} ide tercatat
            </p>
          </div>
        </header>

        {/* Filter */}
        <div className="border-b border-line py-6">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-2">
              <p className="mono-label mb-2">Tipe motor</p>
              <div className="flex flex-wrap gap-1.5">
                {FILTER_TIPE.map((t) => {
                  const active = tipe === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTipe(t)}
                      aria-pressed={active}
                      className={`border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                        active
                          ? "border-ink bg-ink text-paper"
                          : "border-line text-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {t === "semua" ? "Semua" : t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-9">
              <p className="mono-label mb-2">Kategori</p>
              <div className="flex flex-wrap gap-1.5">
                {[{ id: "semua", nama: "Semua kategori" }, ...KATEGORI_MODIFIKASI].map((k) => {
                  const active = kategori === k.id;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setKategori(k.id)}
                      aria-pressed={active}
                      className={`border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                        active
                          ? "border-accent bg-accent-soft text-accent-deep"
                          : "border-line text-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {k.nama}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Hasil */}
        {filtered.length === 0 ? (
          <div className="my-12 border border-line bg-surface p-12 text-center">
            <p className="display text-4xl text-line-strong">00</p>
            <p className="mt-3 font-bold text-ink">Belum ada ide untuk kombinasi ini</p>
            <p className="mt-1 text-sm text-muted">Coba reset filter di atas.</p>
          </div>
        ) : (
          <div className="my-10 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => {
              const tanya =
                `Mau pasang ${item.nama.toLowerCase()} untuk motor saya. ` +
                `Apa rekomendasi, perkiraan biaya, dan hal yang perlu diperhatikan?`;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col border-b border-r border-line p-5 transition-colors hover:bg-surface sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[10px] text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] ${KESULITAN_COLOR[item.kesulitan]}`}
                    >
                      {item.kesulitan}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-accent" />
                    <span className="mono-label">{kategoriNama(item.kategori)}</span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent-deep">
                    {item.nama}
                  </h2>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                    {item.deskripsi}
                  </p>

                  <div className="mt-5 border-t border-line pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="mono-label">Estimasi</span>
                      <span className="font-mono text-xs font-bold text-accent-deep">
                        {item.estimasiBiaya}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tipeCocok.map((t) => (
                        <span key={t} className="border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-faint">
                          {t}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/diagnosa?q=${encodeURIComponent(tanya)}`}
                      className="btn btn-outline btn-sm mt-4 w-full"
                    >
                      Tanya soal ini
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Catatan */}
        <div className="mb-12 border-l-2 border-accent bg-surface px-5 py-4 text-xs leading-relaxed text-muted">
          <strong className="font-semibold text-ink">Catatan:</strong> estimasi
          biaya di halaman ini adalah kisaran pasar umum, bukan harga real-time.
          Untuk harga aktual beserta tautan sumbernya, gunakan diagnosa.
        </div>
      </div>
    </SiteShell>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { ResultCard } from "@/components/ResultCard";
import {
  loadRiwayat,
  deleteRiwayat,
  clearRiwayat,
  formatTanggal,
  type RiwayatItem,
} from "@/lib/riwayat";

const SEVERITY_CLASS = {
  berat: "border-bad/40 bg-bad/10 text-bad",
  sedang: "border-warn/40 bg-warn/10 text-warn",
  ringan: "border-good/40 bg-good/10 text-good",
} as const;

export default function RiwayatPage() {
  const [riwayat, setRiwayat] = useState<RiwayatItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    setRiwayat(loadRiwayat());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm("Hapus catatan diagnosa ini?")) {
      deleteRiwayat(id);
      setRiwayat(loadRiwayat());
      if (expandedId === id) setExpandedId(null);
    }
  };

  const handleClearAll = () => {
    if (confirm("Yakin ingin menghapus seluruh riwayat diagnosa?")) {
      clearRiwayat();
      setRiwayat([]);
      setExpandedId(null);
    }
  };

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Kepala */}
        <header className="flex flex-col gap-5 border-b border-line py-10 sm:flex-row sm:items-end sm:justify-between lg:py-14">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">Riwayat / Lokal</span>
            </div>
            <h1 className="display mt-5 text-4xl text-ink sm:text-5xl">
              Catatan
              <span className="serif-accent text-accent-deep"> servis.</span>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Tersimpan otomatis di peramban ini. Maksimal 10 catatan terakhir,
              tidak dikirim ke mana pun.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mounted && riwayat.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="btn btn-outline btn-sm border-bad/40 text-bad hover:border-bad hover:text-bad"
              >
                Hapus semua
              </button>
            )}
            <Link href="/diagnosa" className="btn btn-accent btn-sm">
              Diagnosa baru
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        {/* Memuat */}
        {!mounted && (
          <div className="mt-10 space-y-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="border border-line bg-surface p-6"
                aria-hidden="true"
              >
                <div className="h-3 w-1/4 animate-pulse bg-line" />
                <div className="mt-4 h-4 w-3/4 animate-pulse bg-line" />
                <div className="mt-2 h-3 w-1/2 animate-pulse bg-line" />
              </div>
            ))}
            <p className="sr-only">Memuat riwayat…</p>
          </div>
        )}

        {/* Kosong */}
        {mounted && riwayat.length === 0 && (
          <div className="mt-10 border border-line bg-surface px-6 py-16 text-center">
            <p className="display text-5xl text-line-strong">00</p>
            <h2 className="mt-4 text-lg font-bold text-ink">Belum ada catatan</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Hasil konsultasi keluhan atau modifikasi akan otomatis muncul di
              sini agar mudah dibaca lagi saat di bengkel.
            </p>
            <Link href="/diagnosa" className="btn btn-accent mt-6">
              Mulai diagnosa
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        {/* Daftar */}
        {mounted && riwayat.length > 0 && (
          <div className="mt-10 border-t border-ink">
            {riwayat.map((item, index) => {
              const isExpanded = expandedId === item.id;
              const severity =
                SEVERITY_CLASS[item.hasil.tingkat_keparahan] ?? SEVERITY_CLASS.ringan;

              return (
                <article key={item.id} className="border-b border-line">
                  <div className="py-6">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-[10px] text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="chip">{item.motor}</span>
                          <span className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] ${severity}`}>
                            {item.hasil.tingkat_keparahan}
                          </span>
                          <span className="font-mono text-[10px] text-faint">
                            {formatTanggal(item.tanggal)}
                          </span>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <div>
                            <p className="mono-label">Keluhan</p>
                            <p className="mt-1 line-clamp-2 text-sm font-medium text-ink">
                              &ldquo;{item.keluhan}&rdquo;
                            </p>
                          </div>
                          <div>
                            <p className="mono-label">Ringkasan</p>
                            <p className="mt-1 line-clamp-2 text-sm text-muted">
                              {item.hasil.ringkasan}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-faint">
                            <span className="text-muted">
                              {item.hasil.keputusan?.label}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.hasil.sparepart?.length || 0} rekomendasi part
                            </span>
                          </div>

                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              className="border-b border-transparent text-[11px] text-faint transition-colors hover:border-bad hover:text-bad"
                            >
                              Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId((prev) => (prev === item.id ? null : item.id))
                              }
                              aria-expanded={isExpanded}
                              className="link-arrow"
                            >
                              {isExpanded ? "Tutup" : "Lihat kartu"}
                              <span aria-hidden="true">{isExpanded ? "↑" : "↓"}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mb-6 ml-8 border border-line bg-surface p-5 sm:p-6">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="mono-label">Kartu diagnosa &amp; estimasi</span>
                        <Link
                          href={`/diagnosa?motor=${encodeURIComponent(item.motor)}&q=${encodeURIComponent(item.keluhan)}`}
                          className="text-[11px] font-semibold text-accent-deep underline-offset-4 hover:underline"
                        >
                          Konsultasikan ulang ↗
                        </Link>
                      </div>
                      <ResultCard data={item.hasil} motor={item.motor} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </SiteShell>
  );
}

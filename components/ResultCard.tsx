"use client";

import React, { useState } from "react";
import { getAffiliateLink, getAffiliateLabel } from "@/lib/affiliate-links";

// ──────────────────────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────────────────────
interface BiayaJasa {
  min: number | null;
  max: number | null;
  keterangan?: string;
}

interface SparePart {
  /** Nama komponen yang sama untuk beberapa pilihan (opsional untuk data lama). */
  komponen?: string;
  nama: string;
  tingkat: "standar" | "aftermarket" | "racing";
  /** Part ini untuk apa dan menggantikan apa (opsional untuk data lama). */
  fungsi?: string;
  /** Bedanya dengan pilihan lain: tarikan, grip, respons (opsional untuk data lama). */
  performa?: string;
  catatan_keawetan: string;
  catatan_kecocokan: string;
  harga: {
    min: number | null;
    max: number | null;
    sumber_url: string | null;
    tanggal: string;
  } | null;
  biaya_jasa: BiayaJasa | null;
}

interface Keputusan {
  label:
    | "Bisa servis sendiri"
    | "Cek sendiri dulu, ke bengkel jika tidak membaik"
    | "Wajib ke bengkel";
  alasan: string;
}

export interface ResultData {
  jenis: "hasil";
  mode: "perbaikan" | "modifikasi";
  ringkasan: string;
  kemungkinan_penyebab: string[];
  tingkat_keparahan: "ringan" | "sedang" | "berat";
  keputusan: Keputusan;
  bisa_diy: boolean;
  langkah_diy: string[];
  wajib_ke_bengkel: boolean;
  sparepart: SparePart[];
  disclaimer: string;
}

// ──────────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────────
const formatIDR = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatRange = (min: number | null, max: number | null): string => {
  if (min && max && min !== max) return `${formatIDR(min)} – ${formatIDR(max)}`;
  if (min || max) return formatIDR((min || max)!);
  return "–";
};

/** Buat teks pesan WhatsApp dari hasil diagnosa */
function buildWAText(data: ResultData, motor?: string): string {
  const header = motor
    ? `Halo, saya mau konsultasi motor *${motor}*.\n\n`
    : "Halo, saya mau konsultasi motor saya.\n\n";

  const ringkasan = `*Keluhan:*\n${data.ringkasan}\n\n`;

  const penyebab =
    data.kemungkinan_penyebab.length > 0
      ? `*Kemungkinan penyebab:*\n${data.kemungkinan_penyebab
          .map((p) => `• ${p}`)
          .join("\n")}\n\n`
      : "";

  const keputusan = `*Saran:* ${data.keputusan.label}\n${data.keputusan.alasan}\n\n`;

  const sparepart =
    data.sparepart.length > 0
      ? `*Estimasi sparepart:*\n${data.sparepart
          .slice(0, 3)
          .map((p) => {
            const harga =
              p.harga && (p.harga.min || p.harga.max)
                ? ` ~ ${formatRange(p.harga.min, p.harga.max)}`
                : "";
            return `• ${p.nama} (${p.tingkat})${harga}`;
          })
          .join("\n")}\n\n`
      : "";

  const footer = `_Dikirim dari Motor Diagnosa — hasil adalah estimasi awal AI._`;

  return `${header}${ringkasan}${penyebab}${keputusan}${sparepart}${footer}`;
}

// ──────────────────────────────────────────────────────────────────────────────
// Konfigurasi tampilan
// ──────────────────────────────────────────────────────────────────────────────
const keputusanConfig = {
  "Bisa servis sendiri": {
    border: "border-good/40",
    bg: "bg-good/10",
    label: "text-good",
    body: "text-muted",
    icon: "✓",
  },
  "Cek sendiri dulu, ke bengkel jika tidak membaik": {
    border: "border-warn/40",
    bg: "bg-warn/10",
    label: "text-warn",
    body: "text-muted",
    icon: "!",
  },
  "Wajib ke bengkel": {
    border: "border-bad/40",
    bg: "bg-bad/10",
    label: "text-bad",
    body: "text-muted",
    icon: "!",
  },
};

const tierClass: Record<SparePart["tingkat"], string> = {
  standar: "border-line bg-surface text-muted",
  aftermarket: "border-accent/40 bg-accent-soft text-accent-deep",
  racing: "border-ink bg-ink text-paper",
};

const tierLabel: Record<SparePart["tingkat"], string> = {
  standar: "Standar / OEM",
  aftermarket: "Aftermarket",
  racing: "Racing",
};

/** Nilai pembanding harga: pakai batas atas, lalu batas bawah. */
function priceScore(part: SparePart): number {
  if (!part.harga) return -1;
  return part.harga.max ?? part.harga.min ?? -1;
}

const severityMeta = {
  ringan: {
    label: "Ringan",
    pct: 34,
    bar: "bg-good",
    note: "Umumnya bisa ditangani sendiri.",
    chip: "border-good/40 bg-good/10 text-good",
  },
  sedang: {
    label: "Sedang",
    pct: 67,
    bar: "bg-warn",
    note: "Perlu pengecekan lebih lanjut.",
    chip: "border-warn/40 bg-warn/10 text-warn",
  },
  berat: {
    label: "Berat",
    pct: 100,
    bar: "bg-bad",
    note: "Sebaiknya segera ke bengkel.",
    chip: "border-bad/40 bg-bad/10 text-bad",
  },
} as const;

// ──────────────────────────────────────────────────────────────────────────────
// Tombol Share WhatsApp
// ──────────────────────────────────────────────────────────────────────────────
function ShareWAButton({ data, motor }: { data: ResultData; motor?: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const text = buildWAText(data, motor);
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`flex w-full items-center justify-center gap-2 border py-3 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
        copied
          ? "border-good bg-good/10 text-good"
          : "border-line-strong text-ink hover:border-[#25D366] hover:text-[#128C4A] dark:hover:text-[#4ADE80]"
      }`}
    >
      {copied ? (
        <>✓ Membuka WhatsApp…</>
      ) : (
        <>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4 text-[#25D366]"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Kirim ke bengkel via WhatsApp
        </>
      )}
    </button>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main component
// ──────────────────────────────────────────────────────────────────────────────
export function ResultCard({
  data,
  motor,
}: {
  data: ResultData;
  motor?: string;
}) {
  const sm = severityMeta[data.tingkat_keparahan];
  const kp = keputusanConfig[data.keputusan.label];
  // Aturan proyek: tampilkan dari harga tertinggi ke termurah.
  const spareparts = [...data.sparepart].sort((a, b) => priceScore(b) - priceScore(a));

  return (
    <div className="w-full space-y-4 text-left">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="mono-label">Hasil analisa</span>
        <span className={`border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${sm.chip}`}>
          {data.tingkat_keparahan}
        </span>
      </div>

      {/* Ringkasan */}
      <p className="text-sm leading-relaxed text-ink">{data.ringkasan}</p>

      {/* Tingkat keparahan */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="mono-label">Tingkat keparahan</span>
          <span className="text-[11px] font-semibold text-muted">{sm.label}</span>
        </div>
        <div className="h-1.5 overflow-hidden bg-line">
          <div
            className={`severity-bar h-full ${sm.bar}`}
            style={{ width: `${sm.pct}%` }}
          />
        </div>
        <p className="mt-1 text-[10px] text-faint">{sm.note}</p>
      </div>

      {/* Kemungkinan penyebab */}
      {data.kemungkinan_penyebab.length > 0 && (
        <div>
          <h3 className="mono-label mb-2">Kemungkinan penyebab</h3>
          <ol className="border-t border-line">
            {data.kemungkinan_penyebab.map((cause, i) => (
              <li
                key={i}
                className="flex gap-2.5 border-b border-line py-2 text-sm leading-snug text-muted"
              >
                <span className="font-mono text-[10px] text-faint">{i + 1}.</span>
                <span>{cause}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Keputusan */}
      <div className={`border p-4 ${kp.bg} ${kp.border}`}>
        <div className="flex items-center gap-2">
          <span className={`flex h-5 w-5 items-center justify-center border border-current text-[10px] font-bold ${kp.label}`}>
            {kp.icon}
          </span>
          <span className={`text-sm font-bold ${kp.label}`}>
            {data.keputusan.label}
          </span>
        </div>
        <p className={`mt-2 text-xs leading-relaxed ${kp.body}`}>
          {data.keputusan.alasan}
        </p>
      </div>

      {/* Panduan DIY */}
      {data.bisa_diy && data.langkah_diy.length > 0 && (
        <div className="border border-line p-4">
          <h3 className="mono-label text-accent-deep">Langkah mandiri</h3>
          <ol className="mt-2 space-y-2">
            {data.langkah_diy.map((step, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                <span className="font-mono text-[10px] text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Wajib bengkel */}
      {data.wajib_ke_bengkel && (
        <div className="border-l-2 border-bad bg-bad/5 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-bad">
            Wajib ke bengkel
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Masalah ini menyangkut sistem vital. Jangan coba perbaiki sendiri
            demi keselamatan.
          </p>
        </div>
      )}

      {/* Sparepart */}
      {data.sparepart.length > 0 && (
        <div>
          <h3 className="mono-label mb-2">Rekomendasi sparepart</h3>
          <div className="space-y-2.5">
            {spareparts.map((part, i) => {
              const hasPartPrice =
                part.harga && (part.harga.min !== null || part.harga.max !== null);
              const hasJasa =
                part.biaya_jasa &&
                (part.biaya_jasa.min !== null || part.biaya_jasa.max !== null);

              return (
                <div key={i} className="border border-line bg-paper p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold leading-tight text-ink">
                      {part.nama}
                    </span>
                    <span className={`shrink-0 border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] ${tierClass[part.tingkat]}`}>
                      {tierLabel[part.tingkat]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {part.catatan_kecocokan}
                  </p>
                  <p className="mt-0.5 text-[10px] italic text-faint">
                    {part.catatan_keawetan}
                  </p>

                  <div className="mt-3 space-y-1.5 border-t border-line pt-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] text-faint">Harga part</span>
                      {hasPartPrice ? (
                        <div className="text-right">
                          <span className="font-mono text-[11px] font-bold text-accent-deep">
                            {formatRange(part.harga!.min, part.harga!.max)}
                          </span>
                          {part.harga!.sumber_url ? (
                            <a
                              href={part.harga!.sumber_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-0.5 block text-[9px] text-faint underline underline-offset-2 hover:text-accent-deep"
                            >
                              Sumber · {part.harga!.tanggal}
                            </a>
                          ) : (
                            <span className="mt-0.5 block text-[9px] text-faint">
                              Diperoleh: {part.harga!.tanggal}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-[11px] italic text-faint">
                          Belum ditemukan
                        </span>
                      )}
                    </div>

                    {part.biaya_jasa !== null && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] text-faint">
                          Jasa bengkel{" "}
                          <span className="text-[9px] italic">(kasar)</span>
                        </span>
                        {hasJasa ? (
                          <span className="font-mono text-[11px] font-bold text-good">
                            {formatRange(part.biaya_jasa!.min, part.biaya_jasa!.max)}
                          </span>
                        ) : (
                          <span className="text-[11px] italic text-faint">
                            tidak tersedia
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Tombol affiliate — tautan hanya dari lib/affiliate-links.ts */}
                  <div className="mt-3">
                    <a
                      href={getAffiliateLink(part.nama)}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 border border-line-strong py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:border-accent hover:text-accent-deep"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                      {getAffiliateLabel(part.nama)}
                    </a>
                    <p className="mt-1.5 text-center text-[9px] text-faint">
                      Link affiliate — harga buat kamu tetap sama.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-[10px] italic text-faint">
            * Harga dapat berbeda tiap penjual, kota, dan bengkel.
          </p>
        </div>
      )}

      <div className="pt-1">
        <ShareWAButton data={data} motor={motor} />
      </div>

      <div className="border-t border-line pt-3">
        <p className="text-[10px] italic leading-relaxed text-faint">
          {data.disclaimer}
        </p>
      </div>
    </div>
  );
}

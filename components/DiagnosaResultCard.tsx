"use client";

import React, { useState } from "react";
import { getAffiliateLink } from "@/lib/affiliate-links";
import { NextStepsBox } from "@/components/NextStepsBox";
import type { ResultData } from "@/components/ResultCard";

const formatIDR = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatRange = (min: number | null, max: number | null): string => {
  if (min && max && min !== max) return `${formatIDR(min)} – ${formatIDR(max)}`;
  if (min || max) return formatIDR((min || max)!);
  return "Tidak ketemu";
};

type Part = ResultData["sparepart"][number];

/** Field tambahan dari API modifikasi; opsional agar data lama tetap valid. */
type ResultDataWithFollowUp = ResultData & {
  pertanyaan_lanjutan?: string | null;
};

interface PartGroup {
  key: string;
  komponen: string;
  options: Part[];
}

/** Nilai harga untuk pengurutan; pilihan tanpa harga ditaruh paling akhir. */
function priceValue(part: Part): number {
  return part.harga?.min ?? part.harga?.max ?? Number.POSITIVE_INFINITY;
}

/**
 * Kelompokkan pilihan per komponen (mis. semua V-Belt jadi satu kelompok),
 * lalu urutkan tiap kelompok dari termurah ke termahal.
 */
function groupParts(parts: Part[]): PartGroup[] {
  const groups: PartGroup[] = [];
  const indexByKey = new Map<string, number>();

  for (const part of parts) {
    const key = (part.komponen?.trim() || part.nama).toLowerCase();
    const existing = indexByKey.get(key);
    if (existing !== undefined) {
      groups[existing].options.push(part);
    } else {
      indexByKey.set(key, groups.length);
      groups.push({
        key,
        komponen: part.komponen?.trim() || part.nama,
        options: [part],
      });
    }
  }

  for (const group of groups) {
    group.options.sort((a, b) => priceValue(a) - priceValue(b));
  }
  return groups;
}

/** Buat teks WhatsApp yang sama dengan kartu hasil yang sudah ada. */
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
  const groups = groupParts(data.sparepart);
  const sparepart = groups.length
    ? `*Pilihan sparepart (termurah → termahal):*\n${groups
        .map((group) => {
          const options = group.options
            .map((p) => {
              const harga =
                p.harga && (p.harga.min != null || p.harga.max != null)
                  ? ` ~ ${formatRange(p.harga.min, p.harga.max)}`
                  : " ~ Belum tersedia";
              return `  - ${p.nama} (${p.tingkat})${harga}`;
            })
            .join("\n");
          return `• ${group.komponen}:\n${options}`;
        })
        .join("\n")}\n\n`
    : "";
  const footer = `_Dikirim dari Motor Diagnosa — hasil adalah estimasi awal AI._`;
  return `${header}${ringkasan}${penyebab}${keputusan}${sparepart}${footer}`;
}

const severityMeta = {
  ringan: {
    label: "Ringan",
    note: "Umumnya bisa ditangani sendiri.",
    dot: "bg-[#16A34A]",
    chip: "border-[#ABEFC6] bg-[#ECFDF3] text-[#067647]",
  },
  sedang: {
    label: "Sedang",
    note: "Perlu pengecekan lebih lanjut.",
    dot: "bg-[#FF6B00]",
    chip: "border-[#FEDF89] bg-[#FFF7F0] text-[#B54708]",
  },
  berat: {
    label: "Berat",
    note: "Sebaiknya segera ke bengkel.",
    dot: "bg-[#DC2626]",
    chip: "border-[#FECDCA] bg-[#FEF3F2] text-[#B42318]",
  },
} as const;

const keputusanMeta = {
  "Bisa servis sendiri": {
    box: "border-[#ABEFC6] bg-[#F6FEF9]",
    title: "text-[#067647]",
  },
  "Cek sendiri dulu, ke bengkel jika tidak membaik": {
    box: "border-[#FEDF89] bg-[#FFFCF5]",
    title: "text-[#B54708]",
  },
  "Wajib ke bengkel": {
    box: "border-[#FECDCA] bg-[#FFFBF9]",
    title: "text-[#B42318]",
  },
} as const;

const tierLabel: Record<string, string> = {
  standar: "Standar / OEM",
  aftermarket: "Aftermarket",
  racing: "Racing",
};

function splitCause(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/^(.{8,90}?[.:])\s+(.+)$/s);
  if (match) {
    return { title: match[1].replace(/[.:]$/, "").trim(), body: match[2].trim() };
  }
  return { title: trimmed, body: "" };
}

function detectArea(data: ResultData) {
  const text = `${data.ringkasan} ${data.kemungkinan_penyebab.join(" ")}`.toLowerCase();

  if (/cvt|roller|v-?belt|mangkok|kampas ganda|pulley|slider/.test(text)) {
    return {
      area: "Blok CVT Kiri Belakang (Pulley Primer & Pulley Sekunder Ganda)",
      time: "30 - 45 Menit",
    };
  }
  if (/rem|cakram|master rem/.test(text)) {
    return { area: "Sistem Rem Depan & Belakang", time: "30 - 60 Menit" };
  }
  if (/aki|kelistrikan|lampu|spul|kiprok|sekring|korslet/.test(text)) {
    return { area: "Sistem Kelistrikan & Pengisian Aki", time: "20 - 45 Menit" };
  }
  if (/bahan bakar|injektor|throttle|karburator|pompa bensin/.test(text)) {
    return { area: "Sistem Bahan Bakar & Injektor", time: "45 - 90 Menit" };
  }
  if (data.mode === "modifikasi") {
    return { area: "Bagian tampilan sesuai kategori modifikasi", time: "30 - 90 Menit" };
  }
  return { area: "Komponen mesin & bagian terkait keluhan", time: "30 - 60 Menit" };
}

function WrenchIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.6-.5-.5-2.6 2.2-2Z"
      />
    </svg>
  );
}

export function DiagnosaResultCard({
  data,
  motor,
  showNextSteps = true,
}: {
  data: ResultData;
  motor?: string;
  showNextSteps?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const sm = severityMeta[data.tingkat_keparahan];
  const kp = keputusanMeta[data.keputusan.label];
  const area = detectArea(data);
  const followUp = (data as ResultDataWithFollowUp).pertanyaan_lanjutan;

  // Kelompokkan pilihan per komponen, lalu urutkan tiap pilihan dari termurah ke termahal.
  const partGroups = groupParts(data.sparepart);

  // Total budget memakai pilihan termurah vs termahal dari tiap komponen,
  // supaya pilihan alternatif tidak dijumlahkan dua kali.
  let totalMin = 0;
  let totalMax = 0;
  let hasPrice = false;
  for (const group of partGroups) {
    const priced = group.options.filter(
      (part) => part.harga && (part.harga.min != null || part.harga.max != null)
    );
    if (priced.length === 0) continue;
    hasPrice = true;
    totalMin += Math.min(
      ...priced.map((part) => part.harga!.min ?? part.harga!.max!)
    );
    totalMax += Math.max(
      ...priced.map((part) => part.harga!.max ?? part.harga!.min!)
    );
  }

  const handleShare = () => {
    const text = buildWAText(data, motor);
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section
      id="hasil-diagnosa"
      aria-labelledby="hasil-diagnosa-title"
      className="scroll-mt-24 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
    >
      {/* Header tahap 3 */}
      <div className="flex flex-col gap-4 border-b border-[#E5E7EB] p-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-bold text-white">
            3
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B00]">
              Kesimpulan Mekanik
            </p>
            <h2 id="hasil-diagnosa-title" className="text-xl font-extrabold tracking-[-0.02em]">
              Hasil Analisa Diagnosa
            </h2>
          </div>
        </div>
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${sm.chip}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${sm.dot}`} />
          Tingkat: {sm.label} ({sm.note})
        </span>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
        {/* Kiri: penyebab */}
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              className="h-4 w-4 text-[#FF6B00]"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5" />
            </svg>
            Kemungkinan Penyebab Utama
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">{data.ringkasan}</p>

          <ol className="mt-4 space-y-3">
            {data.kemungkinan_penyebab.map((cause, index) => {
              const { title, body } = splitCause(cause);
              return (
                <li key={index} className="flex gap-3 rounded-lg bg-[#F3F4F6] p-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#1A1A1A] ring-1 ring-[#E5E7EB]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-bold leading-snug text-[#1A1A1A]">{title}</p>
                    {body && (
                      <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">{body}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Area pemeriksaan */}
          <div className="mt-4 flex items-start gap-3 rounded-lg border border-[#FDE4D2] bg-[#FFF7F0] p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white">
              <WrenchIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF6B00]">
                Area Pemeriksaan Mekanik
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#1A1A1A]">
                {area.area}
              </p>
              <p className="mt-1 text-[11px] text-[#6B7280]">
                Estimasi Waktu Pengerjaan: {area.time}
              </p>
            </div>
          </div>

          {/* Keputusan */}
          <div className={`mt-4 rounded-lg border p-4 ${kp.box}`}>
            <p className={`text-sm font-bold ${kp.title}`}>{data.keputusan.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{data.keputusan.alasan}</p>
          </div>

          {/* Langkah mandiri */}
          {data.bisa_diy && data.langkah_diy.length > 0 && (
            <div className="mt-4 rounded-lg border border-[#E5E7EB] p-4">
              <p className="text-sm font-bold">Langkah mandiri</p>
              <ol className="mt-2 space-y-2">
                {data.langkah_diy.map((step, index) => (
                  <li key={index} className="flex gap-2.5 text-xs leading-relaxed text-[#4B5563]">
                    <span className="font-semibold text-[#FF6B00]">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Wajib bengkel */}
          {data.wajib_ke_bengkel && (
            <div className="mt-4 rounded-lg border-l-2 border-[#DC2626] bg-[#FEF3F2] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#B42318]">
                Wajib ke bengkel
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                Masalah ini menyangkut sistem vital. Jangan coba perbaiki sendiri
                demi keselamatan.
              </p>
            </div>
          )}
        </div>

        {/* Kanan: sparepart */}
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold">
            <WrenchIcon className="h-4 w-4 text-[#FF6B00]" />
            Rekomendasi Tindakan &amp; Sparepart
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
            Tiap komponen punya 2–3 pilihan, diurutkan dari termurah ke termahal.
            Harga mengikuti pencarian toko aktual.
          </p>

          {data.mode === "modifikasi" && (
            <div className="mt-4 flex items-start gap-3 rounded-lg border-l-2 border-[#DC2626] bg-[#FEF3F2] p-4">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEE4E2] text-xs font-bold text-[#B42318]">
                !
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#B42318]">
                  Perhatian Modifikasi
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  Part racing bisa menghilangkan garansi pabrik dan wajib pasang
                  di bengkel.
                </p>
              </div>
            </div>
          )}

          {partGroups.length > 0 ? (
            <div className="mt-4 space-y-5">
              {partGroups.map((group) => (
                <div key={group.key}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-[#1A1A1A]">
                      {group.komponen}
                    </h4>
                    <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
                      {group.options.length} pilihan · termurah → termahal
                    </span>
                  </div>

                  <div className="mt-2 space-y-3">
                    {group.options.map((part, index) => {
                      const hasPartPrice =
                        part.harga &&
                        (part.harga.min !== null || part.harga.max !== null);
                      const hasJasa =
                        part.biaya_jasa &&
                        (part.biaya_jasa.min !== null ||
                          part.biaya_jasa.max !== null);

                      return (
                        <div
                          key={`${part.nama}-${index}`}
                          className="rounded-lg border border-[#E5E7EB] bg-white p-4"
                        >
                          <div className="flex items-start gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#6B7280]">
                              <WrenchIcon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <p className="text-sm font-bold leading-snug text-[#1A1A1A]">
                                    {part.nama}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-[#9CA3AF]">
                                    Pilihan {index + 1} ·{" "}
                                    {tierLabel[part.tingkat] ?? part.tingkat}
                                  </p>
                                </div>
                                <a
                                  href={getAffiliateLink(part.nama)}
                                  target="_blank"
                                  rel="sponsored noopener noreferrer"
                                  aria-label={`Beli ${part.nama}`}
                                  className="inline-flex h-8 shrink-0 items-center justify-center rounded-md bg-[#FF6B00] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#E85F00]"
                                >
                                  Beli
                                </a>
                              </div>

                              <div className="mt-2 grid gap-x-4 gap-y-1 border-t border-[#F3F4F6] pt-2 sm:grid-cols-2">
                                {part.fungsi && (
                                  <p className="text-[11px] leading-relaxed text-[#4B5563]">
                                    <span className="font-semibold text-[#1A1A1A]">
                                      Fungsi:
                                    </span>{" "}
                                    {part.fungsi}
                                  </p>
                                )}
                                {part.performa && (
                                  <p className="text-[11px] leading-relaxed text-[#4B5563]">
                                    <span className="font-semibold text-[#1A1A1A]">
                                      Performa:
                                    </span>{" "}
                                    {part.performa}
                                  </p>
                                )}
                                <p className="text-[11px] leading-relaxed text-[#4B5563]">
                                  <span className="font-semibold text-[#1A1A1A]">
                                    Awet:
                                  </span>{" "}
                                  {part.catatan_keawetan}
                                </p>
                                <p className="text-[11px] leading-relaxed text-[#4B5563]">
                                  <span className="font-semibold text-[#1A1A1A]">
                                    Cocok buat:
                                  </span>{" "}
                                  {part.catatan_kecocokan}
                                </p>
                              </div>

                              <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                                <div>
                                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#9CA3AF]">
                                    Harga part
                                  </p>
                                  {hasPartPrice ? (
                                    <p className="text-sm font-extrabold text-[#FF6B00]">
                                      {formatRange(part.harga!.min, part.harga!.max)}
                                    </p>
                                  ) : (
                                    <p className="text-xs italic text-[#9CA3AF]">
                                      Tidak ketemu
                                    </p>
                                  )}
                                </div>
                                {part.biaya_jasa !== null && (
                                  <div className="text-right">
                                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#9CA3AF]">
                                      Ongkos pasang
                                    </p>
                                    <p className="text-xs font-semibold text-[#4B5563]">
                                      {hasJasa
                                        ? formatRange(
                                            part.biaya_jasa!.min,
                                            part.biaya_jasa!.max
                                          )
                                        : "tidak tersedia"}
                                    </p>
                                  </div>
                                )}
                              </div>

                              {hasPartPrice && part.harga!.sumber_url && (
                                <a
                                  href={part.harga!.sumber_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-1 inline-block text-[10px] text-[#9CA3AF] underline underline-offset-2 hover:text-[#FF6B00]"
                                >
                                  Sumber · {part.harga!.tanggal}
                                </a>
                              )}
                              {hasPartPrice && !part.harga!.sumber_url && (
                                <p className="mt-1 text-[10px] text-[#9CA3AF]">
                                  Diperoleh: {part.harga!.tanggal}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-[#E5E7EB] bg-[#F9FAFB] p-6 text-center">
              <p className="text-sm font-semibold text-[#1A1A1A]">
                Belum ada rekomendasi sparepart
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Diskusikan kebutuhan part langsung dengan mekanik bengkel.
              </p>
            </div>
          )}

          {/* Total budget */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F3F4F6] p-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                Perkiraan Total Budget Servis + Part
              </p>
              <p className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#FF6B00]">
                {hasPrice ? formatRange(totalMin, totalMax) : "Tidak ketemu"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#6B7280]">
                {hasPrice
                  ? "Pilihan termurah s.d. termahal per komponen."
                  : "Harga tidak ketemu dari pencarian toko."}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-[11px] font-semibold text-[#0F766E]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
              </svg>
              Bebas Getok Harga
            </span>
          </div>
          <p className="mt-2 text-[10px] italic text-[#9CA3AF]">
            * Harga dapat berbeda tiap penjual, kota, dan bengkel.
          </p>

          {followUp && (
            <div className="mt-4 rounded-lg border border-[#FDE4D2] bg-[#FFF7F0] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF6B00]">
                Langkah berikutnya
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[#1A1A1A]">
                {followUp}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#6B7280]">
                Jawab di chat, misalnya: “Budget 500 ribu, urutkan dari
                termurah.”
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Catatan penting */}
      <div className="mx-6 flex items-start gap-3 rounded-xl bg-[#F3F4F6] p-4 lg:mx-8">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#FF6B00] ring-1 ring-[#E5E7EB]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
            />
            <path strokeLinecap="round" d="M12 9v4M12 17h.01" />
          </svg>
        </span>
        <div>
          <p className="text-xs font-bold text-[#1A1A1A]">
            Catatan Penting Mekanik GARAGE77:
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
            Estimasi awal AI, bukan pengganti pemeriksaan mekanik. Bawa hasil ini
            ke bengkel terdekat untuk pengecekan fisik langsung dan pengukuran
            ketebalan kampas dengan dial gauge / jangka sorong.
          </p>
          {data.disclaimer && (
            <p className="mt-1.5 text-[11px] italic leading-relaxed text-[#6B7280]">
              {data.disclaimer}
            </p>
          )}
        </div>
      </div>

      {/* Langkah nyata setelah diagnosa */}
      {showNextSteps && (
        <div className="px-6 pb-2 lg:px-8">
          <NextStepsBox motor={motor ?? ""} onDownload={() => window.print()} />
        </div>
      )}

      {/* Tombol aksi */}
      <div className="flex flex-col gap-3 p-6 sm:flex-row sm:justify-end lg:p-8">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#12B76A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0E9F5B]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          {copied ? "Membuka WhatsApp…" : "Konsul Mekanik"}
        </button>
      </div>
    </section>
  );
}

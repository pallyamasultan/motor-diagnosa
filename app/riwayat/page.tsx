"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";
import { DiagnosaResultCard } from "@/components/DiagnosaResultCard";
import { NextStepsBox } from "@/components/NextStepsBox";
import { getDealerSearch } from "@/lib/dealer-links";
import type { ResultData } from "@/components/ResultCard";
import { MOTOR_DATA } from "@/knowledge/motor-data";
import {
  loadRiwayat,
  deleteRiwayat,
  clearRiwayat,
  formatTanggal,
  type RiwayatItem,
} from "@/lib/riwayat";

// ─── Referensi tahun dari data motor proyek ───────────────────────────────────
// Riwayat lokal hanya menyimpan nama lengkap motor, jadi tahun diambil dari
// basis data motor yang sudah ada (bukan hardcode).
const TAHUN_MOTOR: Record<string, string> = {};
for (const brand of Object.values(MOTOR_DATA)) {
  for (const model of brand.models) {
    TAHUN_MOTOR[`${brand.name} ${model.name}`] = model.tahun;
  }
}

// ─── Severity ─────────────────────────────────────────────────────────────────
const SEVERITY_META = {
  ringan: {
    label: "Ringan",
    badge: "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]",
    dot: "bg-[#16A34A]",
  },
  sedang: {
    label: "Sedang",
    badge: "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]",
    dot: "bg-[#F59E0B]",
  },
  berat: {
    label: "Perlu Penanganan Cepat",
    badge: "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]",
    dot: "bg-[#DC2626]",
  },
} as const;

type StatusFilter = "semua" | ResultData["tingkat_keparahan"];

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "berat", label: "Perlu Cepat" },
  { id: "sedang", label: "Sedang" },
  { id: "ringan", label: "Ringan" },
];

// ─── Biaya ────────────────────────────────────────────────────────────────────
interface RentangBiaya {
  min: number;
  max: number;
}

/**
 * Total estimasi part + jasa dari satu hasil diagnosa. Hanya memakai angka
 * yang benar-benar tersimpan di riwayat; tidak menambah estimasi baru.
 */
function hitungEstimasi(hasil: ResultData): RentangBiaya | null {
  let min = 0;
  let max = 0;
  let ada = false;

  for (const part of hasil.sparepart ?? []) {
    const harga = part.harga;
    if (harga?.min != null) {
      ada = true;
      min += harga.min;
      max += harga.max ?? harga.min;
    } else if (harga?.max != null) {
      ada = true;
      min += harga.max;
      max += harga.max;
    }

    const jasa = part.biaya_jasa;
    if (jasa?.min != null) {
      ada = true;
      min += jasa.min;
      max += jasa.max ?? jasa.min;
    } else if (jasa?.max != null) {
      ada = true;
      min += jasa.max;
      max += jasa.max;
    }
  }

  return ada ? { min, max } : null;
}

const FORMAT_ANGKA = new Intl.NumberFormat("id-ID");

function formatRupiah(nilai: number): string {
  return `Rp ${FORMAT_ANGKA.format(nilai)}`;
}

function formatRentang(biaya: RentangBiaya | null): string {
  if (!biaya) return "Belum tersedia";
  if (biaya.min === biaya.max) return formatRupiah(biaya.min);
  return `${formatRupiah(biaya.min)} - ${formatRupiah(biaya.max)}`;
}

function formatBiaya(
  min: number | null | undefined,
  max: number | null | undefined
): string {
  if (min == null && max == null) return "Belum tersedia";
  return formatRentang({
    min: min ?? max ?? 0,
    max: max ?? min ?? 0,
  });
}

/** Teks WhatsApp memakai isi hasil diagnosa yang tersimpan. */
function buatTeksWA(item: RiwayatItem): string {
  const { hasil } = item;
  const baris: string[] = [
    `Halo, saya mau konsultasi motor *${item.motor}*.`,
    "",
    "*Keluhan awal:*",
    item.keluhan || hasil.ringkasan,
    "",
    "*Hasil diagnosa:*",
    hasil.ringkasan,
  ];

  if (hasil.kemungkinan_penyebab.length > 0) {
    baris.push(
      "",
      "*Kemungkinan penyebab:*",
      ...hasil.kemungkinan_penyebab.map((p) => `• ${p}`)
    );
  }

  baris.push(
    "",
    `*Saran:* ${hasil.keputusan.label}`,
    hasil.keputusan.alasan,
    "",
    "_Dikirim dari Motor Diagnosa — hasil adalah estimasi awal AI._"
  );

  return baris.join("\n");
}

// ─── Ikon ─────────────────────────────────────────────────────────────────────
function IconClipboard({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 4.5h6M9 4.5A2.5 2.5 0 0 1 11.5 2h1A2.5 2.5 0 0 1 15 4.5m-6 0H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-13a2 2 0 0 0-2-2h-3"
      />
      <path strokeLinecap="round" d="M8 11h8M8 15h5" />
    </svg>
  );
}

function IconPlus({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  );
}

function IconBike({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <circle cx="5.5" cy="17" r="3" />
      <circle cx="18.5" cy="17" r="3" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.5 17 9 8h4l3.5 9M13 8l2-3h3M9 8H6.5"
      />
    </svg>
  );
}

function IconNotes({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M7 3.5h7l4.5 4.5V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z"
      />
      <path strokeLinecap="round" d="M14 3.5V8h4.5M9 12h6M9 15.5h6M9 19h3.5" />
    </svg>
  );
}

function IconAlert({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
      />
      <path strokeLinecap="round" d="M12 9v4M12 17h.01" />
    </svg>
  );
}

function IconWallet({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12.5v3M3.5 7.5v9A2.5 2.5 0 0 0 6 19h12a2 2 0 0 0 2-2v-2.5M21.5 10H16a2 2 0 0 0 0 4h5.5v-4Z"
      />
    </svg>
  );
}

function IconSearch({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path strokeLinecap="round" d="m16 16 4 4" />
    </svg>
  );
}

function IconChevronDown({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

function IconClock({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path strokeLinecap="round" d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

function IconPrint({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M7 8V3.5h10V8M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 14h10v6.5H7V14Z"
      />
    </svg>
  );
}

function IconWhatsApp({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.5Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.8 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.4.5c-.1.2-.2.3-.1.5.4.7 1 1.4 1.7 1.9.6.4 1.1.6 1.4.7.2.1.4 0 .5-.1l.5-.6c.2-.2.3-.3.5-.2l1.6.8c.3.1.4.3.4.5 0 .2 0 1.1-.5 1.6-.4.4-1 .7-1.7.7-.6 0-1.4-.2-2.3-.7-1.1-.6-2-1.4-2.8-2.4-.7-.9-1.1-1.7-1.2-2.3-.2-.9.1-1.6.4-2Z"
      />
    </svg>
  );
}

function IconTrash({ className = "h-3.5 w-3.5" }: { className?: string }) {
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
        d="M4 7h16M9.5 7V5h5v2M6.5 7l.8 13h9.4l.8-13"
      />
      <path strokeLinecap="round" d="M10 11v5.5M14 11v5.5" />
    </svg>
  );
}

function IconShield({ className = "h-5 w-5" }: { className?: string }) {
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
        d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.4 7.5 10 4.3-1.6 7.5-5.5 7.5-10v-6L12 2.5Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

function IconChevronRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
    </svg>
  );
}

function formatTanggalCard(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return formatTanggal(iso);
    const tgl = d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const jam = d
      .toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(".", ":");
    return `${tgl} - ${jam} WIB`;
  } catch {
    return formatTanggal(iso);
  }
}

function IconEye({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"
      />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  );
}

function IconStore({ className = "h-4 w-4" }: { className?: string }) {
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
        d="M3.5 9.5 5 4.5h14l1.5 5M4 9.5v10h16v-10M9 19.5v-5h6v5"
      />
    </svg>
  );
}

// ─── Kartu statistik ──────────────────────────────────────────────────────────
function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280]">
          {label}
        </p>
        <span className="text-[#FF6B00]">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#1A1A1A]">
        {value}
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-[#6B7280]">{hint}</p>
    </div>
  );
}

// ─── Halaman ──────────────────────────────────────────────────────────────────
export default function RiwayatPage() {
  const [riwayat, setRiwayat] = useState<RiwayatItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [motorFilter, setMotorFilter] = useState("semua");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [query, setQuery] = useState("");
  const [printItem, setPrintItem] = useState<RiwayatItem | null>(null);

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
      setMotorFilter("semua");
      setStatusFilter("semua");
      setQuery("");
    }
  };

  const handlePrint = (item: RiwayatItem) => {
    setPrintItem(item);
    const cleanup = () => setPrintItem(null);
    window.addEventListener("afterprint", cleanup, { once: true });
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleKonsul = (item: RiwayatItem) => {
    const teks = buatTeksWA(item);
    window.open(
      `https://wa.me/?text=${encodeURIComponent(teks)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const motors = useMemo(
    () => Array.from(new Set(riwayat.map((item) => item.motor))).sort(),
    [riwayat]
  );

  const ringkasanMerek = useMemo(() => {
    const hitung = new Map<string, number>();
    for (const motor of motors) {
      const merek = motor.split(" ")[0];
      hitung.set(merek, (hitung.get(merek) ?? 0) + 1);
    }
    return Array.from(hitung.entries())
      .map(([merek, jumlah]) => `${jumlah} ${merek}`)
      .join(", ");
  }, [motors]);

  const periode = useMemo(() => {
    const waktu = riwayat
      .map((item) => new Date(item.tanggal).getTime())
      .filter((nilai) => Number.isFinite(nilai));
    if (waktu.length === 0) return "—";
    const formatBulan = (nilai: number) =>
      new Date(nilai).toLocaleDateString("id-ID", {
        month: "short",
        year: "numeric",
      });
    const awal = formatBulan(Math.min(...waktu));
    const akhir = formatBulan(Math.max(...waktu));
    return awal === akhir ? awal : `${awal} - ${akhir}`;
  }, [riwayat]);

  const jumlahAtensi = useMemo(
    () => riwayat.filter((item) => item.hasil.tingkat_keparahan === "berat").length,
    [riwayat]
  );

  const totalTerhemat = useMemo(() => {
    let total = 0;
    let ada = false;
    for (const item of riwayat) {
      const biaya = hitungEstimasi(item.hasil);
      if (biaya) {
        total += biaya.min;
        ada = true;
      }
    }
    return ada ? total : null;
  }, [riwayat]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return riwayat
      .filter((item) => motorFilter === "semua" || item.motor === motorFilter)
      .filter(
        (item) =>
          statusFilter === "semua" ||
          item.hasil.tingkat_keparahan === statusFilter
      )
      .filter((item) => {
        if (!q) return true;
        const isi = [
          item.motor,
          item.keluhan,
          item.hasil.ringkasan,
          item.hasil.keputusan?.label ?? "",
          ...(item.hasil.kemungkinan_penyebab ?? []),
          ...(item.hasil.sparepart ?? []).map((part) => part.nama),
        ]
          .join(" ")
          .toLowerCase();
        return isi.includes(q);
      })
      .sort(
        (a, b) =>
          new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
      );
  }, [riwayat, motorFilter, statusFilter, query]);

  const filterAktif =
    query.trim().length > 0 ||
    motorFilter !== "semua" ||
    statusFilter !== "semua";

  const resetFilter = () => {
    setQuery("");
    setMotorFilter("semua");
    setStatusFilter("semua");
  };

  return (
    <HomePageShell>
      <div className={printItem ? "print:hidden" : undefined}>
        {/* Kepala halaman */}
        <div className="mx-auto w-full max-w-[1200px] px-5 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#C2410C]">
                <IconClipboard className="h-3.5 w-3.5" />
                Rekam Medis Kendaraan
              </span>
              <h1 className="mt-4 text-[clamp(2rem,4.2vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#1A1A1A]">
                Riwayat Diagnosa Motor Kamu
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6B7280]">
                Daftar keluhan dan hasil diagnosa motor yang pernah kamu simpan.
                Tunjukkan ke mekanik saat datang ke bengkel agar langsung tepat
                sasaran.
              </p>
            </div>

            <Link
              href="/diagnosa"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
            >
              <IconPlus />
              Diagnosa Masalah Baru
            </Link>
          </div>
        </div>

        {/* Statistik, filter, dan daftar */}
        <section className="border-y border-[#E5E7EB] bg-[#F3F4F6]">
          <div className="mx-auto w-full max-w-[1200px] px-5 py-8 sm:px-6 lg:px-8 lg:py-10">
            {/* Memuat */}
            {!mounted && (
              <div className="space-y-6" aria-hidden="true">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-[118px] animate-pulse rounded-xl border border-[#E5E7EB] bg-white"
                    />
                  ))}
                </div>
                <div className="h-[68px] animate-pulse rounded-xl border border-[#E5E7EB] bg-white" />
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-[230px] animate-pulse rounded-xl border border-[#E5E7EB] bg-white"
                    />
                  ))}
                </div>
                <p className="sr-only">Memuat riwayat…</p>
              </div>
            )}

            {/* Kosong */}
            {mounted && riwayat.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#D1D5DB] bg-white px-6 py-14 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0E5] text-[#FF6B00]">
                  <IconClipboard className="h-7 w-7" />
                </span>
                <h2 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-[#1A1A1A]">
                  Belum ada riwayat diagnosa
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B7280]">
                  Hasil diagnosa yang kamu jalankan akan otomatis tersimpan di
                  perangkat ini, siap kamu tunjukkan ke mekanik kapan saja.
                </p>
                <Link
                  href="/diagnosa"
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
                >
                  Mulai Diagnosa
                  <IconChevronRight />
                </Link>
              </div>
            )}

            {/* Isi */}
            {mounted && riwayat.length > 0 && (
              <>
                {/* Statistik */}
                <div
                  className={`grid gap-3 sm:grid-cols-2 ${
                    totalTerhemat !== null ? "lg:grid-cols-4" : "lg:grid-cols-3"
                  }`}
                >
                  <StatCard
                    icon={<IconBike />}
                    label="Motor Terdaftar"
                    value={`${motors.length} Unit`}
                    hint={ringkasanMerek || "Belum ada merek tercatat"}
                  />
                  <StatCard
                    icon={<IconNotes />}
                    label="Total Diagnosa"
                    value={`${riwayat.length} Catatan`}
                    hint={`Periode ${periode}`}
                  />
                  <StatCard
                    icon={<IconAlert />}
                    label="Perlu Atensi Cepat"
                    value={`${jumlahAtensi} Kasus`}
                    hint="Severity berat yang perlu segera"
                  />
                  {totalTerhemat !== null && (
                    <StatCard
                      icon={<IconWallet />}
                      label="Estimasi Terhemat"
                      value={`~${formatRupiah(totalTerhemat)}`}
                      hint="Bebas salah ganti part"
                    />
                  )}
                </div>

                {/* Filter */}
                <div className="mt-6 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                  <div className="grid gap-2 lg:grid-cols-[240px_minmax(0,1fr)_auto]">
                    <div className="relative">
                      <label htmlFor="filter-motor" className="sr-only">
                        Filter berdasarkan motor
                      </label>
                      <select
                        id="filter-motor"
                        value={motorFilter}
                        onChange={(e) => setMotorFilter(e.target.value)}
                        className="h-11 w-full appearance-none rounded-lg border border-[#E5E7EB] bg-white pl-4 pr-10 text-sm font-medium text-[#1A1A1A] outline-none transition-colors hover:border-[#FF6B00] focus:border-[#FF6B00]"
                      >
                        <option value="semua">
                          Semua Motor ({motors.length} Motor Tersimpan)
                        </option>
                        {motors.map((motor) => (
                          <option key={motor} value={motor}>
                            {motor}
                          </option>
                        ))}
                      </select>
                      <IconChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                    </div>

                    <div className="relative">
                      <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                      <label htmlFor="cari-riwayat" className="sr-only">
                        Cari riwayat
                      </label>
                      <input
                        id="cari-riwayat"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari riwayat keluhan, part aus, atau bunyi..."
                        className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition-colors placeholder:text-[#9CA3AF] hover:border-[#FF6B00] focus:border-[#FF6B00]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#6B7280]">
                        Status:
                      </span>
                      {STATUS_FILTERS.map((status) => {
                        const aktif = statusFilter === status.id;
                        return (
                          <button
                            key={status.id}
                            type="button"
                            onClick={() => setStatusFilter(status.id)}
                            aria-pressed={aktif}
                            className={`h-9 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                              aktif
                                ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                                : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                            }`}
                          >
                            {status.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Ringkasan daftar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#6B7280]" aria-live="polite">
                    Menampilkan{" "}
                    <strong className="font-semibold text-[#1A1A1A]">
                      {filtered.length}
                    </strong>{" "}
                    dari {riwayat.length} catatan tersimpan
                  </p>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#DC2626]"
                  >
                    <IconTrash />
                    Hapus semua riwayat
                  </button>
                </div>

                {/* Daftar kosong karena filter */}
                {filtered.length === 0 && (
                  <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white px-6 py-12 text-center">
                    <h2 className="text-base font-bold text-[#1A1A1A]">
                      Tidak ada riwayat yang cocok
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#6B7280]">
                      Coba kata kunci lain atau kembali ke semua motor dan semua
                      status.
                    </p>
                    {filterAktif && (
                      <button
                        type="button"
                        onClick={resetFilter}
                        className="mt-5 inline-flex h-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
                      >
                        Reset filter
                      </button>
                    )}
                  </div>
                )}

                {/* Kartu riwayat */}
                <div className="mt-4 space-y-4">
                  {filtered.map((item) => {
                    const severity =
                      SEVERITY_META[item.hasil.tingkat_keparahan] ??
                      SEVERITY_META.ringan;
                    const isExpanded = expandedId === item.id;
                    const biaya = hitungEstimasi(item.hasil);
                    const tahun = TAHUN_MOTOR[item.motor];
                    const perluCepat =
                      item.hasil.tingkat_keparahan === "berat";

                    return (
                      <article
                        key={item.id}
                        className={`overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] ${
                          perluCepat ? "border-l-4 border-l-[#EF4444]" : ""
                        }`}
                      >
                        <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
                          {/* Kolom kiri: info & hasil */}
                          <div className="min-w-0 flex-1">
                            {/* Bar atas */}
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-xs font-medium text-[#4B5563]">
                                <IconClock className="h-3.5 w-3.5 text-[#6B7280]" />
                                {formatTanggalCard(item.tanggal)}
                              </span>

                              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-xs font-semibold text-[#1A1A1A]">
                                <IconBike className="h-3.5 w-3.5 text-[#FF6B00]" />
                                {item.motor}
                                {tahun ? ` (${tahun})` : ""}
                              </span>

                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${severity.badge}`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${severity.dot}`}
                                  aria-hidden="true"
                                />
                                {severity.label}
                              </span>

                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                title="Hapus catatan ini"
                                aria-label="Hapus catatan ini"
                                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#DC2626]"
                              >
                                <IconTrash />
                                <span className="hidden sm:inline">Hapus</span>
                              </button>
                            </div>

                            {/* Isi dua kolom */}
                            <div className="mt-3.5 grid gap-4 rounded-xl border border-[#F3F4F6] bg-[#FAFAFA] p-4 sm:grid-cols-2">
                              <div>
                                <p className="text-[11px] font-medium text-[#6B7280]">
                                  Keluhan Awal Pengendara:
                                </p>
                                <p className="mt-1.5 text-[14px] font-semibold leading-relaxed text-[#1A1A1A]">
                                  &ldquo;{item.keluhan}&rdquo;
                                </p>
                              </div>

                              <div className="sm:border-l sm:border-[#E5E7EB] sm:pl-4">
                                <p className="text-[11px] font-medium text-[#6B7280]">
                                  Hasil Diagnosa &amp; Potensi Biang Kerok:
                                </p>
                                <p
                                  className={`mt-1.5 text-sm font-semibold leading-relaxed ${
                                    perluCepat ? "text-[#B91C1C]" : "text-[#C2410C]"
                                  }`}
                                >
                                  {item.hasil.ringkasan}
                                </p>
                                {item.hasil.kemungkinan_penyebab.length > 0 && (
                                  <ul className="mt-1.5 space-y-1">
                                    {item.hasil.kemungkinan_penyebab
                                      .slice(0, 2)
                                      .map((penyebab, index) => (
                                        <li
                                          key={`${item.id}-penyebab-${index}`}
                                          className="flex items-start gap-2 text-xs leading-relaxed text-[#6B7280]"
                                        >
                                          <span
                                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF6B00]"
                                            aria-hidden="true"
                                          />
                                          {penyebab}
                                        </li>
                                      ))}
                                  </ul>
                                )}
                              </div>
                            </div>

                            {/* Estimasi & saran */}
                            <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B7280]">
                              <span>
                                Estimasi Biaya Part &amp; Jasa:{" "}
                                <strong
                                  className={`text-sm font-extrabold ${
                                    perluCepat ? "text-[#DC2626]" : "text-[#1A1A1A]"
                                  }`}
                                >
                                  {formatRentang(biaya)}
                                </strong>
                              </span>
                              <span aria-hidden="true" className="text-[#D1D5DB]">
                                •
                              </span>
                              <span>
                                {item.hasil.keputusan.label}:{" "}
                                <strong className="font-semibold text-[#1A1A1A]">
                                  {item.hasil.keputusan.alasan}
                                </strong>
                              </span>
                            </div>
                          </div>

                          {/* Kolom kanan: 3 tombol aksi */}
                          <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:w-[184px] lg:flex-col">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId((prev) =>
                                  prev === item.id ? null : item.id
                                )
                              }
                              aria-expanded={isExpanded}
                              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#F3F4F6] px-4 text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#E5E7EB] lg:flex-none"
                            >
                              <IconEye className="h-3.5 w-3.5" />
                              {isExpanded ? "Tutup Rincian" : "Lihat Rincian"}
                            </button>

                            <button
                              type="button"
                              onClick={() => handlePrint(item)}
                              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] lg:flex-none"
                            >
                              <IconPrint className="h-3.5 w-3.5" />
                              Cetak Nota
                            </button>

                            <button
                              type="button"
                              onClick={() => handleKonsul(item)}
                              className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold text-white transition-colors lg:flex-none ${
                                perluCepat
                                  ? "bg-[#FF6B00] hover:bg-[#E85F00]"
                                  : "bg-[#1A1A1A] hover:bg-black"
                              }`}
                            >
                              <IconWhatsApp className="h-3.5 w-3.5" />
                              Konsul Mekanik
                            </button>
                          </div>
                        </div>

                        {/* Rincian */}
                        {isExpanded && (
                          <div className="space-y-4 border-t border-[#E5E7EB] bg-[#F9FAFB] p-4 sm:p-6">
                            <NextStepsBox
                              motor={item.motor}
                              onDownload={() => handlePrint(item)}
                            />
                            <DiagnosaResultCard
                              data={item.hasil}
                              motor={item.motor}
                              showNextSteps={false}
                            />
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Banner tips */}
        <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFEDD5] text-[#FF6B00]">
                  <IconShield />
                </span>
                <div>
                  <h2 className="text-base font-extrabold tracking-[-0.02em] text-[#1A1A1A]">
                    Tips Aman Sebelum Masuk Bengkel
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#6B7280]">
                    Belum sempat ke bengkel? Pastikan riwayat keluhan di atas
                    diperiksa oleh mekanik bersertifikasi. Selalu minta nota
                    fisik dan cek kembali part bekas yang diganti untuk menjamin
                    kejujuran perbaikan tanpa biaya terselubung.
                  </p>
                </div>
              </div>

              <a
                href={getDealerSearch(riwayat[0]?.motor ?? "").url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                <IconStore className="h-4 w-4 text-[#6B7280]" />
                Cari Bengkel Resmi Terdekat
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Nota cetak — hanya tampil saat mencetak */}
      {printItem && (
        <div className="hidden print:block">
          <div className="mx-auto w-full max-w-[720px] px-6 py-8 text-[#111111]">
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#111111] pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  GARAGE77
                </p>
                <h1 className="mt-1 text-2xl font-bold">Nota Diagnosa Motor</h1>
              </div>
              <p className="text-right text-[11px]">
                {formatTanggal(printItem.tanggal)}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold">Motor</p>
                <p>
                  {printItem.motor}
                  {TAHUN_MOTOR[printItem.motor]
                    ? ` (${TAHUN_MOTOR[printItem.motor]})`
                    : ""}
                </p>
              </div>
              <div>
                <p className="font-semibold">Tingkat Keparahan</p>
                <p>
                  {
                    (SEVERITY_META[printItem.hasil.tingkat_keparahan] ??
                      SEVERITY_META.ringan).label
                  }
                </p>
              </div>
              <div className="col-span-2">
                <p className="font-semibold">Keluhan Awal</p>
                <p>{printItem.keluhan}</p>
              </div>
              <div className="col-span-2">
                <p className="font-semibold">Hasil Diagnosa</p>
                <p>{printItem.hasil.ringkasan}</p>
              </div>
            </div>

            {printItem.hasil.kemungkinan_penyebab.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold">
                  Kemungkinan Penyebab
                </p>
                <ol className="mt-1 list-decimal space-y-1 pl-4 text-xs">
                  {printItem.hasil.kemungkinan_penyebab.map(
                    (penyebab, index) => (
                      <li key={`nota-penyebab-${index}`}>{penyebab}</li>
                    )
                  )}
                </ol>
              </div>
            )}

            <div className="mt-4">
              <p className="text-xs font-semibold">Rekomendasi Part &amp; Jasa</p>
              {printItem.hasil.sparepart.length > 0 ? (
                <table className="mt-1.5 w-full border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-[#111111] text-left">
                      <th className="py-1.5 pr-2 font-semibold">Part</th>
                      <th className="py-1.5 pr-2 font-semibold">Tier</th>
                      <th className="py-1.5 pr-2 font-semibold">Harga Part</th>
                      <th className="py-1.5 font-semibold">Jasa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {printItem.hasil.sparepart.map((part, index) => (
                      <tr
                        key={`nota-part-${index}`}
                        className="border-b border-[#E5E7EB] align-top"
                      >
                        <td className="py-1.5 pr-2">{part.nama}</td>
                        <td className="py-1.5 pr-2 capitalize">
                          {part.tingkat}
                        </td>
                        <td className="py-1.5 pr-2">
                          {formatBiaya(part.harga?.min, part.harga?.max)}
                        </td>
                        <td className="py-1.5">
                          {formatBiaya(
                            part.biaya_jasa?.min,
                            part.biaya_jasa?.max
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="mt-1 text-[11px]">
                  Tidak ada rekomendasi part pada hasil ini.
                </p>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold">Estimasi Total Part &amp; Jasa</p>
                <p>{formatRentang(hitungEstimasi(printItem.hasil))}</p>
              </div>
              <div>
                <p className="font-semibold">Saran</p>
                <p>{printItem.hasil.keputusan.label}</p>
              </div>
            </div>

            <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[10px] leading-relaxed text-[#4B5563]">
              {printItem.hasil.disclaimer ||
                "Hasil ini adalah estimasi awal AI, bukan pengganti pemeriksaan mekanik. Masalah rem, kelistrikan, dan sistem bahan bakar wajib diperiksa di bengkel fisik."}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-8 text-[11px]">
              <div className="border-t border-[#111111] pt-2 text-center">
                Mekanik GARAGE77
              </div>
              <div className="border-t border-[#111111] pt-2 text-center">
                Pemilik Motor
              </div>
            </div>
          </div>
        </div>
      )}
    </HomePageShell>
  );
}

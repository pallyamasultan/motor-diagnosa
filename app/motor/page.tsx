import type { Metadata } from "next";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";
import { MotorCatalog } from "@/components/MotorCatalog";
import { MOTOR_DATA } from "@/knowledge/motor-data";

export const metadata: Metadata = {
  title: "Katalog Motor",
  description:
    "Jelajahi katalog motor Honda, Yamaha, Suzuki, dan Kawasaki beserta keluhan umum dan panduan perawatannya.",
};

const URUTAN_MEREK = ["honda", "yamaha", "suzuki", "kawasaki"] as const;

export default function MotorIndexPage() {
  const semuaMerek = Object.values(MOTOR_DATA);
  const totalModel = semuaMerek.reduce(
    (jumlah, brand) => jumlah + brand.models.length,
    0
  );
  const namaMerek = URUTAN_MEREK.map((id) => MOTOR_DATA[id].name);

  return (
    <HomePageShell>
      {/* Kepala halaman */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-12 lg:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
          DATABASE MEKANIK INDONESIA
        </p>

        <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
              Katalog Motor &amp; Basis Pengetahuan Masalah
            </h1>
            <p className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-[#6B7280]">
              Eksplorasi arsip teknis, keluhan harian umum, serta panduan
              pencegahan kendala untuk seluruh tipe roda dua populer di jalanan
              Indonesia.
            </p>
          </div>

          <div className="flex shrink-0 divide-x divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <div className="min-w-[124px] px-6 py-5">
              <p className="text-3xl font-extrabold leading-none tracking-[-0.04em]">
                {totalModel}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                Model Terdata
              </p>
            </div>
            <div className="min-w-[170px] px-6 py-5">
              <p className="text-3xl font-extrabold leading-none tracking-[-0.04em]">
                {semuaMerek.length}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                Merek
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#9CA3AF]">
                ({namaMerek.join(", ")})
              </p>
            </div>
          </div>
        </div>
      </section>

      <MotorCatalog />

      {/* Ajakan berkontribusi */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E5] text-[#FF6B00]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
                />
              </svg>
            </span>
            <div>
              <h2 className="text-lg font-bold tracking-[-0.01em]">
                Punya Catatan Penyakit Khas Motor Anda?
              </h2>
              <p className="mt-1 max-w-[640px] text-sm leading-relaxed text-[#6B7280]">
                Bantu sesama pengendara motor di Indonesia dengan menyumbang
                catatan diagnosa &amp; estimasi perbaikan langsung ke bank data
                GARAGE77.
              </p>
            </div>
          </div>

          <Link
            href="/diagnosa"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-[#1A1A1A] px-5 text-sm font-semibold text-white transition-colors hover:bg-black"
          >
            Kirim Catatan Mekanik
          </Link>
        </div>
      </section>
    </HomePageShell>
  );
}

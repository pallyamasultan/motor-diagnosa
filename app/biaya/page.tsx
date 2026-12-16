import type { Metadata } from "next";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";

export const metadata: Metadata = {
  title: "Biaya Sparepart & Servis",
  description:
    "Kisaran harga sparepart motor dan jasa bengkel: oli mesin, busi, aki, V-belt & roller, kampas rem, dan filter udara.",
};

type BarisBiaya = {
  sparepart: string;
  harga: string;
  jasa: string;
  catatanJasa?: string;
};

const BIAYA: BarisBiaya[] = [
  {
    sparepart: "Oli Mesin",
    harga: "Rp 35.000 – Rp 67.000",
    jasa: "Rp 15.000 – Rp 30.000",
  },
  {
    sparepart: "Busi",
    harga: "Rp 16.000 – Rp 205.000",
    jasa: "Rp 15.000 – Rp 35.000",
  },
  {
    sparepart: "Aki",
    harga: "Rp 139.900 – Rp 360.000",
    jasa: "Rp 20.000 – Rp 50.000",
  },
  {
    sparepart: "V-Belt & Roller",
    harga: "Rp 48.000 – Rp 170.000",
    jasa: "Rp 50.000 – Rp 120.000",
  },
  {
    sparepart: "Kampas Rem",
    harga: "Rp 62.999 – Rp 130.000",
    jasa: "Rp 20.000 – Rp 40.000",
  },
  {
    sparepart: "Filter Udara",
    harga: "Rp 120.780 – Rp 137.000",
    jasa: "Rp 50.000 – Rp 100.000",
    catatanJasa: "Paket tune up ringan",
  },
];

function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export default function BiayaPage() {
  return (
    <HomePageShell>
      {/* Kepala halaman */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-12 lg:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
          Biaya / Sparepart &amp; Servis
        </p>
        <h1 className="mt-4 max-w-[760px] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
          Biaya Sparepart &amp; Servis
        </h1>
        <p className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-[#6B7280]">
          Kisaran harga dari toko asli, bukan harga pasti.
        </p>
      </section>

      {/* Tabel biaya */}
      <section
        aria-label="Tabel kisaran biaya sparepart dan jasa"
        className="mx-auto w-full max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20"
      >
        <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <caption className="sr-only">
                Kisaran harga sparepart motor dan jasa bengkel di Indonesia
              </caption>
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F3F4F6]">
                  <th
                    scope="col"
                    className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]"
                  >
                    Sparepart
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]"
                  >
                    Kisaran Harga
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]"
                  >
                    Jasa Bengkel
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]"
                  >
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {BIAYA.map((baris) => (
                  <tr
                    key={baris.sparepart}
                    className="border-b border-[#E5E7EB] transition-colors last:border-b-0 hover:bg-[#FAFAFA]"
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-5 py-4 text-left text-sm font-semibold text-[#1A1A1A]"
                    >
                      {baris.sparepart}
                    </th>
                    <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#FF6B00]">
                      {baris.harga}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-[#4B5563]">
                      {baris.jasa}
                      {baris.catatanJasa && (
                        <span className="mt-0.5 block text-[11px] text-[#9CA3AF]">
                          {baris.catatanJasa}
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <Link
                        href="/diagnosa"
                        aria-label={`Diagnosa & cek harga part ${baris.sparepart}`}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#FF6B00] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#E85F00]"
                      >
                        Diagnosa &amp; Cek Harga
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-[#9CA3AF] lg:hidden">
          Geser tabel ke samping untuk melihat semua kolom.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
            <h2 className="text-sm font-bold">Dari mana angkanya?</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
              Kisaran harga part berasal dari hasil pencarian harga yang
              tercatat saat pengujian internal GARAGE77. Kisaran jasa mengacu
              pada tabel biaya jasa bengkel internal proyek dan belum termasuk
              harga part.
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-5">
            <h2 className="text-sm font-bold">Harga bisa berbeda</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
              Harga aktual berbeda tergantung kota, tipe motor, merek part, dan
              jenis bengkel. Selalu minta rincian sebelum pekerjaan dimulai.
              Untuk harga aktual dengan tautan sumber, gunakan Diagnosa.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-[#E5E7EB] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold">Butuh angka untuk kasus motormu?</p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Ceritakan keluhan, lalu lihat estimasi sparepart dan sumbernya.
            </p>
          </div>
          <Link
            href="/diagnosa"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
          >
            Mulai Diagnosa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </HomePageShell>
  );
}

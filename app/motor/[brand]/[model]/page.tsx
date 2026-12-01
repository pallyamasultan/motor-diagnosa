import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { readFileSync } from "node:fs";
import path from "node:path";
import { HomePageShell } from "@/components/home/HomePageShell";
import { MotorImage } from "@/components/MotorImage";
import {
  getBrand,
  getModel,
  modelFullName,
  allModelEntries,
  type MotorType,
} from "@/knowledge/motor-data";
import { getModelContent } from "@/knowledge/model-content";
import { getJadwalServis } from "@/knowledge/jadwal-servis";
import { getPanduan } from "@/knowledge/panduan-perawatan";

interface BarisBiayaJasa {
  layanan: string;
  min: number;
  max: number;
}

/**
 * Tabel biaya jasa dibaca dari data proyek (`knowledge/biaya-jasa.md`)
 * agar halaman tidak menyimpan angka harga baru. Hanya jasa bengkel umum;
 * harga part tidak tersedia di data proyek.
 */
const BIAYA_JASA: BarisBiayaJasa[] = (() => {
  try {
    const isi = readFileSync(
      path.join(process.cwd(), "knowledge", "biaya-jasa.md"),
      "utf8"
    );
    const baris: BarisBiayaJasa[] = [];

    for (const teks of isi.split(/\r?\n/)) {
      if (!teks.trim().startsWith("|")) continue;
      const kolom = teks.split("|").map((bagian) => bagian.trim());
      if (kolom.length < 6) continue;

      const layanan = kolom[1];
      const min = Number(kolom[2].replace(/\./g, ""));
      const max = Number(kolom[3].replace(/\./g, ""));
      if (!layanan || layanan.toLowerCase() === "jenis servis") continue;
      if (!Number.isFinite(min) || !Number.isFinite(max)) continue;

      baris.push({ layanan, min, max });
    }

    return baris;
  } catch {
    return [];
  }
})();

const FORMAT_RUPIAH = new Intl.NumberFormat("id-ID");

function formatRupiah(nilai: number): string {
  return `Rp ${FORMAT_RUPIAH.format(nilai)}`;
}

function cariBiaya(kata: string): BarisBiayaJasa | null {
  const target = kata.toLowerCase();
  return (
    BIAYA_JASA.find((baris) =>
      baris.layanan.toLowerCase().includes(target)
    ) ?? null
  );
}

/**
 * Peta estimasi jasa hanya dipakai bila keluhan benar-benar cocok dengan
 * jenis servis pada tabel biaya proyek. Selain itu biarkan kosong agar
 * halaman tidak mengarang harga.
 */
function estimasiJasa(keluhan: string, tipe: MotorType): BarisBiayaJasa | null {
  if (tipe === "Listrik") return null;

  const teks = keluhan.toLowerCase();
  if (teks.includes("rem")) return cariBiaya("kampas rem depan");
  if (teks.includes("oli")) return cariBiaya("ganti oli");
  if (
    teks.includes("aki") ||
    teks.includes("baterai") ||
    teks.includes("starter") ||
    teks.includes("lampu redup")
  ) {
    return cariBiaya("ganti aki");
  }
  if (teks.includes("busi")) return cariBiaya("ganti busi");
  if (
    tipe === "Matic" &&
    (teks.includes("cvt") ||
      teks.includes("tarikan") ||
      teks.includes("klak") ||
      teks.includes("gigi") ||
      teks.includes("tersendat"))
  ) {
    return cariBiaya("servis cvt");
  }
  if (
    teks.includes("injektor") ||
    teks.includes("injeksi") ||
    teks.includes("tersendat")
  ) {
    return cariBiaya("servis injeksi");
  }
  if (teks.includes("ban")) return cariBiaya("ganti ban luar");

  return null;
}

/**
 * Panduan yang sudah ada di proyek dipakai sebagai penjelasan penyebab umum.
 * Pemetaan hanya berdasarkan kata kunci keluhan; tidak ada penyebab baru.
 */
function pilihPanduan(keluhan: string, tipe: MotorType) {
  const teks = keluhan.toLowerCase();

  if (teks.includes("rem")) return getPanduan("cek-rem-berkala");
  if (teks.includes("oli")) return getPanduan("ganti-oli-berkala");
  if (
    tipe === "Listrik" &&
    (teks.includes("baterai") ||
      teks.includes("daya") ||
      teks.includes("charger") ||
      teks.includes("mengisi"))
  ) {
    return getPanduan("servis-berkala");
  }
  if (
    teks.includes("aki") ||
    teks.includes("baterai") ||
    teks.includes("starter") ||
    teks.includes("lampu redup")
  ) {
    return getPanduan("rawat-aki");
  }
  if (teks.includes("ban")) return getPanduan("cek-tekanan-ban");
  if (
    tipe === "Matic" &&
    (teks.includes("cvt") ||
      teks.includes("tarikan") ||
      teks.includes("klak") ||
      teks.includes("gigi") ||
      teks.includes("kopling") ||
      teks.includes("tersendat"))
  ) {
    return getPanduan("rawat-cvt-matic");
  }

  return getPanduan("servis-berkala");
}

/** Judul singkat diambil dari keluhan yang sama, tanpa menambah fakta baru. */
function pecahKeluhan(keluhan: string): { judul: string; gejala: string } {
  const pisah = keluhan.match(/^(.+?)(?:,\s*|\s+saat\s+)(.+)$/i);
  if (!pisah) return { judul: keluhan, gejala: keluhan };
  return { judul: pisah[1].trim(), gejala: keluhan };
}

export function generateStaticParams() {
  return allModelEntries().map(({ brandId, model }) => ({
    brand: brandId,
    model: model.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}): Promise<Metadata> {
  const { brand: brandId, model: modelId } = await params;
  const brand = getBrand(brandId);
  const model = brand ? getModel(brandId, modelId) : undefined;
  if (!brand || !model) return {};
  const fullName = modelFullName(brand, model);
  return {
    title: fullName,
    description: `Keluhan umum, jadwal servis, dan diagnosa AI untuk ${fullName}. Gratis, tanpa login.`,
  };
}

export default async function MotorDetailPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand: brandId, model: modelId } = await params;
  const brand = getBrand(brandId);
  const model = brand ? getModel(brandId, modelId) : undefined;

  if (!brand || !model) {
    notFound();
  }

  const content = getModelContent(model);
  const jadwal = getJadwalServis(model.type);
  const fullName = modelFullName(brand, model);
  const jumlahGejala = content.keluhanUmum.length;

  return (
    <HomePageShell>
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Remah roti */}
        <nav
          aria-label="Remah roti"
          className="flex flex-wrap items-center gap-2 py-4 text-xs text-[#6B7280]"
        >
          <Link
            href="/motor"
            className="transition-colors hover:text-[#FF6B00]"
          >
            Katalog Motor
          </Link>
          <span aria-hidden="true" className="text-[#D1D5DB]">
            &gt;
          </span>
          <span>{brand.name}</span>
          <span aria-hidden="true" className="text-[#D1D5DB]">
            &gt;
          </span>
          <span className="font-semibold text-[#1A1A1A]">{model.name}</span>
        </nav>

        {/* Profil motor */}
        <section className="grid gap-8 pb-10 lg:grid-cols-2 lg:gap-10 lg:pb-12">
          <div>
            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] [&>div]:rounded-none [&>div]:border-0 [&>div]:bg-[#F3F4F6]">
                <MotorImage
                  brand={brand}
                  model={model}
                  ratio="card"
                  priority
                />
              </div>
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#1A1A1A] shadow-sm backdrop-blur">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  className="h-3.5 w-3.5 text-[#16A34A]"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12.5 4.5 4.5L19 7.5"
                  />
                </svg>
                Basis Data Terverifikasi
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  className="h-3.5 w-3.5 text-[#FF6B00]"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="8.5" />
                  <path strokeLinecap="round" d="M12 8v4l2.5 1.5" />
                </svg>
                Tipe {model.type}
              </span>
              <span>Tahun {model.tahun}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B00]">
              Profil Spesifikasi &amp; Triage Kerusakan
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4.4vw,2.9rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
              {brand.name} {model.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
              <span className="font-semibold text-[#1A1A1A]">
                Produksi {model.tahun}
              </span>
              <span className="mx-2 text-[#D1D5DB]">•</span>
              Tipe {model.type}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1.5 text-xs font-semibold text-[#1A1A1A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" aria-hidden="true" />
                {brand.name}
              </span>
              <span className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1.5 text-xs font-semibold text-[#1A1A1A]">
                Tipe {model.type}
              </span>
              <span className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1.5 text-xs font-semibold text-[#1A1A1A]">
                Tahun {model.tahun}
              </span>
            </div>

            <Link
              href={`/diagnosa?motor=${encodeURIComponent(fullName)}`}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 11.5a8.5 8.5 0 0 1-12.3 7.5L3 21l2-5.7A8.5 8.5 0 1 1 21 11.5Z"
                />
                <path strokeLinecap="round" d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" />
              </svg>
              Diagnosa Masalah Motor Ini Sekarang
            </Link>
            <p className="mt-2 text-[11px] leading-relaxed text-[#6B7280]">
              Sistem akan mencocokkan gejala fisik dengan database catatan
              mekanik Garage77.
            </p>
          </div>
        </section>
      </div>

      {/* Masalah umum & panduan */}
      <section className="border-t border-[#E5E7EB]">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-[-0.025em]">
                    Daftar Masalah Umum &amp; Solusinya
                  </h2>
                  <p className="mt-1 max-w-[620px] text-sm leading-relaxed text-[#6B7280]">
                    Berdasarkan rangkuman keluhan pemilik {model.name} di bengkel
                    komunitas GARAGE77.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1D4ED8]">
                  {jumlahGejala} Gejala Utama Terpetakan
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {content.keluhanUmum.map((keluhan, index) => {
                  const { judul, gejala } = pecahKeluhan(keluhan);
                  const panduan = pilihPanduan(keluhan, model.type);
                  const biaya = estimasiJasa(keluhan, model.type);
                  const kategori = panduan?.kategori ?? "Umum";

                  return (
                    <article
                      key={keluhan}
                      className="overflow-hidden rounded-xl border border-[#E5E7EB] border-l-[3px] border-l-[#FF6B00] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
                    >
                      <div className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded bg-[#FF6B00] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                            #{index + 1} {kategori}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[19px] font-bold leading-snug tracking-[-0.015em]">
                          {judul}
                        </h3>

                        <div className="mt-3 rounded-lg bg-[#F3F4F6] px-4 py-3">
                          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#6B7280]">
                            Gejala Fisik yang Dirasakan:
                          </p>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#1A1A1A]">
                            {gejala}
                          </p>
                        </div>

                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#6B7280]">
                              Akar Penyebab Montir:
                            </p>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-[#1A1A1A]">
                              {panduan?.ringkas ??
                                "Belum ada catatan penyebab khusus untuk keluhan ini."}
                            </p>
                          </div>

                          <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#6B7280]">
                              Estimasi Biaya Jasa:
                            </p>
                            {biaya ? (
                              <>
                                <p className="mt-1.5 text-base font-bold text-[#1A1A1A]">
                                  {formatRupiah(biaya.min)} –{" "}
                                  {formatRupiah(biaya.max)}
                                </p>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#6B7280]">
                                  Belum termasuk harga part. Estimasi dari
                                  tabel biaya jasa proyek, bukan harga
                                  real-time.
                                </p>
                              </>
                            ) : (
                              <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B7280]">
                                Belum tersedia di basis data. Gunakan Diagnosa
                                untuk estimasi harga aktual.
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-3 border-t border-[#F3F4F6] pt-4 sm:flex-row sm:items-center sm:justify-between">
                          <p className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={1.8}
                              className="h-4 w-4 shrink-0 text-[#FF6B00]"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
                              />
                            </svg>
                            Perawatan berkala:{" "}
                            <strong className="font-semibold text-[#1A1A1A]">
                              {content.intervalSpa}
                            </strong>
                          </p>

                          <Link
                            href={`/diagnosa?motor=${encodeURIComponent(fullName)}&q=${encodeURIComponent(keluhan)}`}
                            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#FF6B00] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E85F00]"
                          >
                            Diagnosa masalah ini
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2.4}
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 12h16M14 6l6 6-6 6"
                              />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <p className="mt-6 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] p-4 text-[11px] leading-relaxed text-[#9A3412]">
                <strong className="font-semibold">Catatan keselamatan:</strong>{" "}
                seluruh isi halaman ini adalah estimasi awal, bukan pengganti
                inspeksi mekanik. Masalah rem, kelistrikan, dan sistem bahan
                bakar wajib diperiksa di bengkel fisik.
              </p>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    className="h-5 w-5 text-[#FF6B00]"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
                    />
                  </svg>
                  <h2 className="text-lg font-bold tracking-[-0.01em]">
                    Panduan Rawat Montir
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Jadwal disiplin khusus {model.name} agar bebas mogok &amp;
                  tarikan tetap padat:
                </p>

                <ol className="mt-4 divide-y divide-[#F3F4F6]">
                  {jadwal.map((item, index) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-[11px] font-bold text-[#FF6B00]">
                        {index + 1}
                      </span>
                      <div className="flex flex-1 flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                        <p className="text-[13px] font-semibold leading-snug text-[#1A1A1A]">
                          {item.label}
                        </p>
                        <span className="shrink-0 text-[11px] font-bold text-[#FF6B00] sm:text-right">
                          {item.interval}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-4 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] p-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#C2410C]">
                    Tips Perawatan:
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#7C2D12]">
                    {content.catatanSpa}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-[#FF6B00]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 11.5a8.5 8.5 0 0 1-12.3 7.5L3 21l2-5.7A8.5 8.5 0 1 1 21 11.5Z"
                      />
                      <path
                        strokeLinecap="round"
                        d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"
                      />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-[-0.01em]">
                      Punya Gejala Berbeda?
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                      Konsultasi langsung tanpa dipungut biaya — Mekanik
                      komunitas kami siap bantu verifikasi kode DTC di lampu
                      speedometer atau rekaman suara mesin motor Anda.
                    </p>
                  </div>
                </div>

                <Link
                  href="/diagnosa"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
                >
                  Tanya Mekanik GARAGE77
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </HomePageShell>
  );
}

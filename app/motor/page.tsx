import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { MotorCatalog } from "@/components/MotorCatalog";

export const metadata: Metadata = {
  title: "Katalog Motor",
  description:
    "Pilih merk dan tipe motor Honda, Yamaha, Suzuki, atau Kawasaki untuk mulai diagnosa.",
};

export default function MotorIndexPage() {
  return (
    <SiteShell>
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-[1320px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="accent-bar" />
            <span className="kicker text-accent-deep">Katalog / Semua merek</span>
          </div>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="display max-w-2xl text-4xl text-ink sm:text-5xl lg:text-6xl">
              Cari motormu,
              <br />
              <span className="serif-accent text-accent-deep">lalu mulai dari keluhannya.</span>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Setiap halaman motor memuat keluhan umum, jadwal servis berkala,
              dan tombol diagnosa cepat. Pilih yang paling dekat dengan
              motormu.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <MotorCatalog />
      </div>
    </SiteShell>
  );
}

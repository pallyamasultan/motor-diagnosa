import type { Metadata } from "next";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";
import { PANDUAN_PERAWATAN } from "@/knowledge/panduan-perawatan";

export const metadata: Metadata = {
  title: "Panduan Perawatan Motor",
  description:
    "Panduan simpel perawatan motor: ganti oli, rawat CVT, cek rem, rawat aki, cek tekanan ban, dan servis berkala.",
};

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

export default function PanduanPage() {
  return (
    <HomePageShell>
      {/* Kepala halaman */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-12 lg:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
          Panduan / Perawatan
        </p>
        <h1 className="mt-4 max-w-[720px] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
          Panduan Perawatan Motor
        </h1>
        <p className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-[#6B7280]">
          Panduan simpel biar motormu awet.
        </p>
      </section>

      {/* Daftar panduan */}
      <section
        aria-label="Daftar panduan perawatan"
        className="mx-auto w-full max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PANDUAN_PERAWATAN.map((item) => (
            <Link
              key={item.slug}
              href={`/panduan/${item.slug}`}
              className="group flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors hover:border-[#FF6B00]"
            >
              <span className="w-fit rounded-md bg-[#FFF0E5] px-2.5 py-1 text-[11px] font-semibold text-[#FF6B00]">
                {item.kategori}
              </span>
              <h2 className="mt-4 text-lg font-bold tracking-[-0.01em] transition-colors group-hover:text-[#FF6B00]">
                {item.judul}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280]">
                {item.ringkas}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B00]">
                Baca panduan
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
            />
            <path strokeLinecap="round" d="M12 9v4M12 17h.01" />
          </svg>
          <p className="text-xs leading-relaxed text-[#4B5563]">
            <strong className="font-semibold text-[#1A1A1A]">Catatan:</strong>{" "}
            panduan ini bersifat umum. Untuk masalah rem, kelistrikan utama, dan
            sistem bahan bakar, selalu periksakan motor ke bengkel fisik.
          </p>
        </div>
      </section>
    </HomePageShell>
  );
}

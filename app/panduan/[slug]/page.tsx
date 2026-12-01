import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomePageShell } from "@/components/home/HomePageShell";
import {
  PANDUAN_PERAWATAN,
  getPanduan,
} from "@/knowledge/panduan-perawatan";

export function generateStaticParams() {
  return PANDUAN_PERAWATAN.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const panduan = getPanduan(slug);
  if (!panduan) return {};
  return {
    title: panduan.judul,
    description: panduan.ringkas,
  };
}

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

export default async function PanduanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const panduan = getPanduan(slug);

  if (!panduan) {
    notFound();
  }

  return (
    <HomePageShell>
      <article className="mx-auto w-full max-w-[820px] px-5 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
        <nav aria-label="Remah roti" className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
          <Link href="/panduan" className="font-medium transition-colors hover:text-[#FF6B00]">
            Panduan
          </Link>
          <span aria-hidden="true" className="text-[#9CA3AF]">
            /
          </span>
          <span className="text-[#1A1A1A]">{panduan.judul}</span>
        </nav>

        <header className="mt-6">
          <span className="inline-flex rounded-md bg-[#FFF0E5] px-2.5 py-1 text-[11px] font-semibold text-[#FF6B00]">
            {panduan.kategori}
          </span>
          <h1 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
            {panduan.judul}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6B7280]">
            {panduan.ringkas}
          </p>
        </header>

        <div className="mt-8 rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-8">
          <h2 className="text-base font-bold">Yang perlu diperhatikan</h2>
          <ul className="mt-4 space-y-3">
            {panduan.poin.map((poin) => (
              <li
                key={poin}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#4B5563]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-[#FF6B00]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    className="h-2.5 w-2.5"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {poin}
              </li>
            ))}
          </ul>

          {panduan.catatan && (
            <div className="mt-6 rounded-lg border border-[#FDE4D2] bg-[#FFF7F0] p-4">
              <p className="text-xs leading-relaxed text-[#7C4A24]">
                <strong className="font-semibold">Penting:</strong>{" "}
                {panduan.catatan}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/panduan"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F3F4F6]"
          >
            Kembali ke Panduan
          </Link>
          <Link
            href="/diagnosa"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
          >
            Tanya Kondisi Motormu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-8 text-[11px] leading-relaxed text-[#6B7280]">
          Panduan ini adalah informasi umum, bukan pengganti pemeriksaan
          mekanik. Selalu rujuk buku manual motor untuk angka dan prosedur yang
          pasti.
        </p>
      </article>
    </HomePageShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { BrandLogo } from "@/components/BrandLogo";
import { MotorImage } from "@/components/MotorImage";
import {
  getBrand,
  getModel,
  modelFullName,
  allModelEntries,
} from "@/knowledge/motor-data";
import { getModelContent } from "@/knowledge/model-content";
import { getJadwalServis } from "@/knowledge/jadwal-servis";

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
  const contohKeluhan = content.keluhanUmum.slice(0, 3);

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Remah roti */}
        <nav
          aria-label="Remah roti"
          className="flex flex-wrap items-center gap-2 border-b border-line py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-faint"
        >
          <Link href="/" className="transition-colors hover:text-accent-deep">
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/motor" className="transition-colors hover:text-accent-deep">
            Motor
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/motor" className="capitalize transition-colors hover:text-accent-deep">
            {brand.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{model.name}</span>
        </nav>

        {/* Kepala halaman */}
        <header className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center bg-white p-1.5 ring-1 ring-line">
                  <BrandLogo brand={brand} size="md" />
                </div>
                <span className="chip border-accent/40 text-accent-deep">
                  {model.type}
                </span>
                <span className="mono-label">Tahun {model.tahun}</span>
              </div>

              <h1 className="display mt-7 text-4xl text-ink sm:text-5xl lg:text-6xl">
                {brand.name}
                <br />
                <span className="serif-accent text-accent-deep">{model.name}</span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                Halaman kerja untuk {fullName}. Mulai dari keluhan yang paling
                dekat, atau langsung buka diagnosa dengan motor ini terisi
                otomatis.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/diagnosa?motor=${encodeURIComponent(fullName)}`}
                className="btn btn-accent"
              >
                Diagnosa motor ini
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="h-4 w-4" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/motor" className="btn btn-outline">
                Katalog lain
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MotorImage
              brand={brand}
              model={model}
              ratio="wide"
              priority
              className="w-full"
            />
            <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
              <span>Foto / siluet tipe {model.type.toLowerCase()}</span>
              <span>{model.tahun}</span>
            </div>
          </div>
        </header>

        {/* Isi */}
        <div className="grid gap-0 border-t border-line lg:grid-cols-2">
          {/* Keluhan umum */}
          <section className="border-b border-line py-8 lg:border-b-0 lg:border-r lg:pr-10">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="display text-2xl text-ink">Keluhan umum</h2>
              <span className="mono-label">01</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-faint">
              Masalah yang paling sering dilaporkan pengguna {model.name}.
            </p>

            <ol className="mt-6 border-t border-line">
              {content.keluhanUmum.map((keluhan, i) => (
                <li
                  key={i}
                  className="flex gap-4 border-b border-line py-3.5 text-sm leading-snug text-muted"
                >
                  <span className="font-mono text-[10px] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{keluhan}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <p className="mono-label mb-3">Langsung diagnosa</p>
              <div className="flex flex-wrap gap-2">
                {contohKeluhan.map((k) => (
                  <Link
                    key={k}
                    href={`/diagnosa?motor=${encodeURIComponent(fullName)}&q=${encodeURIComponent(k)}`}
                    className="border border-line bg-paper px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent-deep"
                  >
                    {k}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Jadwal servis */}
          <section className="py-8 lg:pl-10">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="display text-2xl text-ink">Jadwal servis</h2>
              <span className="mono-label">02</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-faint">
              Estimasi umum untuk tipe {model.type}. Ikuti buku manual untuk
              angka pasti.
            </p>

            <div className="mt-6 border-t border-line">
              {jadwal.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 border-b border-line py-3.5"
                >
                  <span className="text-sm text-muted">
                    <span aria-hidden="true" className="mr-2 inline-block h-1.5 w-1.5 bg-accent" />
                    {item.label}
                  </span>
                  <span className="shrink-0 font-mono text-xs font-medium text-ink">
                    {item.interval}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 border-l-2 border-accent pl-3 text-[11px] leading-relaxed text-faint">
              {content.catatanSpa}
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="my-10 grid border border-line bg-ink text-paper lg:grid-cols-12">
          <div className="p-7 sm:p-9 lg:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              Punya keluhan lain?
            </p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">
              Ceritakan saja.
              <span className="serif-accent" style={{ color: "var(--c-accent)" }}>
                {" "}Gratis.
              </span>
            </h2>
          </div>
          <div className="flex items-center border-t border-paper/20 p-7 lg:col-span-4 lg:border-l lg:border-t-0">
            <Link href={`/diagnosa?motor=${encodeURIComponent(fullName)}`} className="btn btn-accent w-full">
              Mulai diagnosa {model.name}
            </Link>
          </div>
        </div>

        <div className="pb-12">
          <Link href="/motor" className="link-arrow">
            <span aria-hidden="true">←</span> Kembali ke katalog
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}

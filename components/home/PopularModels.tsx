import Link from "next/link";
import { MotorImage } from "@/components/MotorImage";
import { MOTOR_DATA, type BrandId } from "@/knowledge/motor-data";

/**
 * Empat model yang paling sering muncul di keluhan pengguna.
 * Foto asli otomatis dipakai oleh <MotorImage> jika file
 * public/motor/<brandId>/<modelId>.png tersedia di manifest.
 */
const POPULAR: {
  brandId: BrandId;
  modelId: string;
  keluhan: string;
}[] = [
  {
    brandId: "honda",
    modelId: "vario-160",
    keluhan: "CVT gredek, tarikan awal, dan servis rutin.",
  },
  {
    brandId: "honda",
    modelId: "beat",
    keluhan: "Aki tekor, busi, dan perawatan harian.",
  },
  {
    brandId: "yamaha",
    modelId: "nmax-155",
    keluhan: "Perawatan CVT, rem, dan kelistrikan.",
  },
  {
    brandId: "honda",
    modelId: "pcx-160",
    keluhan: "Servis berkala, CVT, dan sistem injeksi.",
  },
];

function ArrowRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

export function PopularModels() {
  const items = POPULAR.flatMap((item) => {
    const brand = MOTOR_DATA[item.brandId];
    const model = brand.models.find((entry) => entry.id === item.modelId);
    return model ? [{ ...item, brand, model }] : [];
  });

  return (
    <section aria-labelledby="populer-title" className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6B00] sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" aria-hidden="true" />
              Paling Sering Dibawa ke Bengkel
            </p>
            <h2
              id="populer-title"
              className="mt-3 text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold tracking-[-0.035em] text-[#1A1A1A]"
            >
              Motor yang Sering Didiagnosa
            </h2>
            <p className="mt-2 max-w-[560px] text-sm leading-relaxed text-[#6B7280]">
              Empat model ini paling sering ditanyakan. Klik kartunya untuk
              melihat masalah umum dan langkah pengecekannya.
            </p>
          </div>

          <Link
            href="/motor"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
          >
            Lihat semua motor
            <ArrowRight />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ brand, model, keluhan }) => (
            <Link
              key={`${brand.id}-${model.id}`}
              href={`/motor/${brand.id}/${model.id}`}
              aria-label={`Lihat masalah umum ${brand.name} ${model.name}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#FF6B00] hover:shadow-[0_8px_24px_rgba(16,24,40,0.08)]"
            >
              <div className="relative">
                <div className="[&>div]:rounded-none [&>div]:border-0 [&>div]:bg-[#F3F4F6]">
                  <MotorImage
                    brand={brand}
                    model={model}
                    ratio="card"
                    className="bg-[#F3F4F6]"
                  />
                </div>
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] shadow-sm backdrop-blur">
                  {brand.name}
                  <span className="mx-1 text-[#FF6B00]">•</span>
                  {model.type}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#1A1A1A] transition-colors group-hover:text-[#FF6B00]">
                  {model.name}
                </h3>
                <p className="mt-2 flex-1 text-[12px] leading-relaxed text-[#6B7280]">
                  {keluhan}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#FF6B00]">
                  Lihat Masalah Umum
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

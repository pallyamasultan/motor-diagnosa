import Link from "next/link";
import { MOTOR_DATA } from "@/knowledge/motor-data";

const TOTAL_MODEL = Object.values(MOTOR_DATA).reduce(
  (total, brand) => total + brand.models.length,
  0
);

const TICKER = [
  "CVT GREDEK",
  "REM BERDECIT",
  "SUSAH HIDUP PAGI",
  "TARIKAN NGEMPOS",
  "STANG GOYANG",
  "LAMPU MATI",
  "MODIFIKASI TAMPILAN",
  "SERVIS BERKALA",
];

const KELUHAN = [
  {
    title: "CVT gredek saat tarikan awal",
    description: "Gejala khas matic: mangkok ganda kotor atau per sentri aus",
  },
  {
    title: "Mesin susah hidup pagi hari",
    description: "Voltase aki drop, busi kotor, atau kompresi silinder bocor halus",
  },
  {
    title: "Rem bunyi berdecit tajam",
    description: "Kampas rem tipis menyentuh piringan atau kemasukan partikel pasir",
  },
  {
    title: "Tarikan gas berat & ngempos",
    description: "Filter udara buntu, throttle body kotor, atau injector tersumbat",
  },
  {
    title: "Stang goyang saat jalan",
    description: "Komstir aus kendor, velg speleng, atau ban luar bergelombang",
  },
  {
    title: "Ganti shockbreaker tabung",
    description: "Rekomendasi ukuran panjang, rebound empuk, dan kecocokan arm",
  },
];

const LANGKAH = [
  {
    nomor: "01",
    judul: "Sebut motormu",
    teks: "Pilih merek dan tipe motor. Kalau belum yakin, cukup tulis modelnya — kami carikan.",
    icon: "bike" as const,
  },
  {
    nomor: "02",
    judul: "Ceritakan gejalanya",
    teks: "Suara aneh, getaran, bau, atau rasa tidak nyaman saat dikendarai. Pakai bahasa sendiri.",
    icon: "sound" as const,
  },
  {
    nomor: "03",
    judul: "Baca kartu hasil",
    teks: "Dugaan penyebab, estimasi biaya, dan arahan: kerjakan sendiri atau serahkan ke bengkel.",
    icon: "receipt" as const,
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

function ExternalArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M9 6h9v9" />
    </svg>
  );
}

function StepIcon({ name }: { name: "bike" | "sound" | "receipt" }) {
  if (name === "bike") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        className="h-4 w-4"
        aria-hidden="true"
      >
        <circle cx="5.5" cy="17.5" r="3.5" />
        <circle cx="18.5" cy="17.5" r="3.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.5h4.5l3-7H20M14 6h3l2 3M6 9h5l2.5 5" />
      </svg>
    );
  }
  if (name === "sound") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h2l2-5 3 10 3-14 3 12 2-3h3" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z" />
      <path strokeLinecap="round" d="M9 7h6M9 11h6" />
    </svg>
  );
}

/** Ticker oranye berisi keluhan umum. Sengaja bukan tautan/tombol. */
export function HomeTicker() {
  return (
    <section aria-label="Keluhan umum" className="overflow-hidden bg-[#FF6B00] text-white">
      <p className="sr-only">Keluhan yang sering dibahas: {TICKER.join(", ")}.</p>
      <div className="marquee py-2.5" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center">
              {TICKER.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-4 px-4 text-[10px] font-bold uppercase tracking-[0.14em]"
                >
                  {item}
                  <span className="text-[13px] leading-none text-[#FFD0AB]">•</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ComplaintSection() {
  return (
    <section aria-labelledby="keluhan-title" className="bg-[#F3F4F6]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[700px]">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6B00] sm:text-[11px]">
              Database Bengkel
            </p>
            <h2
              id="keluhan-title"
              className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold tracking-[-0.035em] text-[#1A1A1A]"
            >
              Keluhan yang paling sering mampir.
            </h2>
            <p className="mt-3 max-w-[520px] text-sm leading-relaxed text-[#6B7280]">
              Tidak menemukan gejala yang sama? Tulis saja versimu sendiri di
              halaman diagnosa.
            </p>
          </div>
          <Link
            href="/diagnosa"
            className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FF6B00] transition-colors hover:text-[#E85F00] sm:text-[11px]"
          >
            Tulis Keluhan Sendiri
            <ExternalArrow />
          </Link>
        </div>

        <div className="mt-7 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          {KELUHAN.map((item, index) => (
            <Link
              key={item.title}
              href={`/diagnosa?q=${encodeURIComponent(item.title)}`}
              className="group flex items-center gap-3.5 border-b border-[#E5E7EB] px-4 py-4 transition-colors last:border-b-0 hover:bg-[#FAFAFA] sm:gap-5 sm:px-6 sm:py-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F3F4F6] text-[10px] font-semibold text-[#6B7280] sm:h-9 sm:w-9">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold leading-snug text-[#1A1A1A] sm:text-[15px]">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[11px] leading-snug text-[#6B7280] sm:text-xs">
                  {item.description}
                </span>
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F3F4F6] text-[#6B7280] transition-colors group-hover:bg-[#FF6B00] group-hover:text-white sm:h-9 sm:w-9">
                <ArrowRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StepsSection() {
  return (
    <section aria-labelledby="langkah-title" className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6B00] sm:text-[11px]">
            Cara Kerja
          </p>
          <h2
            id="langkah-title"
            className="mt-3 text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold tracking-[-0.035em] text-[#1A1A1A]"
          >
            Tiga langkah. Tidak lebih.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
            Dirancang praktis agar kamu tidak bingung lagi di depan mekanik
            bengkel.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {LANGKAH.map((step) => (
            <article
              key={step.nomor}
              className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-2xl font-extrabold leading-none tracking-[-0.04em] text-[#FF6B00]">
                  {step.nomor}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF2F7] text-[#4B5563]">
                  <StepIcon name={step.icon} />
                </span>
              </div>
              <h3 className="mt-5 text-base font-bold tracking-[-0.01em] text-[#1A1A1A] sm:text-lg">
                {step.judul}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                {step.teks}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CatalogCta() {
  return (
    <section aria-labelledby="katalog-cta-title" className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="rounded-xl bg-[#EEF2F7] p-6 sm:p-9 lg:p-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
            Daftar Lengkap
          </p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-[560px]">
              <h2
                id="katalog-cta-title"
                className="text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#1A1A1A]"
              >
                Mulai dari motormu, bukan dari merek favorit kami
              </h2>
              <p className="mt-3 max-w-[520px] text-sm leading-relaxed text-[#6B7280]">
                Informasi suku cadang, kapasitas oli resmi, dan panduan
                mekanikal untuk ratusan tipe kendaraan yang beredar di
                Indonesia.
              </p>
            </div>
            <Link
              href="/motor"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#1A1A1A] px-5 text-[10px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-black sm:text-[11px]"
            >
              Lihat Semua {TOTAL_MODEL} Tipe
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5h16v13H4zM8 5.5v13M4 10h4M4 14h4" />
              </svg>
            </Link>
          </div>

          <div className="mt-7 flex flex-col gap-2 border-t border-[#DDE3EA] pt-5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:flex-row sm:items-center sm:justify-between sm:text-[10px]">
            <span>Honda / Yamaha / Suzuki / Kawasaki</span>
            <span>{TOTAL_MODEL} Tipe Motor Terdaftar</span>
          </div>
        </div>
      </div>
    </section>
  );
}

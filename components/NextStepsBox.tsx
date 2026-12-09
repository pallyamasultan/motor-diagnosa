"use client";

import { getDealerSearch } from "@/lib/dealer-links";

const STEPS = [
  "Unduh / Cetak hasil ini — simpan di HP atau print, bawa ke bengkel.",
  "Cari bengkel resmi terdekat — klik tombol di bawah, ikuti Google Maps.",
  "Sampai di bengkel, tunjukin hasil ini ke mekanik, bilang: “Tolong cek bagian ini ya.”",
];

export function NextStepsBox({
  motor,
  onDownload,
  className = "",
}: {
  motor: string;
  onDownload: () => void;
  className?: string;
}) {
  const dealer = getDealerSearch(motor);

  return (
    <div
      className={`rounded-xl border border-[#FDE4D2] bg-[#FFF7F0] p-5 sm:p-6 ${className}`}
    >
      <h3 className="text-base font-extrabold tracking-[-0.01em] text-[#1A1A1A]">
        Habis ini ngapain?
      </h3>
      <ol className="mt-3 space-y-2.5">
        {STEPS.map((step, index) => (
          <li
            key={index}
            className="flex gap-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-[11px] font-bold text-white">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={onDownload}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
            />
          </svg>
          Unduh Hasil Diagnosa
        </button>

        <a
          href={dealer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
            />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Cari Bengkel Resmi Terdekat
        </a>
      </div>
    </div>
  );
}

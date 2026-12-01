import type { Metadata } from "next";
import Link from "next/link";
import { HomePageShell } from "@/components/home/HomePageShell";

export const metadata: Metadata = {
  title: "Modifikasi Motor",
  description:
    "Pilih jenis modifikasi tampilan motor: velg, body, lampu, spion, atau decal. Tanya rekomendasi dan kisaran biayanya lewat diagnosa GARAGE77.",
};

type PilihanModifikasi = {
  id: string;
  nama: string;
  deskripsi: string;
  ikon: "velg" | "body" | "lampu" | "spion" | "decal";
};

const PILIHAN: PilihanModifikasi[] = [
  {
    id: "velg",
    nama: "Velg",
    deskripsi:
      "Ganti model atau warna velg supaya tampilan motor lebih sporty dan proporsional.",
    ikon: "velg",
  },
  {
    id: "body",
    nama: "Body",
    deskripsi:
      "Ubah panel bodi atau fairing untuk tampilan yang lebih segar tanpa mengorbankan kenyamanan.",
    ikon: "body",
  },
  {
    id: "lampu",
    nama: "Lampu",
    deskripsi:
      "Upgrade lampu utama atau sein agar pencahayaan lebih terang dan tampilan lebih modern.",
    ikon: "lampu",
  },
  {
    id: "spion",
    nama: "Spion",
    deskripsi:
      "Pilih spion yang enak dipakai dan tetap memberi pandangan luas ke belakang.",
    ikon: "spion",
  },
  {
    id: "decal",
    nama: "Decal / Stiker",
    deskripsi:
      "Tambahkan decal atau stiker untuk tampilan yang lebih personal dan tidak pasaran.",
    ikon: "decal",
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

function ModifikasiIcon({ name }: { name: PilihanModifikasi["ikon"] }) {
  const className = "h-5 w-5";
  switch (name) {
    case "velg":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path
            strokeLinecap="round"
            d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M18.4 5.6l-4.2 4.2M9.8 14.2l-4.2 4.2"
          />
        </svg>
      );
    case "body":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className={className}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 15l2-5 4-2h6l4 2 2 5"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 15h16v3H4zM7 9h10" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      );
    case "lampu":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className={className}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.45.6 1.2.6 2.2h6c0-1 0-1.75.6-2.2A6 6 0 0 0 12 3Z"
          />
        </svg>
      );
    case "spion":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className={className}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 5h4a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
          />
          <path strokeLinecap="round" d="M12 8H6a2 2 0 0 0-2 2v7M4 21l2-4" />
        </svg>
      );
    case "decal":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className={className}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20 12.5V19a1 1 0 0 1-1 1h-6.5L4 11.5V5a1 1 0 0 1 1-1h6.5L20 12.5Z"
          />
          <circle cx="8.5" cy="8.5" r="1.4" />
          <path strokeLinecap="round" d="M14 13l-2.5 2.5L9 13" />
        </svg>
      );
  }
}

export default function ModifikasiPage() {
  return (
    <HomePageShell>
      {/* Kepala halaman */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-12 lg:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
          Modifikasi / Tampilan
        </p>
        <h1 className="mt-4 max-w-[720px] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
          Modifikasi Motor
        </h1>
        <p className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-[#6B7280]">
          Mau ganti tampilan motor? Tanya dulu, jangan asal ganti.
        </p>
      </section>

      {/* Kartu pilihan */}
      <section
        aria-label="Pilihan modifikasi"
        className="mx-auto w-full max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILIHAN.map((item, index) => {
            const tanya =
              `Saya mau modifikasi ${item.nama.toLowerCase()} motor saya. ` +
              "Beri rekomendasi pilihan, kisaran biaya, dan hal yang perlu diperhatikan.";

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors hover:border-[#FF6B00]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF0E5] text-[#FF6B00]">
                    <ModifikasiIcon name={item.ikon} />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    0{index + 1}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-bold tracking-[-0.01em]">
                  {item.nama}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280]">
                  {item.deskripsi}
                </p>

                <Link
                  href={`/diagnosa?q=${encodeURIComponent(tanya)}`}
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
                >
                  Tanya Modifikasi Ini
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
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
            modifikasi tampilan tetap harus memperhatikan keselamatan. Pemasangan
            lampu menyangkut kelistrikan, sedangkan sistem rem dan roda wajib
            dikerjakan mekanik bengkel fisik.
          </p>
        </div>
      </section>
    </HomePageShell>
  );
}

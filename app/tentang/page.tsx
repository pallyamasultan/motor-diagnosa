import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { CreatorProfile } from "@/components/CreatorProfile";

export const metadata: Metadata = {
  title: "Tentang & Profil Pembuat",
  description:
    "Mengenal profil pengembang di balik GARAGE 77, visi platform, cara kerja sistem AI, serta batasan diagnosa.",
};

const PILAR = [
  {
    nomor: "01",
    judul: "Analisa keluhan",
    teks:
      "Keluhan bahasa sehari-hari diterjemahkan menjadi dugaan komponen bermasalah, gejala CVT/mesin, dan tingkat keparahan.",
  },
  {
    nomor: "02",
    judul: "Harga dari sumber",
    teks:
      "Harga sparepart diambil dari hasil pencarian aktual di marketplace, disertai tautan sumber dan tanggal perolehan.",
  },
  {
    nomor: "03",
    judul: "Tarif jasa terukur",
    teks:
      "Ongkos jasa memakai referensi bengkel Indonesia, bukan tebakan. Jika data tidak ada, kami katakan tidak ada.",
  },
];

const BATAS = [
  {
    judul: "Estimasi awal",
    teks:
      "Hasil bukan pemeriksaan fisik. Pastikan cek langsung di bengkel sebelum memutuskan perbaikan besar.",
  },
  {
    judul: "Komponen kritis",
    teks:
      "Rem, kelistrikan utama, dan jalur bahan bakar wajib ditangani mekanik profesional demi keselamatan.",
  },
  {
    judul: "Keputusan akhir",
    teks:
      "Gunakan hasil sebagai bekal diskusi dengan bengkel agar tidak mudah diarahkan ke perbaikan yang tidak perlu.",
  },
];

export default function TentangPage() {
  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Kepala */}
        <header className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">Tentang / Garage 77</span>
            </div>
            <h1 className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl">
              Alat bantu,
              <br />
              <span className="serif-accent text-accent-deep">bukan dukun.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Menghubungkan kecerdasan buatan dengan otomotif roda dua
              Indonesia: diagnosa awal yang jujur, transparan, dan bisa
              dimengerti siapa saja — termasuk yang baru belajar soal motor.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip">Tanpa login</span>
              <span className="chip">Riwayat lokal</span>
              <span className="chip">Estimasi terbuka</span>
            </div>
          </div>
        </header>

        {/* Profil pembuat */}
        <section aria-labelledby="creator-title" className="py-12 lg:py-16">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 id="creator-title" className="display text-2xl text-ink sm:text-3xl">
              Di balik layar
            </h2>
            <span className="mono-label">01 / Profil</span>
          </div>
          <CreatorProfile />
        </section>

        {/* Cara kerja */}
        <section className="border-t border-line py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mono-label">02 / Cara kerja</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                Tiga pilar,
                <br />
                <span className="serif-accent text-accent-deep">satu batasan.</span>
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                Semua bagian dirancang untuk memberi gambaran awal — bukan
                menggantikan mekanik.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-ink">
                {PILAR.map((p) => (
                  <div
                    key={p.nomor}
                    className="grid gap-2 border-b border-line py-6 sm:grid-cols-[48px_1fr_1.4fr] sm:items-baseline sm:gap-5"
                  >
                    <span className="font-mono text-[10px] text-faint">{p.nomor}</span>
                    <h3 className="text-base font-bold text-ink">{p.judul}</h3>
                    <p className="text-sm leading-relaxed text-muted">{p.teks}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Batasan */}
        <section className="border-t border-line py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mono-label">03 / Batasan</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                Yang <span className="serif-accent text-accent-deep">tidak</span> kami lakukan.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-faint">
              Kejujuran soal batas kemampuan adalah bagian dari produk, bukan
              catatan kaki.
            </p>
          </div>

          <div className="mt-8 grid border-l border-t border-line md:grid-cols-3">
            {BATAS.map((b, i) => (
              <div key={b.judul} className="border-b border-r border-line p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-ink">{b.judul}</h3>
                  <span className="font-mono text-[10px] text-faint">
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{b.teks}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Privasi */}
        <section className="border-y border-line bg-surface px-5 py-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-ink">Privasi tanpa akun</h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                Tidak ada registrasi. Riwayat tersimpan di peramban Anda dan
                bisa dihapus kapan saja dari halaman riwayat.
              </p>
            </div>
            <Link href="/riwayat" className="btn btn-outline btn-sm shrink-0">
              Lihat riwayat lokal
            </Link>
          </div>
        </section>

        {/* CTA */}
        <div className="my-12 grid border border-line lg:grid-cols-12">
          <div className="bg-ink p-7 text-paper sm:p-10 lg:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              Mulai dari keluhan terkecil
            </p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">
              Ceritakan motormu.
              <br />
              <span className="serif-accent" style={{ color: "var(--c-accent)" }}>
                Kami mulai dari sana.
              </span>
            </h2>
          </div>
          <div className="flex flex-col justify-center gap-3 border-t border-line p-7 lg:col-span-4 lg:border-l lg:border-t-0">
            <Link href="/diagnosa" className="btn btn-accent w-full">
              Mulai diagnosa
            </Link>
            <Link href="/motor" className="btn btn-outline w-full">
              Katalog motor
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

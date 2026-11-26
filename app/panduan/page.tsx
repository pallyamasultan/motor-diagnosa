import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { ARTIKEL } from "@/knowledge/artikel";

export const metadata: Metadata = {
  title: "Panduan Motor",
  description:
    "Panduan singkat penanganan keluhan motor umum: mesin, rem, performa, dan perawatan.",
};

export default function PanduanPage() {
  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <header className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">Panduan / Ringkas</span>
            </div>
            <h1 className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl">
              Tahu dulu.
              <br />
              <span className="serif-accent text-accent-deep">Baru bongkar.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Penjelasan singkat untuk keluhan yang paling sering muncul. Pakai
              sebagai bekal saat bicara dengan mekanik, bukan sebagai izin
              membongkar sistem yang berisiko.
            </p>
            <p className="mono-label mt-5">
              {String(ARTIKEL.length).padStart(2, "0")} catatan
            </p>
          </div>
        </header>

        <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
          {/* Catatan samping */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="mono-label">Urutan baca</p>
              <ol className="mt-4 hidden border-t border-line lg:block">
                {ARTIKEL.map((a, i) => (
                  <li
                    key={a.slug}
                    className="border-b border-line py-2.5 text-sm"
                  >
                    <a
                      href={`#${a.slug}`}
                      className="flex gap-3 text-muted transition-colors hover:text-accent-deep"
                    >
                      <span className="font-mono text-[10px] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{a.judul}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-6 border border-line bg-surface p-4">
                <p className="kicker text-accent-deep">Peringatan</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Rem, kelistrikan utama, dan jalur bahan bakar selalu
                  diserahkan ke bengkel — walau gejalanya terlihat sepele.
                </p>
              </div>
            </div>
          </aside>

          {/* Artikel */}
          <div className="lg:col-span-8">
            <div className="space-y-0 border-t border-ink">
              {ARTIKEL.map((a, i) => (
                <article key={a.slug} id={a.slug} className="scroll-mt-24 border-b border-line py-7">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="display shrink-0 text-3xl text-line-strong sm:text-4xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip">{a.kategori}</span>
                        <span className="mono-label">Catatan {i + 1}</span>
                      </div>
                      <h2 className="mt-3 text-xl font-bold text-ink sm:text-2xl">
                        {a.judul}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {a.ringkas}
                      </p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {a.poin.map((p, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2 border-l border-accent/50 pl-3 text-[13px] leading-relaxed text-muted"
                          >
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/diagnosa"
                        className="link-arrow mt-5 inline-flex"
                      >
                        Tanya kondisi motormu
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mb-12 flex flex-col items-start justify-between gap-5 border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="kicker text-accent-deep">Tidak ada di daftar?</p>
            <p className="mt-2 max-w-md text-lg font-bold text-ink">
              Tulis gejalanya dengan bahasamu sendiri.
            </p>
          </div>
          <Link href="/diagnosa" className="btn btn-accent shrink-0">
            Mulai diagnosa
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}

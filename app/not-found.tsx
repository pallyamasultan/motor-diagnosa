import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="w-full max-w-xl border border-line">
        <div className="border-b border-line bg-surface px-5 py-3">
          <span className="kicker text-accent-deep">Galat / 404</span>
        </div>
        <div className="p-8 sm:p-12">
          <p className="outline-word display text-7xl leading-none sm:text-8xl">404</p>
          <h1 className="display mt-5 text-3xl text-ink sm:text-4xl">
            Halaman tidak
            <span className="serif-accent text-accent-deep"> ditemukan.</span>
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Alamatnya mungkin salah, atau motor yang Anda cari belum masuk
            katalog.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-accent">
              Ke beranda
            </Link>
            <Link href="/motor" className="btn btn-outline">
              Cari motor
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

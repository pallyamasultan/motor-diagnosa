import Link from "next/link";

export function HomeFooter() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-xl font-extrabold tracking-[-0.04em]">
              GARAGE<span className="text-[#FF6B00]">77</span>
            </p>
            <p className="mt-3 text-sm font-semibold">
              Solusi Tanya Masalah Motor Tanpa Boncos
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6B7280]">
              Platform digital diagnosa motor mandiri &amp; konsultasi mekanik
              komunitas terpercaya di Indonesia.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">Layanan</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6B7280]">
              <li>
                <Link href="/diagnosa" className="transition-colors hover:text-[#FF6B00]">
                  Diagnosa Motor
                </Link>
              </li>
              <li>
                <Link href="/motor" className="transition-colors hover:text-[#FF6B00]">
                  Katalog Motor
                </Link>
              </li>
              <li>
                <Link href="/panduan" className="transition-colors hover:text-[#FF6B00]">
                  Panduan Perawatan
                </Link>
              </li>
              <li>
                <Link href="/biaya" className="transition-colors hover:text-[#FF6B00]">
                  Estimasi Biaya
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold">Bantuan Mekanik</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6B7280]">
              Butuh respon cepat dari mekanik langganan atau teman mekanikmu?
              Hubungi bengkel terdekat untuk pemeriksaan langsung.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5E7EB] pt-5 text-[11px] text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Estimasi awal dan diagnosa online bukan pengganti inspeksi mekanik
            fisik langsung.
          </p>
          <p>© 2025 GARAGE77. Dibuat untuk pengendara motor Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}

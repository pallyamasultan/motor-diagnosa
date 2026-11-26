import Link from "next/link";
import { GarageLogo } from "./GarageLogo";

const MENU = [
  { href: "/diagnosa",   label: "Konsultasi Diagnosa" },
  { href: "/motor",      label: "Katalog Motor" },
  { href: "/modifikasi", label: "Inspirasi Modifikasi" },
  { href: "/panduan",    label: "Panduan Perawatan" },
  { href: "/biaya",      label: "Referensi Tarif Servis" },
  { href: "/riwayat",    label: "Riwayat Diagnosa" },
];

const BRANDS = ["Honda", "Yamaha", "Suzuki", "Kawasaki"];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-[1320px] px-0 sm:px-6 lg:px-8">
        <div className="grid border-x border-line lg:grid-cols-12">
          {/* Identitas */}
          <div className="border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <GarageLogo size="md" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Alat bantu diagnosa awal untuk keluhan dan modifikasi tampilan
              motor harian. Bahasa manusia, bukan bahasa bengkel yang bikin
              bingung.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">Tanpa login</span>
              <span className="chip">Gratis</span>
              <span className="chip">Data lokal</span>
            </div>
          </div>

          {/* Menu */}
          <nav aria-label="Navigasi kaki halaman" className="border-b border-line p-6 sm:p-8 lg:col-span-3 lg:border-b-0 lg:border-r">
            <p className="kicker text-accent-deep">Menu</p>
            <ul className="mt-5 space-y-3">
              {MENU.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-accent-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Keamanan */}
          <div className="p-6 sm:p-8 lg:col-span-4">
            <p className="kicker text-accent-deep">Keamanan &amp; batasan</p>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Semua hasil adalah estimasi awal berbasis data, bukan pemeriksaan
              fisik. Untuk masalah <strong className="font-semibold text-ink">rem,
              kelistrikan utama, dan jalur bahan bakar</strong>, selalu bawa motor
              ke bengkel fisik.
            </p>
            <Link href="/tentang" className="link-arrow mt-6">
              Baca cara kerja
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* Baris bawah */}
        <div className="flex flex-col gap-3 border-x border-t border-line px-6 py-5 text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} GARAGE 77. Dibuat di Indonesia.</p>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {BRANDS.map((brand) => (
              <li key={brand} className="font-mono uppercase tracking-wider">
                {brand}
              </li>
            ))}
          </ul>
        </div>

        {/* Angka besar sebagai penutup */}
        <div className="overflow-hidden border-x border-line" aria-hidden="true">
          <p className="outline-accent display select-none px-4 pb-5 text-center text-[clamp(5rem,20vw,17rem)] leading-[0.85] sm:px-8">
            77
          </p>
        </div>
      </div>
    </footer>
  );
}

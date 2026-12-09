"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/diagnosa", label: "Diagnosa" },
  { href: "/motor", label: "Katalog" },
  { href: "/modifikasi", label: "Modifikasi" },
  { href: "/panduan", label: "Panduan" },
  { href: "/biaya", label: "Biaya" },
  { href: "/riwayat", label: "Riwayat" },
  { href: "/tentang", label: "Tentang" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HomeNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center gap-5 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="GARAGE77 Beranda"
        >
          <img
            src="/logo-garage77-dark-v2.png"
            alt="GARAGE77 AI AUTO CARE"
            className="h-9 w-auto object-contain sm:h-10"
            width={1356}
            height={346}
          />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden h-[72px] items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-[72px] items-center whitespace-nowrap text-[13px] transition-colors xl:text-sm ${
                  active
                    ? "font-semibold text-[#1A1A1A]"
                    : "font-medium text-[#6B7280] hover:text-[#1A1A1A]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF6B00]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2.5">
          <Link
            href="/diagnosa"
            className="hidden h-10 items-center justify-center rounded-lg bg-[#FF6B00] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00] sm:inline-flex"
          >
            Mulai Diagnosa
          </Link>
          <Link
            href="/tentang"
            aria-label="Profil"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00] text-white transition-colors hover:bg-[#E85F00]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              aria-hidden="true"
              style={{ width: 18, height: 18 }}
            >
              <circle cx="12" cy="8" r="3.5" />
              <path strokeLinecap="round" d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          </Link>

          <div className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#1A1A1A] transition-colors hover:border-[#FF6B00]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-5 w-5"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-60 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-xl">
                {NAV_LINKS.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm hover:bg-[#F3F4F6] ${
                        active
                          ? "font-semibold text-[#FF6B00]"
                          : "font-medium text-[#1A1A1A]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/diagnosa"
                  className="mt-1 block rounded-lg bg-[#FF6B00] px-3 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Mulai Diagnosa
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

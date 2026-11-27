"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GarageLogo } from "./GarageLogo";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { href: "/",           label: "Beranda",    nomor: "00" },
  { href: "/diagnosa",   label: "Diagnosa",   nomor: "01" },
  { href: "/motor",      label: "Katalog",    nomor: "02" },
  { href: "/modifikasi", label: "Modifikasi", nomor: "03" },
  { href: "/panduan",    label: "Panduan",    nomor: "04" },
  { href: "/biaya",      label: "Biaya",      nomor: "05" },
  { href: "/riwayat",    label: "Riwayat",    nomor: "06" },
  { href: "/tentang",    label: "Tentang",    nomor: "07" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="h-[3px] w-full bg-accent" />
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Identitas */}
          <div className="flex min-w-0 items-center gap-5">
            <GarageLogo size="md" />
            <span className="mono-label hidden border-l border-line pl-5 xl:inline-block">
              Workshop · Indonesia
            </span>
          </div>

          {/* Navigasi desktop */}
          <nav aria-label="Navigasi utama" className="hidden h-16 items-stretch xl:flex">
            {LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex h-16 items-center gap-1.5 px-3 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`font-mono text-[8px] tracking-normal ${
                      active ? "text-accent-deep" : "text-faint"
                    }`}
                  >
                    {link.nomor}
                  </span>
                  <span>{link.label}</span>
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[2px] transition-colors ${
                      active ? "bg-accent" : "bg-transparent group-hover:bg-line-strong"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Aksi kanan */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              href="/diagnosa"
              className="btn btn-accent btn-sm hidden md:inline-flex"
            >
              Mulai
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="h-3 w-3" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              aria-controls="menu-utama"
              className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] border border-line text-ink transition-colors hover:border-accent xl:hidden"
            >
              <span className="block h-[1.5px] w-4 bg-current" />
              <span className="block h-[1.5px] w-4 bg-current" />
              <span className="block h-[1.5px] w-4 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu layar penuh — mobile & tablet */}
      <div
        id="menu-utama"
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className={`fixed inset-0 z-[60] flex flex-col bg-paper transition-[opacity,visibility] duration-200 xl:hidden ${
          menuOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4 sm:px-6">
          <GarageLogo size="md" withLink={false} />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Tutup menu"
            className="flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4" aria-hidden="true">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Navigasi seluler" className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="group flex items-center gap-4 border-b border-line py-4"
              >
                <span className={`font-mono text-[10px] ${active ? "text-accent-deep" : "text-faint"}`}>
                  {link.nomor}
                </span>
                <span
                  className={`display flex-1 text-3xl sm:text-4xl ${
                    active ? "text-accent-deep" : "text-ink group-hover:text-accent-deep"
                  }`}
                >
                  {link.label}
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent-deep" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-line px-4 py-5 sm:px-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="mono-label">Tema tampilan</span>
            <ThemeToggle withLabel />
          </div>
          <Link href="/diagnosa" className="btn btn-accent w-full">
            Mulai diagnosa
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3.5 w-3.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </Link>
          <p className="mt-4 text-center text-[10px] text-faint">
            Gratis · Tanpa login · Estimasi awal, bukan vonis bengkel.
          </p>
        </div>
      </div>
    </>
  );
}

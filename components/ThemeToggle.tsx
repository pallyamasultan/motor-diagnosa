"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-3.5 w-3.5" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-3.5 w-3.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 14.6A8.6 8.6 0 019.4 3.5 8.7 8.7 0 1020.5 14.6z" />
    </svg>
  );
}

/**
 * Sakelar tema terang/gelap.
 * Pilihan disimpan di localStorage dan dipasang sebelum hidrasi oleh skrip
 * kecil di app/layout.tsx agar tidak ada kedipan warna.
 */
export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current = document.documentElement.dataset.theme;
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  const apply = (next: Theme) => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("g77-theme", next);
    } catch {
      /* penyimpanan bisa diblokir — abaikan */
    }
    setTheme(next);
  };

  return (
    <div className="flex items-center gap-2">
      {withLabel && (
        <span className="mono-label hidden sm:inline">
          {mounted && theme === "light" ? "Terang" : "Gelap"}
        </span>
      )}
      <div
        role="group"
        aria-label="Pilih tema tampilan"
        className="flex items-stretch border border-line bg-paper"
      >
        <button
          type="button"
          onClick={() => apply("light")}
          aria-label="Aktifkan tema terang"
          aria-pressed={mounted && theme === "light"}
          title="Tema terang"
          className={`flex h-8 w-8 items-center justify-center transition-colors ${
            mounted && theme === "light"
              ? "bg-ink text-paper"
              : "text-muted hover:text-ink"
          }`}
        >
          <SunIcon />
        </button>
        <button
          type="button"
          onClick={() => apply("dark")}
          aria-label="Aktifkan tema gelap"
          aria-pressed={mounted && theme === "dark"}
          title="Tema gelap"
          className={`flex h-8 w-8 items-center justify-center border-l border-line transition-colors ${
            mounted && theme === "dark"
              ? "bg-ink text-paper"
              : "text-muted hover:text-ink"
          }`}
        >
          <MoonIcon />
        </button>
      </div>
    </div>
  );
}

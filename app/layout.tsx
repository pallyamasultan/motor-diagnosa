import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GARAGE 77 — Asisten Diagnosa Motor",
    template: "%s — GARAGE 77",
  },
  description:
    "Diagnosa awal keluhan motor, estimasi biaya sparepart dari sumber nyata, dan panduan modifikasi tampilan untuk Yamaha, Honda, Suzuki, dan Kawasaki.",
  icons: {
    icon: "/logo-garage77-cropped.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060606" },
  ],
};

/** Dipasang sebelum hidrasi agar tema tidak berkedip. */
const themeScript = `
(function () {
  try {
    var param = new URLSearchParams(location.search).get("theme");
    if (param === "light" || param === "dark") {
      localStorage.setItem("g77-theme", param);
      document.documentElement.dataset.theme = param;
      return;
    }
    var saved = localStorage.getItem("g77-theme");
    // Default: ikuti prefers-color-scheme sistem (HP/laptop)
    var theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
      </body>
    </html>
  );
}

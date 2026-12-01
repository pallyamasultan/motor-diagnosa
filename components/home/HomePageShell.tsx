import { HomeFooter } from "./HomeFooter";
import { HomeNav } from "./HomeNav";

/**
 * Kerangka halaman dengan tampilan yang sama seperti beranda baru:
 * tema terang paksa, font Inter, navigasi 8 menu, dan footer 3 kolom.
 */
export function HomePageShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-theme="light"
      className="flex min-h-screen flex-col bg-white text-[#1A1A1A]"
      style={{ fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif' }}
    >
      <HomeNav />
      <main className="flex-1">{children}</main>
      <HomeFooter />
    </div>
  );
}

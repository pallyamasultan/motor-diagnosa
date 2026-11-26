import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";

/**
 * Kerangka halaman — tema "workshop paper": putih bersih / hitam pekat.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

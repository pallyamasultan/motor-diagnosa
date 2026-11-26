import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Referensi Biaya Servis",
  description:
    "Perkiraan biaya jasa bengkel motor di Indonesia: ganti busi, servis CVT, ganti kampas rem, tune up, dan lainnya.",
};

type Baris = {
  jenis: string;
  min: string;
  maks: string;
  catatan: string;
};

const BIAYA_JASA: Baris[] = [
  { jenis: "Ganti busi", min: "15.000", maks: "35.000", catatan: "Bengkel umum, belum termasuk part" },
  { jenis: "Ganti aki", min: "20.000", maks: "50.000", catatan: "Bengkel umum, belum termasuk part" },
  { jenis: "Servis CVT (buka, bersihkan, ganti roller / v-belt)", min: "50.000", maks: "120.000", catatan: "Hanya motor matic, belum termasuk part" },
  { jenis: "Ganti kampas rem depan", min: "20.000", maks: "40.000", catatan: "Per sisi, belum termasuk part" },
  { jenis: "Ganti kampas rem belakang", min: "20.000", maks: "40.000", catatan: "Per sisi, belum termasuk part" },
  { jenis: "Bersihkan injektor & throttle body", min: "80.000", maks: "150.000", catatan: "Termasuk cairan cleaner khusus" },
  { jenis: "Ganti oli mesin", min: "15.000", maks: "30.000", catatan: "Belum termasuk oli" },
  { jenis: "Tune up ringan (busi, filter udara, setel klep)", min: "50.000", maks: "100.000", catatan: "Belum termasuk part pengganti" },
  { jenis: "Ganti ban luar (per ban)", min: "20.000", maks: "50.000", catatan: "Menggunakan mesin / manual ban" },
  { jenis: "Ganti ban dalam (per ban)", min: "15.000", maks: "30.000", catatan: "Per ban, belum termasuk ban dalam" },
];

export default function BiayaPage() {
  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Kepala */}
        <header className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">Referensi / Ongkos jasa</span>
            </div>
            <h1 className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl">
              Biar tahu
              <br />
              <span className="serif-accent text-accent-deep">harga wajarnya.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Patokan ongkos jasa mekanik di bengkel umum Indonesia. Harga part
              tidak termasuk — untuk itu, gunakan diagnosa yang mencari sumber
              harga aktual.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip">Bengkel umum</span>
              <span className="chip">Belum termasuk part</span>
              <span className="chip">Estimasi</span>
            </div>
          </div>
        </header>

        {/* Tabel */}
        <div className="overflow-x-auto border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">
              Estimasi ongkos jasa servis motor di bengkel umum Indonesia
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface">
                <th scope="col" className="px-5 py-4 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                  Jenis pengerjaan
                </th>
                <th scope="col" className="px-5 py-4 text-right font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                  Jasa min
                </th>
                <th scope="col" className="px-5 py-4 text-right font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                  Jasa maks
                </th>
                <th scope="col" className="px-5 py-4 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-muted">
                  Catatan
                </th>
              </tr>
            </thead>
            <tbody>
              {BIAYA_JASA.map((b, idx) => (
                <tr
                  key={b.jenis}
                  className="group border-b border-line transition-colors last:border-b-0 hover:bg-surface"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-faint">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-semibold text-ink">{b.jenis}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-xs text-muted">
                    Rp {b.min}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-xs font-bold text-accent-deep">
                    Rp {b.maks}
                  </td>
                  <td className="px-5 py-4 text-xs text-faint">{b.catatan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Catatan */}
        <div className="mt-8 grid gap-0 border border-line bg-surface md:grid-cols-12">
          <div className="border-b border-line p-6 md:col-span-3 md:border-b-0 md:border-r">
            <span className="kicker text-accent-deep">Catatan</span>
            <p className="display mt-2 text-3xl text-ink">±20–40%</p>
            <p className="mono-label mt-1">Selisih bengkel resmi</p>
          </div>
          <div className="p-6 text-sm leading-relaxed text-muted md:col-span-9">
            Tarif bengkel resmi (AHASS, Yamaha Flagship, dan sejenisnya) atau
            bengkel spesialis racing bisa lebih tinggi tergantung kota dan
            fasilitas. Angka di atas adalah patokan, bukan ketetapan. Selalu
            minta rincian sebelum pekerjaan dimulai.
          </div>
        </div>

        {/* CTA */}
        <div className="my-12 flex flex-col items-start justify-between gap-5 border border-line p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="kicker text-accent-deep">Butuh angka untuk kasusmu?</p>
            <p className="mt-2 max-w-lg text-lg font-bold text-ink">
              Diagnosa mencari harga sparepart dari sumber yang bisa dibuka.
            </p>
          </div>
          <Link href="/diagnosa" className="btn btn-accent shrink-0">
            Konsultasi biaya
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}

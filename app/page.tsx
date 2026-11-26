import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { BrandLogo } from "@/components/BrandLogo";
import { StatCounter } from "@/components/StatCounter";
import { HeroSection } from "@/components/HeroSection";
import { DiagnosisStarter } from "@/components/DiagnosisStarter";
import { MOTOR_DATA } from "@/knowledge/motor-data";

const TOTAL_MODEL = Object.values(MOTOR_DATA).reduce(
  (n, b) => n + b.models.length,
  0
);

const STATS = [
  { value: TOTAL_MODEL, suffix: "",  label: "Tipe motor terdaftar" },
  { value: 4,           suffix: "",  label: "Merek populer" },
  { value: 8,           suffix: "",  label: "Kategori motor" },
  { value: 100,         suffix: "%", label: "Gratis tanpa login" },
];

const TICKER = [
  "CVT gredek",
  "Rem berdecit",
  "Susah hidup pagi",
  "Tarikan ngempos",
  "Stang goyang",
  "Lampu mati",
  "Modifikasi tampilan",
  "Servis berkala",
];

const TESTIMONI = [
  {
    nama: "Rizky",
    kota: "Jakarta",
    teks: "Awalnya cuma mau tahu kenapa CVT gredek. Ternyata langsung dapat urutan penyebab plus estimasi harga part-nya. Tinggal tunjukkan ke mekanik.",
  },
  {
    nama: "Sari",
    kota: "Bandung",
    teks: "Saya awam soal motor. Fitur kirim hasil ke WhatsApp bengkel sangat membantu, tidak perlu jelasin ulang dari nol.",
  },
  {
    nama: "Budi",
    kota: "Surabaya",
    teks: "Bagian rekomendasi tiga tingkat bikin saya paham pilihan sparepart tanpa harus bingung sendiri.",
  },
];

const LANGKAH = [
  {
    nomor: "01",
    judul: "Sebut motormu",
    teks: "Pilih merek dan tipe motor. Kalau belum yakin, cukup tulis modelnya — kami carikan.",
  },
  {
    nomor: "02",
    judul: "Ceritakan gejalanya",
    teks: "Suara aneh, getaran, bau, atau rasa tidak nyaman saat dikendarai. Pakai bahasa sendiri.",
  },
  {
    nomor: "03",
    judul: "Baca kartu hasil",
    teks: "Dugaan penyebab, estimasi biaya, dan arahan: kerjakan sendiri atau serahkan ke bengkel.",
  },
];

const FITUR = [
  {
    judul: "Dugaan yang diurutkan",
    teks: "Penyebab disusun dari yang paling sering terjadi, bukan daftar panjang tanpa prioritas.",
  },
  {
    judul: "Tiga tingkat sparepart",
    teks: "Standar/OEM, aftermarket terpercaya, dan racing — ditampilkan dari harga tertinggi ke terendah.",
  },
  {
    judul: "Harga dengan sumber",
    teks: "Jika harga tidak ditemukan, kami katakan apa adanya. Tidak ada angka karangan.",
  },
  {
    judul: "Bisa dibawa ke bengkel",
    teks: "Hasil dirangkum rapi dan bisa dikirim ke mekanik lewat WhatsApp agar tidak perlu mengulang cerita.",
  },
];

const KELUHAN = [
  { label: "CVT gredek saat tarikan awal", query: "CVT gredek saat tarikan awal" },
  { label: "Mesin susah hidup pagi hari", query: "Mesin susah hidup saat pagi hari" },
  { label: "Rem bunyi berdecit tajam", query: "Rem bunyi berdecit saat diinjak atau ditekan" },
  { label: "Tarikan gas berat & ngempos", query: "Tarikan gas terasa berat dan ngempos di putaran tengah" },
  { label: "Stang goyang saat jalan", query: "Stang kemudi goyang atau oblak saat jalan" },
  { label: "Ganti shockbreaker tabung", query: "Rekomendasi ganti shockbreaker tabung yang empuk untuk harian" },
];

export default function Beranda() {
  return (
    <SiteShell>
      <HeroSection />
      <DiagnosisStarter />

      {/* ─── Ticker keluhan ─────────────────────────────────────────── */}
      <div className="overflow-hidden border-b border-line bg-accent text-[#0A0A0A]">
        <p className="sr-only">
          Keluhan yang sering dibahas: {TICKER.join(", ")}.
        </p>
        <div className="marquee py-2.5" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center">
                {TICKER.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center gap-5 px-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                  >
                    {item}
                    <span className="text-[13px] leading-none">✳</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Statistik ──────────────────────────────────────────────── */}
      <section aria-label="Ringkasan data" className="border-b border-line">
        <div className="mx-auto w-full max-w-[1320px] px-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 border-x border-line md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`flex items-baseline gap-3 px-5 py-6 sm:px-7 ${
                  i % 2 === 1 ? "border-l border-line" : ""
                } ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${
                  i === 2 ? "md:border-l" : ""
                }`}
              >
                <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Keluhan populer ────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">02 / Mulai dari sini</span>
            </div>
            <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
              Keluhan yang
              <br />
              <span className="serif-accent text-accent-deep">paling sering</span>
              <br />
              mampir.
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Tidak menemukan gejala yang sama? Tulis saja versimu sendiri di
              halaman diagnosa.
            </p>
            <Link href="/diagnosa" className="link-arrow mt-7">
              Tulis keluhan sendiri
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t border-line">
              {KELUHAN.map((item, i) => (
                <li key={item.label}>
                  <Link
                    href={`/diagnosa?q=${encodeURIComponent(item.query)}`}
                    className="group flex items-center gap-4 border-b border-line py-5 transition-colors hover:bg-surface sm:gap-6 sm:py-6"
                  >
                    <span className="font-mono text-[10px] text-faint">
                      0{i + 1}
                    </span>
                    <span className="flex-1 text-base font-semibold text-ink transition-colors group-hover:text-accent-deep sm:text-lg">
                      {item.label}
                    </span>
                    <span className="hidden text-[11px] text-faint sm:inline">
                      diagnosa
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-faint transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-[#0A0A0A]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M18 6H9M18 6v9" />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Cara kerja ─────────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="accent-bar" />
                <span className="kicker text-accent-deep">03 / Alur</span>
              </div>
              <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
                Tiga langkah.
                <br />
                <span className="serif-accent text-accent-deep">Tidak lebih.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Tanpa registrasi, tanpa formulir panjang. Kamu bisa berhenti di
              langkah mana pun dan kembali lagi nanti.
            </p>
          </div>

          <div className="mt-12 grid border-t border-line md:grid-cols-3">
            {LANGKAH.map((s, i) => (
              <div
                key={s.nomor}
                className={`relative border-b border-line py-8 md:border-b-0 md:pr-8 ${
                  i < LANGKAH.length - 1 ? "md:border-r" : ""
                } ${i > 0 ? "md:pl-8" : ""}`}
              >
                <span className="display block text-5xl text-line-strong">
                  {s.nomor}
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{s.judul}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {s.teks}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pilih merek ────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="accent-bar" />
            <span className="kicker text-accent-deep">04 / Katalog</span>
          </div>
          <Link href="/motor" className="link-arrow">
            Lihat semua {TOTAL_MODEL} tipe
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <h2 className="display mt-5 max-w-2xl text-4xl text-ink sm:text-5xl">
          Mulai dari motormu,
          <span className="serif-accent text-accent-deep"> bukan dari merek favorit kami.</span>
        </h2>

        <div className="mt-10 grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {Object.values(MOTOR_DATA).map((brand) => (
            <Link
              key={brand.id}
              href={`/motor#brand-${brand.id}`}
              className="group relative flex min-h-[180px] flex-col justify-between border-b border-r border-line p-5 transition-colors hover:bg-surface sm:p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center bg-white p-1.5 ring-1 ring-line">
                  <BrandLogo brand={brand} size="md" />
                </div>
                <span className="font-mono text-[10px] text-faint">
                  {String(brand.models.length).padStart(2, "0")}
                </span>
              </div>
              <div>
                <p className="display text-xl text-ink transition-colors group-hover:text-accent-deep sm:text-2xl">
                  {brand.name}
                </p>
                <p className="mono-label mt-1.5">model tersedia</p>
              </div>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </section>

      {/* ─── Fitur ──────────────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="accent-bar" />
                <span className="kicker text-accent-deep">05 / Standar kami</span>
              </div>
              <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
                Ramah untuk
                <br />
                yang <span className="serif-accent text-accent-deep">belum paham</span>
                <br />
                motor.
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                Setiap hasil menyebutkan batasannya. Kami tidak berpura-pura
                bisa menggantikan mata dan tangan mekanik.
              </p>
              <Link href="/tentang" className="link-arrow mt-7">
                Cara kami bekerja
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-line">
                {FITUR.map((f, i) => (
                  <li
                    key={f.judul}
                    className="grid gap-2 border-b border-line py-6 sm:grid-cols-[48px_1fr_1.4fr] sm:items-baseline sm:gap-5"
                  >
                    <span className="font-mono text-[10px] text-faint">
                      0{i + 1}
                    </span>
                    <h3 className="text-base font-bold text-ink">{f.judul}</h3>
                    <p className="text-sm leading-relaxed text-muted">{f.teks}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimoni ──────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="accent-bar" />
              <span className="kicker text-accent-deep">06 / Catatan pengguna</span>
            </div>
            <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
              Setelah
              <span className="serif-accent text-accent-deep"> coba sendiri.</span>
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-faint">
            Ilustrasi pengalaman pengguna GARAGE 77 dari beberapa kota.
          </p>
        </div>

        <div className="mt-10 grid border-t border-line md:grid-cols-3">
          {TESTIMONI.map((t, i) => (
            <figure
              key={t.nama}
              className={`border-b border-line py-8 md:border-b-0 ${
                i < TESTIMONI.length - 1 ? "md:border-r md:pr-8" : ""
              } ${i > 0 ? "md:pl-8" : ""}`}
            >
              <span className="serif-accent block text-5xl leading-none text-accent-deep">
                &ldquo;
              </span>
              <blockquote className="mt-3 text-sm leading-relaxed text-muted">
                {t.teks}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <span className="flex h-8 w-8 items-center justify-center bg-ink font-mono text-xs text-paper">
                  {t.nama[0]}
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{t.nama}</span>
                  <span className="mono-label">{t.kota}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────────────── */}
      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-[1320px] px-0 sm:px-6 lg:px-8">
          <div className="grid border-x border-line lg:grid-cols-12">
            <div className="relative bg-ink p-8 text-paper sm:p-12 lg:col-span-8 lg:p-14">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
                07 / Mulai sekarang
              </p>
              <h2 className="display mt-5 max-w-2xl text-[clamp(2.2rem,5vw,4rem)]">
                Motor tidak perlu
                <br />
                <span className="serif-accent" style={{ color: "var(--c-accent)" }}>
                  makin parah
                </span>{" "}
                dulu.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/70">
                Tulis keluhanmu sekarang. Butuh tiga menit, tidak perlu akun,
                dan hasilnya bisa langsung kamu bawa ke bengkel.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/diagnosa" className="btn btn-accent">
                  Mulai diagnosa
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="h-4 w-4" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </Link>
                <Link
                  href="/motor"
                  className="btn border border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink"
                >
                  Pilih motor dulu
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-line bg-surface p-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:p-10">
              <div className="space-y-5">
                {[
                  ["Tanpa login", "Tidak ada email, kata sandi, atau verifikasi."],
                  ["Riwayat lokal", "Tersimpan di peramban, bukan di akun."],
                  ["Batas jelas", "Rem, kelistrikan, bahan bakar → bengkel."],
                ].map(([judul, teks], i) => (
                  <div key={judul} className="flex gap-3">
                    <span className="font-mono text-[10px] text-accent-deep">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{judul}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{teks}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-t border-line pt-4 text-[10px] leading-relaxed text-faint">
                Hasil diagnosa adalah estimasi awal, bukan pengganti
                pemeriksaan fisik mekanik.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

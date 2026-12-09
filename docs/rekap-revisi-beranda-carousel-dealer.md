# Rekap Revisi Beranda — Carousel Dealer

Tanggal: 4 Desember 2026
Lingkup: tampilan beranda saja. Logika diagnosa, Safety Engine, rate limit, pencarian harga, Supabase, pencarian katalog, dan konfigurasi API tidak diubah.

## 1. File yang dibuat

- `components/home/DealerHero.tsx`
  - Hero carousel dealer versi terang: kicker, judul GARAGE77, 5 tile (Kawasaki, 77/Universal, Honda aktif, Yamaha, Suzuki), panah kiri/kanan, dan kotak info merek aktif.
  - Logo memakai `BrandLogo` yang membaca aset asli `public/brands/*.png` (fallback SVG yang sudah ada). Tidak ada logo/gambar baru yang dibuat.
  - Klik tile mengubah info merek; panah menggeser carousel. Tombol merek mengarah ke `/motor?brand=<id>`, tombol diagnosa ke `/diagnosa`.
- `components/home/QuickTriage.tsx`
  - Section "Langsung mulai.": badge Gratis/Tanpa login/3 langkah, pemilih merek (Honda aktif), input keluhan, tombol Diagnosa, dan chip keluhan.
  - Submit mengarah ke `/diagnosa?brand=<id>&q=<keluhan>`; chip hanya mengisi input.
- `components/home/BerandaSections.tsx`
  - `HomeTicker`: ticker oranye non-interaktif berisi daftar keluhan.
  - `ComplaintSection`: daftar 01–06 "Keluhan yang paling sering mampir." dengan tautan `/diagnosa?q=<keluhan>`.
  - `StepsSection`: tiga kartu "Cara Kerja".
  - `CatalogCta`: ajakan katalog dengan tombol hitam ke `/motor` dan total tipe dari `MOTOR_DATA`.

## 2. File yang diubah

- `app/page.tsx`
  - Beranda disusun ulang menjadi enam section sesuai desain acuan.
  - Memakai `HomePageShell` sehingga `HomeNav` (8 menu) dan `HomeFooter` versi baru tetap dipakai.
  - Hero search besar, bar statistik 4 kolom, section "Cara Kerja Diagnosa GARAGE77", dan section "Motor yang Sering Didiagnosa" dihapus dari beranda.

## 3. Yang sengaja tidak diubah

- `components/home/HomeNav.tsx` dan `components/home/HomeFooter.tsx`.
- `components/DiagnosaApp.tsx`, Safety Engine, rate limit, pencarian harga, cache Supabase.
- `components/MotorCatalog.tsx`, `lib/affiliate-links.ts`, `knowledge/*`.
- `.env.local` dan seluruh kunci API/rahasia.

## 4. Ringkasan tampilan

1. Hero carousel dealer: kicker "BENGKEL TERPERCAYA DIGITAL", judul "GARAGE77", 5 tile logo asli, info merek aktif, tombol "LIHAT MOTOR ..." dan "MULAI DIAGNOSA".
2. Ticker oranye: CVT GREDEK • REM BERDECIT • SUSAH HIDUP PAGI • TARIKAN NGEMPOS • STANG GOYANG • LAMPU MATI • MODIFIKASI TAMPILAN • SERVIS BERKALA.
3. "Langsung mulai." dengan form triage cepat.
4. "Keluhan yang paling sering mampir." dengan daftar 01–06.
5. "Tiga langkah. Tidak lebih." dengan 3 kartu.
6. Katalog CTA "Mulai dari motormu, bukan dari merek favorit kami".

Palet yang dipakai: putih `#FFFFFF`, abu section `#F3F4F6`, oranye `#FF6B00`, teks `#1A1A1A`, abu `#6B7280`, kartu putih dengan border `#E5E7EB` dan radius 12px.

## 5. Hasil verifikasi

### TypeScript

```text
npx tsc --noEmit
EXIT 0
```

### Build produksi

```text
npm run build
✓ Compiled successfully
✓ Generating static pages (157/157)
BUILD_EXIT=0
```

### Uji browser (Chrome headless, localhost:3000)

Hasil: **16/16 pemeriksaan lulus**.

- Judul hero "GARAGE77" tampil.
- Carousel berisi 5 tile dengan urutan Kawasaki, 77, Honda, Yamaha, Suzuki.
- Logo asli termuat untuk Kawasaki, Honda, Yamaha, dan Suzuki (`/brands/*.png`).
- Info awal menampilkan Honda: "Matic irit sampai sport harian. Dari BeAT sampai CBR. 36 TIPE MOTOR."
- Klik tile Yamaha menampilkan info Yamaha dan menandai tile Yamaha aktif.
- Tautan Honda adalah `/motor?brand=honda`; tautan Yamaha adalah `/motor?brand=yamaha`.
- Panah kanan dan kiri menggeser carousel serta mengganti info merek.
- Ticker berisi teks lengkap dan tidak memiliki tautan/tombol.
- Klik chip "Rem bunyi berdecit" mengisi input keluhan.
- Submit form menghasilkan navigasi `/diagnosa?brand=honda&q=Tes+keluhan+cvt+dari+beranda`.
- Klik baris keluhan 01 menghasilkan navigasi `/diagnosa?q=CVT%20gredek%20saat%20tarikan%20awal`.
- Tidak ada overflow horizontal pada viewport 1440px maupun 390px.

Catatan: halaman `/diagnosa` yang sudah ada langsung membaca lalu membersihkan parameter URL (`q`, `brand`) saat mount. Karena itu pengujian memverifikasi muatan navigasi di level router, bukan URL akhir setelah halaman diagnosa terbuka. Logika tersebut tidak diubah.

## 6. Catatan angka tipe motor

- Angka pada tile carousel mengikuti desain acuan: Kawasaki 22, Honda 36, Yamaha 34, Suzuki 18.
- Total pada CTA katalog dihitung dari data aktual `MOTOR_DATA`, yaitu 140 tipe.
- Jika angka tile ingin selalu mengikuti jumlah model aktual, cukup ubah pemetaan `DEALER_COUNT` di `components/home/DealerHero.tsx`.

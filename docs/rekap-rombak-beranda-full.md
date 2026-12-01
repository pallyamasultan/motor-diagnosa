# Rekap: Rombak Tampilan Beranda GARAGE77

Tanggal: 1 Desember 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `app/page.tsx` | Dirombak | Seluruh tampilan beranda diganti mengikuti desain acuan: 7 section berurutan, memakai navbar bersama 8 menu. |
| `components/home/HomeHeroSearch.tsx` | Baru | Kotak pencarian keluhan di hero yang mengarah ke `/diagnosa?q=...`. |
| `components/home/HomeNav.tsx` | Dipakai | Navbar 8 menu yang sama dengan halaman Modifikasi, Panduan, Biaya, dan Tentang. |
| `app/globals.css` | Diubah | Menambahkan font Inter pada impor Google Fonts. |
| `docs/rekap-rombak-beranda-full.md` | Baru | Rekap pekerjaan ini. |

Tidak ada perubahan pada Safety Engine, rate limit, pencarian harga, Supabase,
pencarian katalog, carousel dealer, `lib/affiliate-links.ts`, tombol Beli
affiliate, alur diagnosa, teks hasil diagnosa AI, `.env.local`, atau kunci API.

## Ringkasan Perubahan

### Palet dan tipografi

- Latar putih `#FFFFFF`, section abu muda `#F3F4F6`.
- Oranye utama `#FF6B00` untuk tombol dan aksen.
- Teks utama `#1A1A1A`, teks sekunder `#6B7280`.
- Font Inter dimuat dari Google Fonts dan dipakai khusus beranda.
- Beranda dibungkus `data-theme="light"` agar komponen berbasis token
  (mis. gambar motor) tetap tampil terang, tanpa mengubah tema halaman lain.

### Urutan section

1. **Navigasi atas** — logo GARAGE77, 8 menu: Beranda (aktif dengan garis
   oranye), Diagnosa, Katalog, Modifikasi, Panduan, Biaya, Riwayat, Tentang;
   tombol oranye "Mulai Diagnosa" dan ikon profil bulat oranye. Di layar kecil
   tersedia menu lipat. Navbar memakai komponen bersama
   `components/home/HomeNav.tsx` agar sama dengan empat halaman baru.
2. **Hero** — badge, judul, paragraf, search bar dengan placeholder sesuai
   desain, tiga badge kepercayaan, serta foto motor di panel kanan dengan kartu
   overlay "Mekanik Berpengalaman Siap Membantu".
3. **Bar statistik** — 4 kolom di latar abu muda: 14.200+, Rp 150rb-an,
   85+ Tipe, 3 Menit.
4. **Tiga Langkah Ringkas** — 3 kartu putih dengan nomor bulat oranye/hitam,
   penjelasan, dan chip di bagian bawah.
5. **Motor yang Sering Didiagnosa** — 4 kartu model (Vario 160/150,
   BeAT eSP/Deluxe, NMAX 155 Connected, PCX 160 e:HEV/CBS) lengkap dengan
   badge cc, daftar keluhan umum, dan tombol "Lihat Masalah Umum".
6. **Banner bantuan** — ikon oranye, judul, penjelasan, tombol
   "Coba Diagnosa Sekarang" dan "Cek Harga Part".
7. **Footer** — 3 kolom (identitas, bengkel rekanan & operasional, bantuan
   mekanik) plus bar bawah berisi disclaimer dan copyright.

### Alur tombol

- Nav "Mulai Diagnosa", tombol hero, dan banner → `/diagnosa`.
- Search hero → `/diagnosa?q=<keluhan>` (memakai alur `pendingQuery` yang sudah
  ada, tanpa mengubah logika diagnosa).
- "Lihat Semua Model Motor" → `/motor`.
- "Lihat Masalah Umum" → halaman detail model masing-masing, mis.
  `/motor/honda/vario-160`.
- "Cek Harga Part" → `/biaya`.
- Menu Beranda, Diagnosa, Katalog, Modifikasi, Panduan, Biaya, Riwayat, dan
  Tentang → halaman masing-masing.

### Aset gambar

- Foto hero memakai aset yang sudah ada di proyek:
  `public/hero-bikes/cbr250rr-racing.jpg`.
- Kartu motor memakai `hasMotorPhoto()` dan `typeSilhouettePath()`: karena
  belum ada foto per model di `public/motor/<brand>/`, kartu menampilkan
  siluet tipe yang sudah tersedia. Tidak ada gambar baru yang dibuat.
- Komponen `HeroSection` (carousel dealer) tidak diubah. Sesuai desain acuan,
  carousel tersebut tidak ditampilkan pada beranda baru.

## Hasil Build & Test

1. **Type check**

   ```
   npx tsc --noEmit
   EXIT=0
   ```

2. **Production build**

   ```
   npm run build
   ```

   - Next.js 16.4.6 (Turbopack)
   - Kompilasi berhasil, TypeScript selesai tanpa error.
   - 157 halaman statis berhasil dibuat (termasuk 140 halaman model dan 6
     halaman detail panduan).

3. **Verifikasi browser (Chrome headless + CDP)**

   - Urutan 7 section terdeteksi benar: header → hero → statistik → tiga
     langkah → motor populer → banner → footer.
   - Warna terverifikasi: latar statistik `rgb(243, 244, 246)`, tombol utama
     `rgb(255, 107, 0)`, teks utama `rgb(26, 26, 26)`.
   - Font terpasang: `Inter, ui-sans-serif, system-ui, sans-serif`.
   - Navigasi: 8 menu tampil, Beranda aktif (`aria-current="page"`), dan
     tombol Modifikasi, Panduan, Biaya, serta Tentang berhasil membuka halaman
     masing-masing tanpa 404.
   - Hero: judul, placeholder, dan 3 badge sesuai; 3 kartu langkah tampil.
   - 4 kartu motor tampil dengan badge, keluhan, dan tautan yang benar.
   - Banner: kedua tombol mengarah ke `/diagnosa` dan `/biaya`.
   - Footer: 3 kolom dan teks bar bawah sesuai.
   - Search hero menghasilkan request
     `/diagnosa?q=Vario%20150%20gredek%20tarikan%20awal`, lalu halaman
     diagnosa menampilkan pemilihan motor (alur lama tetap dipakai).
   - Klik nav "Mulai Diagnosa" → `/diagnosa`.
   - Klik "Lihat Masalah Umum" kartu pertama → `/motor/honda/vario-160`.
   - Tampilan desktop (1440 px) dan mobile (390 px) diperiksa lewat screenshot.

## Catatan

- Foto mekanik khusus belum tersedia di folder `public/`. Karena tugas melarang
  membuat gambar baru, panel hero memakai foto motor yang sudah ada. Jika nanti
  ada foto mekanik asli, cukup ganti `src` gambar hero di `app/page.tsx`.
- Siluet kartu motor berasal dari `public/motor/types/*.svg`. Untuk memakai foto
  asli per model, letakkan file di `public/motor/<brand>/<model>.png` lalu
  jalankan `npm run dev` atau `npm run build` agar manifest diperbarui.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

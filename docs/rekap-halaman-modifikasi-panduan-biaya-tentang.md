# Rekap: Halaman Modifikasi, Panduan, Biaya, dan Tentang

Tanggal: 1 Desember 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `app/modifikasi/page.tsx` | Ditulis ulang | Halaman pemilihan 5 kategori modifikasi. |
| `app/panduan/page.tsx` | Ditulis ulang | Daftar 6 panduan perawatan. |
| `app/panduan/[slug]/page.tsx` | Baru | Halaman detail tiap panduan (6 halaman statis). |
| `app/biaya/page.tsx` | Ditulis ulang | Tabel kisaran harga sparepart dan jasa bengkel. |
| `app/tentang/page.tsx` | Ditulis ulang | Profil singkat, cara kerja, bengkel rekanan, CTA. |
| `components/home/HomePageShell.tsx` | Baru | Kerangka tema terang + font Inter untuk 4 halaman. |
| `components/home/HomeNav.tsx` | Baru | Navbar gaya beranda dengan 8 menu dan penanda halaman aktif. |
| `components/home/HomeFooter.tsx` | Baru | Footer 3 kolom + bar bawah, sama seperti beranda. |
| `knowledge/panduan-perawatan.ts` | Baru | Data 6 panduan perawatan untuk daftar dan halaman detail. |
| `docs/rekap-halaman-modifikasi-panduan-biaya-tentang.md` | Baru | Rekap pekerjaan ini. |

Beranda (`app/page.tsx`) **tidak diubah** pada tugas ini. Perubahan beranda
yang ada di working tree berasal dari tugas sebelumnya.

## Ringkasan Perubahan

### Tampilan bersama

- Latar putih `#FFFFFF`, section abu muda `#F3F4F6`, oranye `#FF6B00`,
  teks utama `#1A1A1A`, teks sekunder `#6B7280`, font Inter.
- Kartu putih dengan border tipis `#E5E7EB`, sudut membulat 12px, dan bayangan
  sangat halus.
- Tombol utama oranye solid; tombol sekunder putih dengan border abu.
- Navbar dan footer memakai gaya beranda baru. Navbar berisi 8 menu:
  Beranda, Diagnosa, Katalog, Modifikasi, Panduan, Biaya, Riwayat, Tentang.
- Menu aktif ditandai garis oranye di bawah label (desktop) dan warna oranye
  (menu lipat di layar kecil).
- Halaman dibungkus `data-theme="light"` agar komponen berbasis token tetap
  tampil terang tanpa mengubah tema halaman lain.

### 1. Modifikasi (`/modifikasi`)

- Judul "Modifikasi Motor" dan deskripsi "Mau ganti tampilan motor? Tanya
  dulu, jangan asal ganti."
- 5 kartu: Velg, Body, Lampu, Spion, Decal/Stiker.
- Tiap kartu berisi ikon, nama, deskripsi satu kalimat, dan tombol oranye
  "Tanya Modifikasi Ini".
- Tombol mengarah ke `/diagnosa?q=...` dengan kalimat yang menyebut jenis
  modifikasi, sehingga percakapan langsung terisi dan AI dapat mengenali
  mode modifikasi. Alur diagnosa tidak diubah.
- Ada catatan keselamatan: pemasangan lampu menyangkut kelistrikan, sedangkan
  sistem rem dan roda wajib dikerjakan mekanik.

### 2. Panduan (`/panduan`)

- Judul "Panduan Perawatan Motor" dan deskripsi "Panduan simpel biar motormu
  awet."
- 6 kartu: Ganti Oli Berkala, Rawat CVT Matic, Cek Rem Berkala, Rawat Aki,
  Cek Tekanan Ban, Servis Berkala.
- Kartu menampilkan kategori dan ringkasan 2–3 kalimat. Seluruh kartu bisa
  diklik menuju halaman detail.
- Halaman detail (`/panduan/<slug>`) berisi ringkasan, daftar hal yang perlu
  diperhatikan, catatan penting, tombol kembali, dan CTA ke `/diagnosa`.
- Interval servis mengacu pada data internal `knowledge/jadwal-servis.ts`.
  Tidak ada harga yang dicantumkan di panduan.
- Panduan rem dan kelistrikan selalu mengarahkan ke bengkel fisik.

### 3. Biaya (`/biaya`)

- Judul "Biaya Sparepart & Servis" dan deskripsi "Kisaran harga dari toko
  asli, bukan harga pasti."
- Tabel putih dengan kolom Sparepart, Kisaran Harga, Jasa Bengkel, dan Aksi.
- 6 baris: Oli Mesin, Busi, Aki, V-Belt & Roller, Kampas Rem, Filter Udara.
- Setiap baris punya tombol oranye "Cek Harga Part" menuju `/diagnosa`.
- Kisaran harga part memakai data yang sudah tercatat di proyek dari hasil
  pencarian harga sebelumnya. Kisaran jasa memakai `knowledge/biaya-jasa.md`.
  Tidak ada angka baru yang dikarang.
- Catatan transparansi menjelaskan asal angka, bahwa harga dapat berbeda, dan
  bahwa tautan sumber per baris tersedia lewat fitur Diagnosa.

### 4. Tentang (`/tentang`)

- Judul "Tentang GARAGE77" dengan paragraf penjelasan sesuai permintaan,
  termasuk pernyataan bahwa hasil AI adalah estimasi awal.
- Section "Cara Kerja" berisi 3 langkah yang sama seperti beranda: Pilih Motor
  Kamu, Ceritakan Keluhannya, Baca Hasil & Estimasi Harga.
- Section "Bengkel Rekanan & Operasional": Jakarta (Jl. Otista Raya &
  Palmerah), Bandung (Jl. Pungkur & Cicaheum), jam operasional 08.00 - 17.00
  WIB.
- Tombol "Mulai Diagnosa" menuju `/diagnosa`.
- Ada catatan keselamatan untuk masalah rem, kelistrikan, dan sistem bahan
  bakar.

## Catatan tentang Navbar Beranda

Sesuai instruksi "jangan ubah Beranda", `app/page.tsx` tidak disentuh.
Navbar beranda saat ini masih memakai 4 menu dari tugas sebelumnya. Navbar
baru dengan 8 menu dipakai khusus oleh empat halaman pada tugas ini. Jika
beranda juga ingin memakai 8 menu, perubahan itu perlu dilakukan sebagai
tugas terpisah agar tidak melanggar batasan "jangan ubah Beranda".

## Hasil Build & Test

### TypeScript

```
npx tsc --noEmit
EXIT=0
```

### Production build

```
npm run build
```

- Next.js 16.4.6 (Turbopack).
- Kompilasi dan TypeScript berhasil tanpa error.
- 157 halaman statis dibuat, termasuk 6 halaman detail panduan baru:
  `/panduan/ganti-oli-berkala`, `/panduan/rawat-cvt-matic`,
  `/panduan/cek-rem-berkala`, `/panduan/rawat-aki`,
  `/panduan/cek-tekanan-ban`, dan `/panduan/servis-berkala`.

### Verifikasi browser (Chrome headless + CDP)

- Keempat halaman dapat dibuka tanpa 404: `/modifikasi`, `/panduan`,
  `/biaya`, `/tentang`.
- Latar halaman putih `rgb(255, 255, 255)`, font terpasang
  `Inter, ui-sans-serif, system-ui, sans-serif`.
- Navbar menampilkan 8 menu di semua halaman dan menu yang sesuai diberi
  `aria-current="page"`.
- Modifikasi:
  - 5 kartu tampil.
  - Tombol berwarna `rgb(255, 107, 0)`.
  - Klik kartu pertama mengirim request
    `/diagnosa?q=Saya mau modifikasi velg motor saya...` lalu masuk ke
    `/diagnosa`.
- Panduan:
  - 6 kartu tampil.
  - Klik kartu pertama membuka `/panduan/ganti-oli-berkala`.
  - Halaman detail menampilkan judul, isi, tombol kembali ke `/panduan`, dan
    CTA ke `/diagnosa`.
- Biaya:
  - Tabel 6 baris tampil dengan kolom Sparepart, Kisaran Harga, Jasa Bengkel.
  - 6 tombol "Cek Harga Part" mengarah ke `/diagnosa` dan berfungsi.
- Tentang:
  - Section Cara Kerja (3 langkah) dan Bengkel Rekanan tampil.
  - Tombol "Mulai Diagnosa" mengarah ke `/diagnosa` dan berfungsi.
- Menu lipat mobile di `/tentang` berhasil dibuka dan menampilkan 8 menu.
- Screenshot desktop dan mobile diperiksa secara visual.

## Yang Tidak Diubah

- Beranda 7 section.
- Safety Engine dan rate limit.
- Pencarian harga dan alur diagnosa.
- Supabase.
- Pencarian katalog.
- `lib/affiliate-links.ts` dan tombol Beli affiliate.
- `.env.local` dan kunci API.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

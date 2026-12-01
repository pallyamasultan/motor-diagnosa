# Rekap: Rombak Tampilan Halaman Detail Motor

Tanggal: 1 Desember 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `app/motor/[brand]/[model]/page.tsx` | Ditulis ulang tampilannya | Halaman detail 140 model memakai `HomePageShell`, breadcrumb, profil motor, daftar masalah, sidebar panduan, dan banner konsultasi baru. |
| `docs/rekap-rombak-detail-motor.md` | Baru | Rekap pekerjaan ini. |

Tidak ada perubahan pada data motor, `model-content`, `MotorImage`, manifest foto, tautan afiliasi, atau konfigurasi API.

## Ringkasan Perubahan

### Palet dan kerangka halaman

- Latar putih `#FFFFFF`, kotak abu `#F3F4F6`, oranye `#FF6B00`, teks utama
  `#1A1A1A`, teks sekunder `#6B7280`.
- Font Inter dari `HomePageShell`.
- Kartu putih dengan border tipis `#E5E7EB`, sudut membulat 12px, dan bayangan
  halus.
- Navbar `HomeNav` 8 menu dan footer `HomeFooter` yang sama seperti Beranda.
  Menu Katalog otomatis aktif karena halaman berada di bawah `/motor`.

### 1. Breadcrumb

- "Katalog Motor > Honda > Vario 160" dibuat dinamis dari merek dan model.
- "Katalog Motor" menuju `/motor`.

### 2. Profil motor

- Foto besar memakai `MotorImage` yang sudah ada. Karena foto asli belum
  tersedia, komponen memakai siluet tipe. Tidak ada gambar baru yang dibuat.
- Badge "Basis Data Terverifikasi" di atas foto.
- Keterangan bawah foto memakai data asli: tipe motor dan tahun.
- Baris "Unit Uji" dan "Update Database" tidak ditampilkan karena tidak ada
  datanya di proyek.
- Kicker oranye "Profil Spesifikasi & Triage Kerusakan".
- Judul besar "Merek + Nama Model" dari data, bukan hardcode Vario 160.
- Baris produksi memakai tahun dan tipe asli model.
- Chip spesifikasi memakai data yang ada: merek, tipe, dan tahun. Chip cc,
  teknologi mesin, dan generasi rangka tidak ditampilkan karena tidak ada di
  data proyek.
- Tombol oranye "Diagnosa Masalah Motor Ini Sekarang" menuju
  `/diagnosa?motor=<nama lengkap motor>` sehingga motor langsung terpilih.
- Keterangan kecil di bawah tombol sesuai desain.
- Kotak "428 Kasus" dan "94% Kepuasan" tidak ditampilkan karena tidak ada
  datanya.

### 3. Daftar Masalah Umum & Solusinya

- Judul dan pengantar dinamis memakai nama model.
- Badge kanan "X Gejala Utama Terpetakan" dihitung dari
  `content.keluhanUmum.length` (4 untuk data saat ini).
- Setiap masalah memakai satu keluhan dari `getModelContent()`:
  - Badge nomor + kategori dari panduan proyek, mis. "#1 CVT", "#3 MESIN".
  - Judul singkat diambil dari teks keluhan yang sama.
  - Kotak abu "Gejala Fisik yang Dirasakan:" berisi keluhan lengkap.
  - Kotak "Akar Penyebab Montir:" berisi ringkasan dari
    `knowledge/panduan-perawatan.ts` yang relevan dengan kata kunci keluhan.
  - Kotak "Estimasi Biaya Jasa:" memakai tabel
    `knowledge/biaya-jasa.md`. Harga yang tampil adalah estimasi jasa bengkel
    umum, bukan harga part. Jika keluhan tidak cocok dengan baris tabel, kotak
    menampilkan keterangan bahwa estimasi belum tersedia.
  - Bar bawah menampilkan interval perawatan dari `model-content` dan tombol
    "Diagnosa masalah ini" menuju
    `/diagnosa?motor=<motor>&q=<keluhan>`.
- Label frekuensi dan persentase tidak ditampilkan karena tidak ada datanya.
- Durasi pengerjaan tidak ditampilkan karena tidak ada datanya; bar bawah
  memakai interval perawatan yang benar-benar ada.
- Catatan keselamatan ditambahkan: hasil adalah estimasi awal dan masalah rem,
  kelistrikan, serta bahan bakar wajib diperiksa di bengkel fisik.

### 4. Sidebar Panduan Rawat Montir

- Judul dan pengantar dinamis memakai nama model.
- Daftar bernomor memakai `getJadwalServis(model.type)` dari data proyek
  (5 item untuk tipe Matic).
- Kotak "Tips Perawatan:" memakai `content.catatanSpa`. Kotak "Tips BBM" tidak
  dibuat karena tidak ada data BBM di proyek.
- Kotak "Punya Gejala Berbeda?" dengan teks konsultasi sesuai desain dan tombol
  putih "Tanya Mekanik GARAGE77" menuju `/diagnosa`.

### 5. Footer

- `HomeFooter` yang sama seperti Beranda.

## Keterbatasan Data (Transparan)

- `model-content.ts` menyimpan keluhan per **tipe** motor, belum per model.
  Karena itu dua model bertipe sama (mis. Vario 160 dan NMAX 155) memiliki
  daftar keluhan yang sama, tetapi nama, merek, tahun, breadcrumb, dan tautan
  diagnosanya tetap berbeda sesuai model.
- Tidak ada field cc, teknologi mesin, generasi rangka, frekuensi keluhan,
  persentase kepuasan, jumlah kasus, durasi pengerjaan, atau harga part.
  Semua angka yang tidak ada tidak dikarang.
- Harga hanya diambil dari `knowledge/biaya-jasa.md` (jasa bengkel umum) dan
  tidak mencakup harga part. Pemetaan keluhan ke jenis servis memakai kata
  kunci keluhan; bila tidak ada baris yang cocok, harga dikosongkan.
- Penyebab memakai ringkasan panduan perawatan yang sudah ada, bukan penyebab
  baru per model.

## Perilaku dan Logika yang Dipertahankan

- `generateStaticParams`, `generateMetadata`, `getBrand`, `getModel`,
  `modelFullName`, dan `notFound` tidak diubah.
- Seluruh 140 halaman detail tetap dibuat dari data yang sama.
- `MotorImage`, `lib/motor-images.ts`, dan manifest foto tidak diubah.
- `lib/affiliate-links.ts`, `.env.local`, dan kunci API tidak disentuh.
- Tautan `?motor=` dan `?q=` memakai format yang sudah didukung halaman
  Diagnosa, sehingga motor dan keluhan langsung terisi.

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
- 157 halaman statis berhasil dibuat, termasuk 140 halaman detail motor
  (`[+137 more paths]` di samping 3 contoh).

### Verifikasi browser (Chrome headless + CDP)

Desktop 1440x1000 dan mobile 390x844. Hasil: 16/16 pemeriksaan lulus.

- `/motor/honda/vario-160` menampilkan judul "Honda Vario 160", breadcrumb
  "Katalog Motor > Honda > Vario 160", navbar 8 menu, dan footer.
- Badge "Basis Data Terverifikasi", hitungan "4 Gejala Utama Terpetakan",
  Panduan Rawat Montir, kotak konsultasi, dan catatan keselamatan tampil.
- Angka "428 Kasus" dan "94%" tidak ada.
- Empat kartu masalah tampil dengan gejala, penyebab, estimasi jasa, dan tombol
  diagnosa.
- Harga dari tabel proyek tampil: Rp 50.000 - Rp 120.000 (servis CVT) dan
  Rp 15.000 - Rp 30.000 (ganti oli).
- CTA utama menuju `/diagnosa?motor=Honda%20Vario%20160` dan halaman Diagnosa
  menampilkan "Dipilih: Honda Vario 160 (Tahun 2022)".
- Keempat tombol "Diagnosa masalah ini" membawa `motor` + `q`. Klik tombol
  pertama membuka Diagnosa dan mengisi keluhan "Tarikan terasa berat...".
- `/motor/yamaha/nmax-155` menampilkan "Yamaha NMAX 155" dan tidak memuat teks
  Vario 160.
- Mobile 1 kolom tanpa overflow horizontal.

## Yang Tidak Diubah

- `knowledge/motor-data.ts`, `knowledge/model-content.ts`,
  `knowledge/jadwal-servis.ts`, `knowledge/panduan-perawatan.ts`, dan
  `knowledge/biaya-jasa.md`.
- `components/MotorImage.tsx`, `lib/motor-images.ts`, dan manifest foto.
- `lib/affiliate-links.ts`.
- `.env.local` dan seluruh kunci API.
- Halaman Beranda, Katalog, Diagnosa, Modifikasi, Panduan, Biaya, Riwayat, dan
  Tentang.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

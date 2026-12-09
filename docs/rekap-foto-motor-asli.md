# Rekap Foto Motor Asli

Tanggal: 9 Desember 2026
Lingkup: aset foto motor + kartu "Motor yang Sering Didiagnosa" di beranda.
Logika diagnosa, prompt AI, harga, Supabase, dan konfigurasi API tidak diubah.

## 1. Ringkasan

Empat foto asli dipasang untuk Vario 160, BeAT, NMAX 155, dan PCX 160.
Manifest foto diregenerasi sehingga `<MotorImage>` memakai foto asli untuk
keempat model tersebut, sementara model lain tetap memakai siluet tipe.

Section beranda "Motor yang Sering Didiagnosa" sudah tidak ada di komposisi
beranda saat ini (terhapus pada rombak beranda sebelumnya), jadi section itu
dikembalikan dengan memakai `<MotorImage>` yang sama seperti katalog dan
halaman detail motor.

## 2. File dibuat

| File | Ukuran | Isi |
| --- | --- | --- |
| `public/motor/honda/vario-160.png` | 265 KB, 800x600 | Foto Honda Vario 160 |
| `public/motor/honda/beat.png` | 295 KB, 800x600 | Foto Honda BeAT |
| `public/motor/yamaha/nmax-155.png` | 209 KB, 800x600 | Foto Yamaha NMAX 155 |
| `public/motor/honda/pcx-160.png` | 196 KB, 800x600 | Foto Honda PCX 160 |
| `components/home/PopularModels.tsx` | — | Section "Motor yang Sering Didiagnosa" (4 kartu, memakai `MotorImage`) |
| `docs/rekap-foto-motor-asli.md` | — | Dokumen ini |

Nama file mengikuti konvensi `public/motor/<brandId>/<modelId>.png` sehingga
langsung terbaca oleh `scripts/generate-motor-photo-manifest.mjs`.

## 3. File diubah

- `lib/motor-photo-manifest.ts` — hasil generate ulang, kini berisi 4 kunci:
  `honda/beat`, `honda/pcx-160`, `honda/vario-160`, `yamaha/nmax-155`.
- `app/page.tsx` — menambahkan `<PopularModels />` setelah `<QuickTriage />`.

Tidak ada perubahan pada `components/MotorImage.tsx`, `lib/motor-images.ts`,
maupun `knowledge/motor-data.ts`.

## 4. Cara kerja

1. `predev` / `prebuild` menjalankan `scripts/generate-motor-photo-manifest.mjs`.
2. Script memindai `public/motor/<brand>/<model>.png` dan menulis
   `lib/motor-photo-manifest.ts`.
3. `hasMotorPhoto()` hanya mengembalikan `true` bila kunci model ada di manifest,
   sehingga model tanpa foto tidak memicu request 404.
4. `<MotorImage>` memakai urutan: foto asli → siluet tipe (`/motor/types/*.svg`)
   → ikon generik.

## 5. Asal foto dan lisensi

Foto diunduh dari Wikimedia Commons, lalu diolah lokal:

1. Unduh berkas resolusi 960 px.
2. Potong ke area motor bila sumbernya terlalu lebar.
3. Resize ke 800x600 dengan rasio tetap dan latar transparan.
4. Simpan sebagai PNG palet 256 warna agar ukuran file wajar.

| Model | Berkas sumber (Wikimedia Commons) | Lisensi |
| --- | --- | --- |
| Vario 160 | `File:The Vario 160 2023.png` (Davin1011) | CC BY-SA 4.0 |
| BeAT | `File:2020 Honda BeAT CBS 110 (20200622).jpg` | lihat halaman berkas |
| NMAX 155 | `File:2025 Yamaha NMAX 155 Standard.jpg` | lihat halaman berkas |
| PCX 160 | `File:2023 Honda PCX 160 ABS.jpg` | lihat halaman berkas |

Halaman berkas dapat dibuka di `https://commons.wikimedia.org/wiki/File:<nama berkas>`.

Catatan transparansi: metadata lisensi ketiga berkas terakhir belum bisa
diverifikasi ulang saat dokumen ini dibuat karena koneksi DNS ke
`commons.wikimedia.org` terputus. Sebelum publikasi, buka halaman berkas
masing-masing, catat nama pembuat dan lisensinya, lalu pasang atribusi
(CC BY-SA mewajibkan kredit pembuat + lisensi + tautan). Bila lisensi tidak
cocok untuk penggunaan komersial, ganti file dengan foto berlisensi sesuai.

## 6. Hasil uji

| Pemeriksaan | Hasil |
| --- | --- |
| `node scripts/generate-motor-photo-manifest.mjs` | `4 foto terdeteksi`, exit 0 |
| `npx tsc --noEmit` | exit 0 |
| `npm run build` | sukses, 157 halaman statis, exit 0 |
| `GET /` | 200, memuat teks "Motor yang Sering Didiagnosa" + Vario 160/BeAT/NMAX 155/PCX 160 |
| `GET /` path gambar | memuat keempat `/motor/<brand>/<model>.png`, tanpa siluet |
| `GET /motor/honda/vario-160.png` serta 3 foto lain | 200 `image/png` |
| `GET /motor/honda/vario-160` (detail) | memuat `/motor/honda/vario-160.png` |
| `GET /motor/yamaha/nmax-155`, `/motor/honda/beat`, `/motor/honda/pcx-160` | memuat foto masing-masing |
| `GET /motor/honda/scoopy` (tanpa foto) | memakai `/motor/types/matic.svg`, tanpa rujukan PNG yang 404 |
| `GET /motor` (katalog) | 200, kartu tanpa foto tetap memakai siluet |

Pengujian dilakukan di dev server `localhost:3000`, lalu server dihentikan dan
port 3000 dipastikan bebas.

## 7. Catatan lanjutan

- Foto saat ini masih foto motor di lokasi asli (latar terlihat), bukan cutout
  studio. Untuk tampilan lebih bersih, ganti isi file dengan cutout berlatar
  transparan memakai nama file yang sama, lalu jalankan ulang manifest.
- BeAT memakai unit BeAT 110 dan NMAX memakai unit 2025, sedangkan data motor
  mencatat rentang tahun yang lebih luas. Ganti foto bila butuh generasi lain.
- Tidak ada kunci API atau kredensial apa pun di dokumen ini.

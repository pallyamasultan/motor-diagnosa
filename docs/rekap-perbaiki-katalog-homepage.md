# Rekap: Perbaiki Katalog, Gambar, Carousel, dan Tes Harga Diagnosa

Tanggal: 29 November 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `components/MotorCatalog.tsx` | Diubah | Pencarian mencocokkan merek, id merek, nama model, dan tipe. |
| `components/MotorImage.tsx` | Diubah | Mulai dari siluet jika foto asli belum ada, sehingga tidak memicu 404. |
| `components/HeroSection.tsx` | Diubah | Drag/tap/swipe carousel dealer diperbaiki dan diverifikasi. |
| `lib/motor-images.ts` | Diubah | Tambah `hasMotorPhoto()` berbasis manifest. |
| `lib/motor-photo-manifest.ts` | Baru (generated) | Daftar foto motor yang benar-benar tersedia. |
| `scripts/generate-motor-photo-manifest.mjs` | Baru | Pemindai `public/motor/<brand>/*.png` untuk mengisi manifest. |
| `package.json` | Diubah | Tambah `predev` dan `prebuild` untuk regenerasi manifest. |
| `public/brands/honda_dl.svg` | Dihapus | File tes/duplikat, tidak dipakai kode. |
| `public/brands/kawasaki_dl.svg` | Dihapus | File tes/duplikat, tidak dipakai kode. |
| `public/brands/suzuki_dl.svg` | Dihapus | File tes/duplikat, tidak dipakai kode. |
| `public/brands/yamaha_dl.svg` | Dihapus | File tes/duplikat, tidak dipakai kode. |
| `public/brands/suzuki_test.svg` | Dihapus | File tes, tidak dipakai kode. |
| `docs/rekap-perbaiki-katalog-homepage.md` | Baru | Rekap pekerjaan ini. |

## Ringkasan Perubahan per Tugas

### 1. Pencarian Katalog

**Penyebab:** filter hanya mencocokkan `model.name`. Nama merek tidak pernah
ikut dicari, sehingga "Honda" dan "Yamaha" selalu menghasilkan nol. Kata kunci
seperti "Vario", "Beat", dan "NMAX" sebenarnya sudah cocok ke nama model.

**Perbaikan:** kata kunci sekarang dicocokkan ke gabungan
`brand.name + brand.id + model.name + model.type` (huruf kecil). Filter tipe
dan era tetap berjalan seperti sebelumnya.

Hasil tes di browser:

| Kata kunci | Hasil | "Motor tidak ditemukan"? |
| --- | --- | --- |
| Vario | 2 model | Tidak |
| Beat | 1 model | Tidak |
| NMAX | 3 model | Tidak |
| Honda | 36 model | Tidak |
| Yamaha | 42 model | Tidak |

### 2. Gambar Motor 404

**Penyebab:** semua kartu meminta `/motor/<brand>/<model>.png`, padahal belum
ada satu pun foto model di `public/motor/`. Browser menerima 404 dulu, baru
kemudian beralih ke siluet tipe.

**Perbaikan:**
- Script `generate-motor-photo-manifest.mjs` memindai foto yang benar-benar ada
  dan menulis `lib/motor-photo-manifest.ts`.
- `MotorImage` hanya mencoba PNG jika `hasMotorPhoto()` bernilai benar; jika
  tidak, langsung memakai siluet tipe (`/motor/types/<type>.svg`).
- Rantai fallback tetap: foto asli → siluet tipe → ikon generik.
- `BrandLogo` sudah memiliki rantai PNG → SVG → inisial; komponen ini
  diverifikasi di browser dan tidak perlu diubah karena keempat PNG merek
  tersedia.
- File `*_dl.svg` dan `suzuki_test.svg` dihapus karena tidak direferensikan
  kode mana pun.

Hasil tes browser (setelah scroll penuh, filter Honda):
- 43 gambar diperiksa, **0 gambar rusak**, **0 request 404** untuk
  `/motor/` maupun `/brands/`.
- Semua gambar model memakai siluet tipe yang sesuai (matic, sport, bebek,
  offroad, classic, cruiser, supermoto, listrik).

### 3. Carousel Dealer Homepage

Perbaikan pada `HeroSection.tsx`:
- Tap pada tile dipilih manual saat pointer dilepas, karena pointer capture
  membuat event `click` tidak selalu sampai ke `<button>`.
- Drag horizontal tetap memakai pointer capture; `pointercancel` dan
  `lostpointercapture` tidak lagi memicu pemilihan tile.
- Hanya pointer yang sama (`pointerId`) yang memproses gerakan.
- Tile diberi `data-slide-index`, `draggable={false}`, dan stage bisa difokus
  untuk navigasi keyboard.

Hasil tes browser:
- **Desktop:** drag dari Honda → Yamaha berhasil; tap tile Honda kembali
  memilih Honda.
- **Mobile (touch emulation):** swipe kiri dari Honda → Yamaha berhasil.

### 4. Tes Harga Diagnosa 5+ Part

Input: Honda Vario 110 / 125 / 150, 5+ gejala:

> CVT gredek saat tarikan awal, filter udara kotor, mesin brebet karena busi
> lemah, oli mesin sudah waktunya diganti, lampu sein tidak menyala, aki terasa
> lemah saat starter

Hasil di UI `/diagnosa` — **5 part, semuanya menampilkan harga dan sumber**,
tanpa teks "Belum ditemukan":

| Part | Harga part | Sumber |
| --- | --- | --- |
| Aki Kering GTZ6V/GTZ5S | Rp 139.900 – Rp 360.000 | Ada |
| Busi Standar Honda | Rp 16.000 – Rp 205.000 | Ada |
| Paket V-Belt dan Roller | Rp 48.000 – Rp 170.000 | Ada |
| Filter Udara OEM | Rp 120.780 – Rp 137.000 | Ada |
| Oli Mesin SPX2 / MPX2 | Rp 67.000 | Ada |

Catatan: tes sebelumnya dengan keluhan 5 gejala juga mengembalikan 4 part dan
semuanya berharga. Tes dengan 6 gejala di atas dipakai untuk memastikan
skenario 5+ part.

## Hasil Build & Test

- `npx tsc --noEmit` → **EXIT 0**.
- `npm run build` → **berhasil**. Kompilasi sukses, TypeScript selesai, dan
  151 halaman statis berhasil dibuat (termasuk 140 halaman model).
  - Percobaan build pertama berhenti karena Next.js menampilkan peringatan
    keamanan versi; percobaan ulang berhasil.
- Verifikasi browser memakai Chrome headless + CDP:
  - Pencarian katalog: semua kata kunci di atas mengembalikan hasil.
  - Gambar: 0 rusak, 0 request 404.
  - Carousel: drag/tap desktop dan swipe mobile berhasil.
  - Diagnosa: 5 part, 5 sumber, 0 "Belum ditemukan".

## Yang Masih Pending / Manual

- **Foto motor asli belum tersedia.** Katalog saat ini memakai siluet tipe.
  Untuk menambahkan foto: letakkan file di
  `public/motor/<brandId>/<modelId>.png`, lalu jalankan `npm run dev` atau
  `npm run build` agar manifest diperbarui otomatis. Jika memakai
  `npx next dev` langsung, jalankan dulu
  `node scripts/generate-motor-photo-manifest.mjs`.
- **`saveDiagnosis` masih gagal 403** dengan pesan `permission denied for
  table diagnoses` saat tes. Ini tidak mengganggu diagnosa karena memang
  silent fail, dan tidak diubah pada tugas ini (Supabase di luar cakupan).
  Bila ingin riwayat tersimpan, beri izin insert ke role service, misalnya
  `GRANT INSERT ON public.diagnoses TO service_role;` di SQL Editor.
- **Next.js 16.4.0 memiliki peringatan keamanan.** Disarankan upgrade
  mengikuti rekomendasi resmi Next.js.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

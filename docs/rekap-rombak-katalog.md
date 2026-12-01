# Rekap: Rombak Tampilan Halaman Katalog Motor

Tanggal: 1 Desember 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `app/motor/page.tsx` | Diubah | Halaman `/motor` dibungkus `HomePageShell` (navbar 8 menu + footer Beranda), ditambah hero baru, statistik dinamis, dan banner kontribusi. |
| `components/MotorCatalog.tsx` | Ditulis ulang tampilannya | Pencarian besar, chip pabrikan, chip tipe, info hasil, grid kartu 3 kolom, dan paginasi. Logika pencocokan kata kunci dipertahankan; filter pabrikan dan paginasi ditambahkan. |
| `docs/rekap-rombak-katalog.md` | Baru | Rekap pekerjaan ini. |

## Ringkasan Perubahan

### Palet dan kerangka halaman

- Latar putih `#FFFFFF`, section abu `#F3F4F6`, oranye `#FF6B00`, teks utama
  `#1A1A1A`, teks sekunder `#6B7280`.
- Font Inter dari `HomePageShell`.
- Kartu putih, border tipis `#E5E7EB`, sudut membulat 12px, dan bayangan halus.
- Navbar `HomeNav` 8 menu dan footer `HomeFooter` yang sama seperti Beranda.
  Menu Katalog otomatis ditandai aktif.

### 1. Hero

- Kicker "DATABASE MEKANIK INDONESIA".
- Judul "Katalog Motor & Basis Pengetahuan Masalah".
- Deskripsi "Eksplorasi arsip teknis, keluhan harian umum, serta panduan
  pencegahan kendala untuk seluruh tipe roda dua populer di jalanan Indonesia."
- Dua statistik dihitung dari `MOTOR_DATA`, bukan angka hardcode:
  - 140 — Model Terdata.
  - 4 — Merek (Honda, Yamaha, Suzuki, Kawasaki).

### 2. Pencarian

- Kolom pencarian besar dengan placeholder
  "Cari motor, misal: Vario, Beat, NMAX, Aerox, Scoopy...".
- Tombol oranye "Ketik & Tekan Cari"; pencarian tetap berjalan langsung saat
  pengguna mengetik dan tombol menggulir ke daftar hasil.
- Kata kunci dicocokkan ke nama merek, id merek, nama model, dan tipe motor
  memakai logika yang sudah ada. Contoh: "Vario" menampilkan Vario 160 dan
  Vario 110 / 125 / 150.

### 3. Filter

- Kiri "Pabrikan:" dengan chip Semua (aktif hitam), Honda, Yamaha, Suzuki,
  Kawasaki.
- Kanan "Tipe Motor:" dengan chip Semua Tipe (aktif hitam), Matic (Skuter),
  Bebek (Moped), Sport / Trail.
- Chip "Sport / Trail" mencakup tipe Sport, Offroad, dan Supermoto.
- Tipe Classic, Cruiser, dan Listrik tetap dapat ditemukan lewat Semua Tipe
  atau pencarian karena datanya tidak dihapus.
- Tombol "Reset pencarian & filter" muncul saat ada filter aktif.

### 4. Info hasil dan grid kartu

- Kiri "Menampilkan X unit" sesuai jumlah hasil filter aktual.
- Kanan "Data terverifikasi mekanik komunitas".
- Grid 3 kolom di desktop, 2 kolom di tablet, 1 kolom di ponsel.
- Setiap kartu berisi:
  - Foto dari `MotorImage`; karena belum ada foto asli, komponen otomatis
    memakai siluet tipe. Tidak ada gambar yang dibuat atau ditambahkan.
  - Badge kiri "Merek • Tipe", mis. "Honda • Matic".
  - Badge kanan tahun produksi dari data.
  - Nama model tebal.
  - Kotak biru muda "KELUHAN UMUM:" berisi keluhan pertama dari
    `getModelContent()` yang sudah dipakai halaman Detail Motor.
  - Tautan "Lihat Masalah Umum →". Seluruh kartu juga menuju Detail Motor.
- "X Kasus Selesai" tidak ditampilkan karena tidak ada data kasus selesai.

### 5. Paginasi

- 9 kartu per halaman (3 baris × 3 kolom).
- Teks "Halaman 1 dari 16 • Total 140 Motor" dihitung dari hasil filter.
- Tombol "< Sebelumnya", nomor halaman, dan "Selanjutnya >"; nomor halaman
  diringkas dengan elipsis jika lebih dari 7 halaman.
- Pindah halaman menggulir kembali ke bagian hasil.

### 6. Banner kontribusi

- Ikon oranye, judul "Punya Catatan Penyakit Khas Motor Anda?", teks ajakan
  menyumbang catatan diagnosa & estimasi perbaikan ke bank data GARAGE77, dan
  tombol hitam "Kirim Catatan Mekanik" menuju `/diagnosa`.

### 7. Footer

- `HomeFooter` yang sama seperti Beranda baru.

## Keterbatasan Data (Transparan)

- `knowledge/motor-data.ts` hanya menyimpan `id`, `name`, `type`, dan `tahun`.
  Tidak ada field kapasitas mesin (cc) maupun teknologi mesin.
- Karena aturan proyek melarang mengarang angka, badge kanan kartu menampilkan
  **tahun produksi** yang benar-benar ada di data, bukan cc buatan. Contoh
  angka "156.9 cc", "155 cc", atau "110 cc" tidak ditampilkan karena tidak ada
  sumber datanya di proyek.
- Teknologi mesin juga tidak ditampilkan karena tidak ada datanya.
- Keluhan umum diambil dari `knowledge/model-content.ts` (konten per tipe motor)
  yang memang sudah dipakai halaman Detail Motor. Tidak ada keluhan baru yang
  dikarang.
- Filter era lama (Semua era / Modern 2010+ / Klasik) tidak lagi ditampilkan
  agar sesuai desain dua kelompok filter. Seluruh era tetap tampil pada
  Semua Tipe dan tetap dapat dicari lewat kata kunci.

## Perilaku dan Logika yang Dipertahankan

- Pencocokan pencarian ke merek, nama model, dan tipe motor tidak diubah.
- Seluruh 140 model dan 4 merek dari `MOTOR_DATA` tetap tampil.
- Tautan Detail Motor tetap `/motor/<brand>/<model>`.
- `MotorImage` dan manifest foto tidak diubah.
- Data motor, konten model, dan tautan afiliasi tidak diubah.
- Tidak ada kunci API atau rahasia yang disentuh.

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
- 157 halaman statis berhasil dibuat (sama dengan baseline).

### Verifikasi browser (Chrome headless + CDP)

Desktop 1440×1000 dan mobile 390×844. Hasil: 12/12 pemeriksaan lulus.

- Navbar menampilkan 8 menu dan footer tampil.
- Hero, statistik 140 model / 4 merek, info "Menampilkan 140 unit", dan
  "Data terverifikasi mekanik komunitas" tampil.
- Grid desktop 3 kolom berisi 9 kartu; paginasi awal
  "Halaman 1 dari 16 • Total 140 Motor".
- Teks "Kasus Selesai" tidak ada.
- Cari "Vario" → 2 hasil: Vario 160 dan Vario 110 / 125 / 150.
- Chip Honda → 36 unit, semua kartu berbadge Honda.
- Chip Matic (Skuter) → 42 unit, semua kartu bertipe Matic.
- "Selanjutnya >" → halaman 2 dari 16 dengan 9 kartu berbeda.
- Klik kartu Vario 160 → `/motor/honda/vario-160`, judul dan bagian
  "Keluhan umum" tampil.
- Mobile 1 kolom, tanpa overflow horizontal.
- Banner kontribusi dan tombol "Kirim Catatan Mekanik" tampil.

## Yang Tidak Diubah

- `knowledge/motor-data.ts`, `knowledge/model-content.ts`, dan seluruh data
  kurasi.
- `components/MotorImage.tsx`, `lib/motor-images.ts`, dan manifest foto.
- `lib/affiliate-links.ts`.
- `.env.local` dan seluruh kunci API.
- Halaman Beranda, Diagnosa, Modifikasi, Panduan, Biaya, Riwayat, dan Tentang.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

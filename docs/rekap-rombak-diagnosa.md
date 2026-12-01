# Rekap: Rombak Tampilan Halaman Diagnosa

Tanggal: 1 Desember 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `app/diagnosa/page.tsx` | Diubah | Halaman `/diagnosa` sekarang dibungkus `HomePageShell` (navbar 8 menu + footer beranda). |
| `components/DiagnosaApp.tsx` | Ditulis ulang tampilannya | Hero, pemilih motor, chat keluhan, kartu hasil, dan banner bengkel. Seluruh state, pemanggilan API, Safety Engine, dan alur diagnosa tetap. |
| `components/DiagnosaResultCard.tsx` | Baru | Kartu hasil bergaya putih-oranye: penyebab, area pemeriksaan, rekomendasi sparepart + tombol Beli, total budget, catatan mekanik, cetak, dan WhatsApp. |
| `docs/rekap-rombak-diagnosa.md` | Baru | Rekap pekerjaan ini. |

## Ringkasan Perubahan

### Palet dan kerangka halaman

- Latar putih `#FFFFFF`, section abu muda `#F3F4F6`, oranye `#FF6B00`,
  teks utama `#1A1A1A`, teks sekunder `#6B7280`.
- Font Inter dari `HomePageShell`.
- Kartu putih dengan border tipis `#E5E7EB`, sudut membulat 12px, dan bayangan
  sangat halus.
- Navbar dan footer memakai `HomeNav` / `HomeFooter` yang sama seperti Beranda
  baru. Navbar berisi 8 menu dan menu Diagnosa ditandai aktif.

### 1. Hero / breadcrumb

- Breadcrumb "GARAGE77 > Diagnosa Mandiri".
- Badge "Sistem Diagnosa Mekanik Komunitas".
- Judul "Diagnosa Masalah Motor Mandiri".
- Deskripsi "Cari tahu penyebab gejala motor sebelum ke bengkel agar tidak
  digetok harga onderdil."
- Indikator 3 langkah "1 Motor -> 2 Keluhan -> 3 Hasil" yang ikut berubah
  sesuai progres (motor dipilih, keluhan dikirim, hasil tersedia).

### 2. Pilih Motor Kamu

- Label tahap "Tahap Awal" dan badge "Database Skutik & Bebek Terupdate".
- 4 kartu merek: Honda (Astra Motor), Yamaha (Garpu Tala), Suzuki
  (Indomobil), Kawasaki (KMI Motor). Honda aktif secara default.
- Klik merek menampilkan chip model merek tersebut. Chip populer Honda:
  Vario 160, Vario 125, BeAT eSP, Scoopy, PCX 160, Genio 110, ADV 160.
- Tombol "Lihat semua model" membuka seluruh model merek aktif, sehingga
  fungsi pemilihan model tidak berkurang.
- Bar "Spesifikasi Aktif untuk Analisa" menampilkan motor + tahun yang dipilih,
  atau "Belum dipilih" sebelum memilih. Tautan "Ubah Spesifikasi" kembali ke
  bagian pemilih motor.

### 3. Chat Box Keluhan Motor

- Label tahap "Gejala & Kerusakan" dan badge "Mekanik Virtual Standby".
- Header chat: Pak Eko, Mekanik Kepala GARAGE77, status Online.
- Pesan pembuka Pak Eko dengan waktu "Baru saja"; bubble pengguna oranye di
  kanan; bubble mekanik putih di kiri.
- Input dengan ikon mic dan lampiran, tombol oranye "Kirim". Ikon mic/lampiran
  masih dekoratif dan diberi keterangan "segera hadir"; tidak ada fitur baru
  yang diaktifkan.
- Chip "Sering ditanyakan": #CVT Gredeg, #Aki Tekor, #Stang Berat / Komstir,
  #Tarikan Ngempos. Klik chip mengisi keluhan ke kolom chat (tidak langsung
  mengirim) agar pengguna masih bisa mengubah kalimatnya.
- Area chat punya tinggi tetap dan gulir sendiri, sehingga halaman tidak
  meloncat ke bawah saat pesan bertambah.

### 4. Hasil Analisa Diagnosa

- Sebelum ada hasil, tampil kartu "Hasil analisa belum tersedia" dengan
  penjelasan singkat.
- Setelah AI mengembalikan hasil, kartu hasil menampilkan:
  - Tingkat keparahan dari data AI.
  - "Kemungkinan Penyebab Utama" bernomor. Jika teks penyebab memakai titik
    dua, judul dan penjelasan dipisah; teks AI tidak diubah.
  - Kotak "Area Pemeriksaan Mekanik" dan estimasi waktu. Area ditentukan dari
    isi hasil (CVT, rem, kelistrikan, bahan bakar, atau umum).
  - "Rekomendasi Tindakan & Sparepart" berisi nama part, tier, catatan,
    harga part, ongkos pasang, dan tautan sumber harga.
  - Tombol oranye "Beli" memakai `lib/affiliate-links.ts` yang sudah ada.
  - "Perkiraan Total Budget Servis + Part" + badge "Bebas Getok Harga".
  - Kotak "Catatan Penting Mekanik GARAGE77" dengan teks yang diminta.
  - Tombol "Cetak / Simpan Hasil" (`window.print()`) dan tombol hijau
    "Bagikan ke WhatsApp Bengkel" (teks share WhatsApp yang sudah ada).
- Urutan sparepart tetap dari harga tertinggi ke termurah.
- Halaman otomatis menggulir ke kartu hasil saat hasil baru selesai dibuat.
  Kartu diberi `scroll-margin-top` supaya judulnya tidak tertutup navbar
  lengket.

### 5. Banner Bengkel Rekanan

- Banner "Mau servis bergaransi di Bengkel Rekanan GARAGE77?" dengan teks
  diskon jasa servis 15%.
- Tombol hitam "Lihat Lokasi Bengkel Terdekat" menuju
  `/tentang#bengkel-title` (bagian Bengkel Rekanan & Operasional).

### 6. Footer

- `HomeFooter` yang sama seperti Beranda baru.

## Perilaku dan Logika yang Dipertahankan

- Alur pilih motor -> cerita keluhan -> hasil AI tidak berubah.
- `fetch("/api/chat")`, format request, history, `askCount`, dan penanganan
  `tanya` / `hasil` / `darurat` tidak diubah.
- `saveRiwayat` dan pemulihan riwayat dari `sessionStorage` tidak diubah.
- Safety Engine, rate limit, pencarian harga, Supabase (`price_snapshots` dan
  `diagnoses`), serta `lib/affiliate-links.ts` tidak diubah.
- Query URL `?motor=`, `?q=`, dan `?brand=` tetap didukung.
- Teks hasil diagnosa AI tidak diubah; kartu hanya menata tampilannya.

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
- 157 halaman statis berhasil dibuat (jumlah sama dengan baseline).

### Verifikasi browser (Chrome headless + CDP)

Desktop 1440x1000 dan mobile 390x844:

- Navbar menampilkan 8 menu: Beranda, Diagnosa, Katalog, Modifikasi, Panduan,
  Biaya, Riwayat, Tentang. Footer tampil.
- Judul, badge, breadcrumb, deskripsi, dan indikator 3 langkah tampil.
- Urutan kartu merek: Honda, Yamaha, Suzuki, Kawasaki. Honda aktif.
- Klik Yamaha menampilkan NMAX 155 dan Aerox 155 serta menyembunyikan Vario
  160. Klik Honda mengembalikan chip Honda.
- Klik Vario 160 mengisi bar spesifikasi "Dipilih: Honda Vario 160 (Tahun
  2022)", mengaktifkan chat, dan menggulir ke bagian chat. Header chat tidak
  tertutup navbar.
- Keempat chip "Sering ditanyakan" berhasil mengisi kolom chat:
  - #CVT Gredeg -> "CVT gredeg"
  - #Aki Tekor -> "Aki tekor"
  - #Stang Berat / Komstir -> "Stang berat / komstir"
  - #Tarikan Ngempos -> "Tarikan ngempos"
- Tes alur nyata: Honda -> Vario 160 -> kirim "CVT gredeg". AI mengajukan satu
  pertanyaan klarifikasi, lalu hasil muncul. Kartu hasil menampilkan penyebab,
  area pemeriksaan CVT, sparepart + harga, tombol Beli, total budget, catatan
  mekanik, tombol cetak, dan tombol WhatsApp.
- Tautan Beli memakai resolver affiliate yang ada; tombol WhatsApp membuka
  `wa.me` dengan teks share yang ada.
- Tidak ada error console.
- Tidak ada overflow horizontal di desktop maupun mobile.

Catatan pengujian: untuk memeriksa jarak gulir kartu hasil dan tombol pada
berbagai ukuran layar, data hasil contoh disuntikkan ke `sessionStorage` pada
profil Chrome sementara. Data contoh itu tidak ditulis ke kode aplikasi. Tes
alur AI yang sebenarnya dilakukan terpisah seperti di atas.

## Yang Tidak Diubah

- Beranda, Katalog, Modifikasi, Panduan, Biaya, Riwayat, dan Tentang.
- `app/api/chat/route.ts`, prompt, Safety Engine, dan rate limit.
- Pencarian harga dan penyimpanan Supabase.
- `lib/affiliate-links.ts`.
- `.env.local` dan seluruh kunci API.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

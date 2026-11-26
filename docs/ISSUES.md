# 📋 Issue Tracker & Changelog: Motor Diagnosa (Garage 77)

Dokumen ini mencatat daftar issue fitur, penambahan komponen, perubahan antarmuka, serta perbaikan sistem yang telah dikembangkan untuk proyek **Motor Diagnosa (Garage 77)**.

Semua issue di bawah ini telah diselesaikan dan ditandai `[x] Selesai (CLOSED)`.

---

## 📌 Ringkasan Status

| ID Issue | Judul Fitur / Perubahan | Kategori | Status |
| :--- | :--- | :--- | :--- |
| **#ISSUE-01** | Profil Pembuat (Creator Profile) & Re-design Halaman Tentang | UI/UX & Branding | `[x] Selesai` |
| **#ISSUE-02** | Modul Inspirasi Modifikasi & Panduan Estetika Roda Dua | Fitur Baru | `[x] Selesai` |
| **#ISSUE-03** | Katalog Sepeda Motor & Sistem Gambar Fallback Multi-tier | Data & Visual | `[x] Selesai` |
| **#ISSUE-04** | Identitas Visual Garage 77 & Dark Automotive Design System | Styling & Navigasi | `[x] Selesai` |
| **#ISSUE-05** | Riwayat Diagnosa Lokal (`localStorage`) & WhatsApp Share | Fitur & Integrasi | `[x] Selesai` |
| **#ISSUE-06** | Basis Pengetahuan Jadwal Servis Berkala & Referensi Tarif Jasa | Knowledge & Biaya | `[x] Selesai` |
| **#ISSUE-07** | Standarisasi Rekomendasi Suku Cadang 3-Tier & Aturan Keamanan AI | Core AI & Logic | `[x] Selesai` |
| **#ISSUE-08** | Transformasi Tema Visual Pure Black × Racing Orange & Logo Baru | UI & Design System | `[x] Selesai` |
| **#ISSUE-09** | Hero Banner Speed Demons Unleashed & Realtime Slider CBR250RR | Landing & Animasi | `[x] Selesai` |
| **#ISSUE-10** | Refinement Hero Section: Zero-Image Clean Layout & Konsol Cepat AI | UI/UX & Layout | `[x] Selesai` |

---

## 🛠️ Detail Issue & Rincian Perubahan

### [x] #ISSUE-01: Profil Pembuat & Re-design Halaman Tentang (About Page)
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `components/CreatorProfile.tsx` (Baru)
  - `app/tentang/page.tsx` (Diperbarui)
  - `public/creator.jpg` (Aset Baru)
- **Deskripsi & Kebutuhan:**
  Menyediakan profil resmi pembuat aplikasi (Founder & Software Engineer) di dalam halaman Tentang dengan tampilan yang selaras dengan tema otomotif Garage 77.
- **Rincian Perubahan & Penambahan:**
  - [x] Menyimpan dan mengoptimasi foto pembuat bersama motor Yamaha Aerox modifikasi wisuda ke `public/creator.jpg`.
  - [x] Membuat komponen `CreatorProfile` lengkap dengan:
    - Nama dan gelar resmi: `Osewa Pallyama Sultan Khadir, S.Kom`.
    - Peran: `Founder & Full-Stack AI Developer`.
    - Badge status floating: `🟢 Founder & Software Engineer` dan `🏍️ Yamaha Aerox 155 Custom`.
    - Moto kutipan pribadi bertema kode pemrograman dan otomotif.
  - [x] Sistem tab interaktif:
    - **Cerita & Visi:** Latar belakang keresahan terhadap ketidakpastian biaya bengkel.
    - **Motor Kesayangan:** Detail spesifikasi Yamaha Aerox 155 ungu bunglon (velg jari-jari sport, cover CVT custom, filter udara racing).
    - **Tech Stack & Skill:** Penguasaan Next.js App Router, Gemini AI, TypeScript, dan pengetahuan mekanik motor.
  - [x] Tautan sosial media (Instagram, GitHub, LinkedIn) dan tombol salin alamat email dengan feedback instan.
  - [x] Merombak halaman `/tentang` ke Dark Modern theme (3 pilar sistem, batasan keselamatan mekanik, komitmen privasi tanpa login).

---

### [x] #ISSUE-02: Modul Inspirasi Modifikasi & Panduan Estetika Roda Dua
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `app/modifikasi/page.tsx` (Baru)
  - `knowledge/modifikasi-data.ts` (Baru)
- **Deskripsi & Kebutuhan:**
  Menyediakan panduan dan inspirasi modifikasi tampilan/estetika motor bagi pengguna awam tanpa menyentuh modifikasi mesin ekstrem (bore-up/remap ECU sesuai batasan Fase 1).
- **Rincian Perubahan & Penambahan:**
  - [x] Penyusunan basis data kurasi modifikasi motor harian:
    - Aliran: *Proper Street, Thailook/Street Racing, Touring Adventure, Sunmori Look*.
    - Part: Spion bar-end, lampu BiLED/alis DRL, velg palang/jari-jari, windshield, striping decal, sokbreker tabung.
  - [x] Indikator tingkat kesulitan pemasangan (Mudah / Menengah / Ahli).
  - [x] Estimasi biaya belanja aksesoris dan jasa pasang.
  - [x] Panduan legalitas jalan raya & regulasi tilang kepolisian (standar spion, knalpot dB killer, pelat nomor).

---

### [x] #ISSUE-03: Katalog 100+ Sepeda Motor & Sistem Gambar Multi-tier Fallback
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `components/MotorCatalog.tsx` (Baru)
  - `components/MotorImage.tsx` (Baru)
  - `components/BrandLogo.tsx` (Baru)
  - `lib/motor-images.ts` (Baru)
  - `app/motor/page.tsx` (Diperbarui)
  - `app/motor/[brand]/[model]/page.tsx` (Diperbarui)
- **Deskripsi & Kebutuhan:**
  Membangun katalog komprehensif 4 pabrikan motor terbesar di Indonesia (Honda, Yamaha, Suzuki, Kawasaki) dengan visualisasi yang tahan error jika gambar motor belum tersedia.
- **Rincian Perubahan & Penambahan:**
  - [x] Implementasi 3-tier fallback visual pada `MotorImage`:
    1. Foto asli model (`/motor/[brand]/[model].png`)
    2. Siluet vektor tipe motor (`/motor/types/[type].svg`)
    3. Ikon generik otomotif SVG cadangan
  - [x] Komponen `BrandLogo` dengan format SVG resmi keempat pabrikan.
  - [x] Halaman profil spesifik tiap motor (`/motor/[brand]/[model]`) dengan rangkuman penyakit umum (seperti gredek CVT, tensioner rantai keteng, sensor TPS) dan jadwal penggantian suku cadang.
  - [x] Fitur filter instan berdasarkan pabrikan, kategori (Matic, Bebek, Sport), dan kolom pencarian kata kunci.

---

### [x] #ISSUE-04: Identitas Visual Garage 77 & Dark Automotive Design System
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `app/globals.css` (Diperbarui)
  - `components/GarageLogo.tsx` (Baru)
  - `components/SiteNav.tsx` (Diperbarui)
  - `components/SiteFooter.tsx` (Diperbarui)
  - `components/SiteShell.tsx` (Baru)
- **Deskripsi & Kebutuhan:**
  Menerapkan identitas visual bertema bengkel modern teknologi tinggi (*Dark Automotive Tech*) di seluruh halaman website.
- **Rincian Perubahan & Penambahan:**
  - [x] Definisi Design Tokens:
    - Latar belakang: Deep Obsidian (`#080C14`), Slate Surfaces (`#0F172A`, `#1E293B`).
    - Aksen merek: Amber Gold (`#F59E0B`), Electric Blue (`#3B82F6`), Racing Orange.
    - Utilitas efek: Ambient glow (`glow-amber`, `glow-blue`), kustom scrollbar gelap.
  - [x] Komponen `GarageLogo` berbasis aset gambar resmi Garage 77 dengan proporsi responsif (`sm`, `md`, `lg`, `hero`).
  - [x] Header navigasi `SiteNav` dengan indikator rute aktif, efek blur latar, dan drawer navigasi mobile responsif dengan kunci scroll body.
  - [x] Footer informatif `SiteFooter` lengkap dengan rangkuman navigasi, disclaimer keselamatan darurat, dan copyright.

---

### [x] #ISSUE-05: Riwayat Diagnosa Lokal & Bagikan via WhatsApp
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `app/riwayat/page.tsx` (Diperbarui)
  - `components/ResultCard.tsx` (Diperbarui)
  - `components/DiagnosaApp.tsx` (Diperbarui)
- **Deskripsi & Kebutuhan:**
  Memungkinkan pengguna menyimpan riwayat keluhan motor secara lokal tanpa perlu membuat akun, serta membagikan estimasi ke mekanik bengkel.
- **Rincian Perubahan & Penambahan:**
  - [x] Penyimpanan otomatis ke `localStorage` saat AI selesai melakukan diagnosa.
  - [x] Halaman `/riwayat` untuk melihat kartu diagnosa lampau, filter berdasarkan tanggal, dan tombol hapus riwayat.
  - [x] Tombol **Bagikan ke WhatsApp** pada `ResultCard` yang meng-generate teks rangkuman kendala, estimasi harga sparepart, dan perkiraan biaya jasa siap kirim ke nomor bengkel langganan.

---

### [x] #ISSUE-06: Basis Data Jadwal Servis Berkala & Tabel Biaya Jasa Servis
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `knowledge/jadwal-servis.ts` (Baru)
  - `app/biaya/page.tsx` (Diperbarui)
  - `app/panduan/page.tsx` (Diperbarui)
- **Deskripsi & Kebutuhan:**
  Menyediakan transparansi acuan biaya jasa bengkel umum dan panduan kilometer servis berkala agar pemilik motor tidak awam terhadap estimasi tarif.
- **Rincian Perubahan & Penambahan:**
  - [x] Basis data kilometer berkala (1.000 km, 4.000 km, 8.000 km, 12.000 km, 24.000 km) untuk ganti oli mesin, oli gardan, filter udara, busi, dan v-belt/roller.
  - [x] Tabel komparasi tarif jasa servis (biaya jasa minimum vs maksimum di bengkel umum Indonesia).
  - [x] Panduan pengecekan mandiri (DIY) sebelum memutuskan pergi ke bengkel fisik.

---

### [x] #ISSUE-07: Standarisasi Rekomendasi Suku Cadang 3-Tier & Aturan Keamanan AI
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `prompts/diagnosa-system.md`
  - `lib/ai-config.ts`
  - `components/ResultCard.tsx`
- **Deskripsi & Kebutuhan:**
  Menjamin kepatuhan sistem kecerdasan buatan terhadap aturan proyek `AGENTS.md` perihal keselamatan pengguna dan transparansi suku cadang.
- **Rincian Perubahan & Penambahan:**
  - [x] Pembagian suku cadang ke dalam 3 tier wajib:
    1. **OEM / Original Pabrikan**
    2. **Aftermarket Berkualitas**
    3. **Racing / Performance**
  - [x] Pengurutan tampilan suku cadang dari harga tertinggi ke termurah.
  - [x] Validasi masalah kritis: isu sistem rem, kelistrikan utama, dan jalur bahan bakar selalu diberi peringatan darurat wajib ke bengkel fisik.
  - [x] Penyertaan tautan sumber pencarian web toko online aktual dan tanggal perolehan harga.

---

### [x] #ISSUE-08: Transformasi Tema Visual Pure Black × Racing Orange & Logo Baru Garage 77
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `app/globals.css` (Diperbarui)
  - `components/GarageLogo.tsx` (Diperbarui)
  - `components/SiteNav.tsx` (Diperbarui)
  - `components/SiteFooter.tsx` (Diperbarui)
  - `components/SiteShell.tsx` (Diperbarui)
  - `public/logo-garage77-new.png` (Aset Baru)
- **Deskripsi & Kebutuhan:**
  Mengubah tema warna global dari tema slate/amber sebelumnya menjadi Pure Black (`#000000`) dengan aksen Racing Orange (`#FF8C00`), diambil presisi dari warna angka "77" pada logo baru Garage 77.
- **Rincian Perubahan & Penambahan:**
  - [x] Menyimpan file logo baru `logo-garage77-new.png` ke folder `public/`.
  - [x] Memperbarui `GarageLogo.tsx` agar merender logo baru dengan highlight angka "77" warna oranye.
  - [x] Merevisi token warna global di `app/globals.css`:
    - `--color-bg-deep: #000000`
    - `--color-orange: #FF8C00` (Racing Orange)
    - `--color-orange-hot: #FF6B00`
    - `--color-border: #222222`
  - [x] Navbar: latar hitam pekat, badge oranye, active link underline oranye, tombol CTA `Mulai Diagnosa` oranye solid dengan shadow glow.
  - [x] Footer: latar `#050505`, border `#1a1a1a`, link hover oranye, dan tanda hak cipta Garage 77.

---

### [x] #ISSUE-09: Hero Banner Speed Demons Unleashed & Realtime Slider Motor Sport (CBR250RR)
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `components/RacingHero.tsx` (Baru)
  - `components/CheckeredFlag.tsx` (Baru)
  - `app/page.tsx` (Diperbarui)
  - `public/hero-bikes/*` (6 Aset Foto Motor Sport Riil)
- **Deskripsi & Kebutuhan:**
  Merombak landing page hero section sesuai referensi layout poster balap *Speed Demons Unleashed*: tata letak kiri hitam dengan tipografi tebal miring (italic condensed), aksen bendera start kotak-kotak (*checkered flag*), tombol balok oranye, panah chevron `>>>>`, dan panel foto diagonal miring di sebelah kanan yang menampilkan motor sport Honda CBR250RR serta bergeser otomatis secara *real-time*.
- **Rincian Perubahan & Penambahan:**
  - [x] Mengunduh aset foto resolusi tinggi motor sport ke `public/hero-bikes/`:
    - `cbr250rr-sp.jpg` (Honda CBR250RR SP 2023)
    - `cbr250rr-racing.jpg` (Honda CBR250RR ARRC AP250 Gerry Salim #31)
    - `ninja250-race.jpg` (Kawasaki Ninja 250)
    - `yamaha-r25.jpg` (Yamaha YZF-R25)
    - `suzuki-gsxr.jpg` (Suzuki GSX-R150)
    - `cbr250rr-red.jpg` (Honda CBR250RR Racing Red)
  - [x] Membuat komponen SVG `CheckeredFlag.tsx` untuk dekorasi lengkung bendera balap di pojok kiri atas dan bawah.
  - [x] Membuat komponen interaktif `RacingHero.tsx`:
    - Tata letak panel diagonal miring ganda (*slanted dual-panel*) dengan pembatas garis oranye menyala (*skewed orange slash*).
    - Slider otomatis berganti slide setiap 4,5 detik (*real-time auto-rotation*) dilengkapi bar kemajuan telemetri oranye (*telemetry progress bar*).
    - Menampilkan panel utama motor aktif (spesifikasi mesin, tenaga, deskripsi fitur) dan panel kedua untuk cuplikan (*preview*) motor selanjutnya.
    - Tab pemilih motor interaktif (`01 HONDA`, `02 HONDA`, `03 KAWASAKI`, `04 YAMAHA`, `05 SUZUKI`) dan tombol panah navigasi.
    - Efek jeda otomatis (*pause on hover*) saat kursor berada di atas area motor.
  - [x] Merender tombol balok oranye `MULAI DIAGNOSA` dan URL `www.garage77.id` berdampingan dengan 4 panah chevron oranye `>>>>`.
  - [x] Mengintegrasikan `RacingHero` ke dalam [app/page.tsx](file:///c:/PROJECT/motor-diagnosa/app/page.tsx) dengan baris statistik ringkas (*stats strip*) di bawahnya.

---

### [x] #ISSUE-10: Refinement Hero Section: Zero-Image Clean Layout & Konsol Cepat AI
- **Status:** `CLOSED (RESOLVED)`
- **Target File:**
  - `components/HeroSection.tsx` (Baru)
  - `app/page.tsx` (Diperbarui)
- **Deskripsi & Kebutuhan:**
  Menghapus slider gambar motor pada bagian hero untuk menghilangkan kesan visual yang ramai/padat (*cluttered*), dan merapikan tata letak (*layout*) menjadi desain minimalis modern bergaya DriveX dengan Konsol Diagnosa Cepat (*Quick AI Diagnostic Console*) interaktif tanpa gambar.
- **Rincian Perubahan & Penambahan:**
  - [x] Menghilangkan komponen slider gambar motor, tab motor, dan panel foto miring dari hero section.
  - [x] Memperbaiki proporsi kolom kiri dengan tipografi tegas: `Diagnosa Keluhan Motor Anda.` lengkap dengan titik aksen oranye dan 3 poin pilar keunggulan (`3 Langkah`, `Tanpa Login`, `Part 3-Tier`).
  - [x] Merancang konsol pencarian cepat interaktif di kolom kanan (100% UI murni tanpa gambar):
    - Selektor cepat merek motor (Honda, Yamaha, Kawasaki, Suzuki) dengan logo SVG.
    - Input pencarian kendala instan dengan tombol submit oranye.
    - Tag keluhan cepat (*quick chips*): `CVT gredek saat tarikan awal`, `Mesin susah hidup pagi hari`, `Rem bunyi berdecit tajam`, `Tarikan gas berat & ngempos`.
  - [x] Merapikan tata letak baris statistik horizontal dan bagian keluhan populer di bawah hero agar transisi halaman mengalir seimbang dan elegan.

---

*Catatan: Seluruh issue di atas telah diverifikasi dengan build sukses (`npm run build`) dan pengujian visual di peramban.*



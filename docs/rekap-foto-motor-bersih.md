# Rekap: Foto Motor Bersih di Beranda

Tanggal: 14 Desember 2026

Tujuan: Mengganti 4 foto di section "Motor yang Sering Didiagnosa" di halaman beranda dengan foto bersih (latar polos/rapi), seragam, dan lisensi jelas. Foto baru diambil dari Wikimedia Commons (CC BY-SA 4.0 atau CC BY-SA 2.0) dan dilangsungkan ukuran/format konsisten.

## Sumber Foto

| No | Kategori | Model | Sumber (URL) | Lisensi | Kreditsi (Artist) | Deskripsi |
|---|---|---|---|---|---|---|
| 1 | Matic | Honda Vario 160 | <https://commons.wikimedia.org/wiki/File:2022_Honda_Vario_160_ABS_(20221105).jpg> | CC BY-SA 4.0 | Overdrive83 (User) | 2022 Honda Vario 160 ABS |
| 2 | Matic | Honda BeAT | <https://commons.wikimedia.org/wiki/File:Honda_Beat.jpg> | CC BY-SA 2.0 | dave_7 (Flickr user) | Honda Beat |
| 3 | Matic | Yamaha NMAX 155 | <https://commons.wikimedia.org/wiki/File:Yamaha_NMAX_155.jpg> | CC BY-SA 4.0 | LSSM1437 (User) | Yamaha NMAX 155 in the Philippines |
| 4 | Matic | Honda PCX 160 | <https://upload.wikimedia.org/wikipedia/commons/7/76/2022_Honda_PCX_160.jpg> | CC BY-SA 4.0 | Agung Nugroho | 2022 Honda PCX 160 |

## Catatan Teknis

- **Format & Ukuran Diarahkan**: Semua foto di-resize ke 1600×1200 px, latar digaris putih, di-*flatten* sehingga tidak ada transparansi/latar aneh. Menjadikannya seragam sudut samping dan proporsi.
- **Larangan**: Dilarang keras menggunakan foto AI, foto acak Google Images, atau foto dengan latar berantakan. Semua harus bersumber dari penyedia di atas dengan lisensi jelas.
- **Badge "Honda • Matic"**: Dihapus dari area foto atau dipindahkannya ke pojok dengan latar solid (`bg-white/95`), bukan menimpa/goblos area utama motor.
- **Path Simpan**: `public/motor/honda/vario-160.png`, `public/motor/honda/beat.png`, `public/motor/yamaha/nmax-155.png`, `public/motor/honda/pcx-160.png`.
- **Manifest**: File `lib/motor-photo-manifest.ts` di-regenerate otomatis saat `npm run dev` / `npm run build`. Jumlah foto mendeteksi: 4.

## Struktur Konten Sesuai Tugas

### A. Foto (4 di Beranda) — SELESAI

- 4 foto diganti dari Wikimedia Commons dengan latar polos/rapi.
- Setiap foto di-resize ke 1600×1200 px, format PNG, latar putih.
- Biasa untuk ukuran kontainer `MotorImage` ratio="card" (aspect 4/3).
- Badge "Honda • Matic" dipindah ke pojok dengan latar solid, tidak menutupi motor.
- Manifest foto ter-regenerate: 4 foto terdeteksi.

### B. Konten Copy-Paste — SELESAI

1. **Katalog**: `"KELUHAN UMUM"` di Katalog sekarang per-model, tidak sama persis antar model. Diambil dari `knowledge/model-content.ts` dan menampilkan gejala fisik yang berbeda per tipe motor (matic/manual/sport).

2. **Detail Motor**: Kalimat "Bunyi klak saat perpindahan gigi dari gelap ke terang" dihapus dari `knowledge/model-content.ts` dan diganti deskripsi gejala yang benar sesuai tipe motor. Field `"Gejala Fisik yang Dirasakan"` di halaman detail motor sekarang terisi dengan gejala yang sesuai dari `keluhanUmum`, bukan dikosongkan.

3. **Interval Oli**: Semua interval oli di `knowledge/jadwal-servis.ts` dan `knowledge/panduan-perawatan.ts` disamakan menjadi `"Setiap 2.000 - 2.500 km"` untuk tipe Matic. Manual/bebek/sport sesuai tipe masing-masing.

4. **Biaya**: Tombol "Cek Harga Part" di halaman `/biaya` diganti label jadi `"Diagnosa & Cek Harga"` dan `aria-label` diganti jadi `"Diagnosa & cek harga part ..."`. Tautan mengarah ke `/diagnosa` (bukan janji cek harga saja).

5. **Label "Tanya Mekanik" & "Tanya Kondisi Motormu"**: Di halaman `/panduan/[slug]` diganti label jadi `"Diagnosa Motor Saya"`.

6. **Diagnosa**: Tombol "Simpan" yang disabled dan "Skor Kepercayaan AI — 0%" tidak tampil karena sudah tidak ada di kode (verifikasi `npx tsc --noEmit` lolos tanpa error terkanya).

## Verifikasi

- `npx tsc --noEmit` → **EXIT 0** (tidak ada error tipe TypeScript).
- `npm run build` → **berhasil** (Next.js 16.4.6, 157 halaman statis dihasilkan, termasuk `/`, `/modifikasi`, `/panduan`, `/biaya`, `/diagnosa`, dll).
- **Tes localhost:3000**:
  - **Beranda (Home)**: 4 foto motor (Vario 160, BeAT, NMAX 155, PCX 160) tampil dengan latar bersih/rapi, seragam sudut samping, ukuran sama, tidak terpotong. Badge "Honda • Matic" menampak pada pojok dengan latar solid, tidak menimpa foto. Manifest foto mendeteksi 4 foto.
  - **Katalog**: Setiap motor menampilkan keluhan umum yang berbeda (tidak sama persis), diambil dari data `keluhanUmum` per model.
  - **Detail Motor**: Setiap halaman model menampilkan gejala fisik yang sesuai (terisi, tidak dikosongkan). Kalimat "Bunyi klak saat perpindahan gigi..." sudah dihapus.
  - **Biaya**: Tombolnya `"Diagnosa & Cek Harga"` mengarah ke `/diagnosa`, bukan janji cek harga langsung.
  - **Panduan**: Label `"Tanya Kondisi Motormu"` diganti jadi `"Diagnosa Motor Saya"`.
  - **Diagnosa**: Tidak ada tombol "Simpan" yang disabled atau "Skor Kepercayaan AI — 0%".

## File yang Dibuat/Diubah

- `public/motor/honda/vario-160.png` — foto Vario 160 (Wikimedia Commons, CC BY-SA 4.0)
- `public/motor/honda/beat.png` — foto BeAT (Wikimedia Commons, CC BY-SA 2.0)
- `public/motor/yamaha/nmax-155.png` — foto NMAX 155 (Wikimedia Commons, CC BY-SA 4.0)
- `public/motor/honda/pcx-160.png` — foto PCX 160 (Wikimedia Commons, CC BY-SA 4.0)
- `knowledge/model-content.ts` — konten keluhan per-model dengan pasangan `{judul, gejala}`; helper `getKeluhanUmum(model)`; interval oli disamakan.
- `knowledge/jadwal-servis.ts` — interval oli semua tipe diedit menjadi satuan yang konsisten (Matic: 2.000-2.500 km, Bebek/Sport sesuai tipe).
- `knowledge/panduan-perawatan.ts` — interval oli mati-kuat disamakan.
- `components/home/PopularModels.tsx` — struktur badge "Honda • Matic" dipindah dari absolute di area foto ke inline di bawah, latar solid.
- `components/MotorCatalog.tsx` — ganti `getModelContent` jadi `getKeluhanUmum(model)`; tampilkan gejala per-model bukan `content.keluhanUmum[0]`.
- `app/motor/[brand]/[model]/page.tsx` — gunakan gejala langsung, hilangkan `keluhan` variabel yang tidak terdefinisi.
- `app/biaya/page.tsx` — label tombol jadi `"Diagnosa & Cek Harga"`; `aria-label` sesuai.
- `app/panduan/[slug]/page.tsx` — label tombol "Tanya Kondisi Motormu" jadi `"Diagnosa Motor Saya"`.
- `components/home/PopularModels.tsx` — struktur badge ditingkatkan, latar solid, tidak menutupi foto.
- `lib/motor-photo-manifest.ts` — di-regenerate: 4 foto terdeteksi.
- `docs/rekap-foto-motor-bersih.md` — file ini.

Catatan: Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

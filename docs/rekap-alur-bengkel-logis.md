# Rekap — Alur Setelah Diagnosa yang Logis

## File yang Dibuat

1. `lib/dealer-links.ts`
   - Fungsi `getDealerSearch(motor)` untuk membuat tautan pencarian Google Maps sesuai merek:
     - Honda → `AHASS terdekat`
     - Yamaha → `Yamaha dealer terdekat`
     - Suzuki → `Suzuki dealer terdekat`
     - Kawasaki → `Kawasaki dealer terdekat`
     - Merek lain → `dealer motor resmi terdekat`
   - Tidak menyimpan daftar bengkel apa pun.

2. `components/NextStepsBox.tsx`
   - Kotak "Habis ini ngapain?" dengan 3 langkah bernomor berbahasa sederhana.
   - Tombol oranye **Unduh Hasil Diagnosa** (memakai fungsi cetak/simpan yang sudah ada).
   - Tombol putih **Cari Bengkel Resmi Terdekat** (membuka Google Maps di tab baru).

## File yang Diubah

1. `components/DiagnosaResultCard.tsx`
   - Menambahkan kotak "Habis ini ngapain?" + 2 tombol di atas tombol aksi.
   - Tombol WhatsApp tetap ada dengan label **Konsul Mekanik**.
   - Tombol cetak lama digantikan tombol oranye "Unduh Hasil Diagnosa".
   - Teks "bengkel resmi/rekanan" diubah menjadi "bengkel resmi".
   - Properti baru `showNextSteps` agar kotak tidak tampil ganda saat dipakai di Riwayat.

2. `app/riwayat/page.tsx`
   - Kotak "Habis ini ngapain?" ditambahkan pada rincian tiap kartu riwayat, dengan tombol unduh yang mencetak nota riwayat tersebut.
   - Tombol "Cari Bengkel Rekanan GARAGE77" diganti menjadi **Cari Bengkel Resmi Terdekat** (Google Maps sesuai merek pada riwayat terbaru).
   - Tombol **Konsul Mekanik** tetap ada.

3. `app/tentang/page.tsx`
   - Menghapus seluruh bagian "Bengkel Rekanan & Operasional" (Jakarta: Jl. Otista Raya & Palmerah; Bandung: Jl. Pungkur & Cicaheum; jam operasional).
   - Menghapus data `BENGKEL` dan memperbarui deskripsi metadata.
   - Blok batasan diagnosa & CTA "Mulai Diagnosa" tetap ada.

4. `components/home/HomeFooter.tsx`
   - Kolom "Bengkel Rekanan & Operasional" diganti menjadi kolom "Layanan" berisi tautan Diagnosa, Katalog, Panduan, dan Biaya.
   - Teks "mekanik bengkel rekanan" diubah menjadi "mekanik langganan atau teman mekanikmu".
   - Tautan WhatsApp Bantuan tetap ada.

5. `components/DiagnosaApp.tsx`
   - Menghapus banner "Mau servis bergaransi di Bengkel Rekanan GARAGE77?" beserta ikon pin yang tidak terpakai.
   - Logika diagnosa tidak diubah.

## Hasil Verifikasi

- `npx tsc --noEmit` → **EXIT 0**.
- `npm run build` → **berhasil** (157 halaman, tanpa error).
- Pencarian teks "Bengkel Rekanan", "Otista", "Palmerah", "Pungkur", dan "Cicaheum" di seluruh file `.tsx`/`.ts` → **tidak ada lagi**.
- Tidak menambah login, daftar bengkel, booking, atau telepon.

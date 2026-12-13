# Rekap: Hapus Fitur Palsu & Tombol Mati

Tanggal: 14 Desember 2026

Membersihkan elemen UI yang terlihat bisa dipakai tetapi sebenarnya tidak berfungsi.

## File yang Diubah

1. `app/tentang/page.tsx`
   - Chip langkah 2 diganti dari "Bisa upload rekaman audio/suara" menjadi
     "Tulis keluhan dengan bahasa sehari-hari".

2. `components/DiagnosaApp.tsx`
   - Menghapus tombol "Rekam suara — Segera hadir" dan "Lampirkan foto — Segera hadir"
     di area input chat.
   - Menghapus komponen ikon `MicIcon` dan `PaperclipIcon` yang jadi tidak terpakai.

3. `components/home/HomeFooter.tsx`
   - Menghapus tombol "WhatsApp Bantuan" yang mengarah ke `wa.me` tanpa nomor
     tujuan. Akan dikembalikan setelah nomor WhatsApp resmi tersedia.
   - Teks bantuan diarahkan ke bengkel terdekat untuk pemeriksaan langsung.

4. `components/home/HomeNav.tsx`
   - Menghapus ikon profil (orang) yang mengarah ke `/tentang` karena menyesatkan.
   - Tombol "Mulai Diagnosa" tetap dipertahankan.

## Tidak Diubah

Safety Engine, rate limit, pencarian harga, Supabase, `prompts/chat.md`,
`lib/affiliate-links.ts`, `.env.local`/kunci API, dan alur diagnosa.

## Hasil Verifikasi

- `npx tsc --noEmit` → lolos, tidak ada error tipe.
- `npm run build` → berhasil (Next.js 16.4.6, 157 halaman statis dihasilkan).

Catatan: tautan `wa.me` lain di `components/ResultCard.tsx`,
`components/DiagnosaResultCard.tsx`, dan `app/riwayat/page.tsx` adalah tombol
berbagi teks (share), bukan kanal bantuan, sehingga tetap dibiarkan.

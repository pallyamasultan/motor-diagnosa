# Rekap: Modifikasi Instan & Lengkap

Tanggal: 14 Desember 2026

Merombak halaman Modifikasi dan alur AI modifikasi agar langsung menjawab,
lengkap dengan pilihan part, harga toko asli, link produk, dan pertanyaan
penutup soal budget/urutan.

## File yang Diubah

1. `prompts/chat.md`
   - Menambahkan bagian **Mode Modifikasi Instan**: jawab langsung dengan
     `jenis: "hasil"` pada giliran pertama, tanpa gerbang klarifikasi
     standar/racing.
   - Aturan memahami pertanyaan bebas (bukan pencocokan kata kunci kaku).
   - Aturan motor apa pun: 140 model katalog maupun di luar katalog; jika tidak
     dikenal, tetap bantu secara umum dan maksimal tanya 1 hal.
   - Kesadaran tipe motor: matic → CVT/roller/per CVT/kampas ganda/arm (tanpa
     kopling manual); manual/kopling → kopling/gigi/rantai (tanpa CVT); sport →
     fairing/swingarm.
   - Setiap part yang disebut wajib jadi grup dengan 2–3 pilihan termurah →
     termahal, nama + merk, fungsi, performa, keawetan, dan cocok buat siapa.
   - Larangan mengarang harga/link; jika tidak ketemu, nyatakan jujur.
   - Pertanyaan penutup satu kalimat: budget + urutan termurah/termahal.
   - Aturan klarifikasi lama dipersempit khusus mode perbaikan agar alur
     diagnosa perbaikan tidak berubah.

2. `app/api/chat/route.ts`
   - Skema output `hasilSchema` menambah field opsional
     `pertanyaan_lanjutan` (budget + preferensi urutan).
   - Urutan tampil: default termurah → termahal; jika pengguna meminta yang
     termahal dulu, urutan dibalik tanpa mengubah data.
   - Respons ikut mengirim `pertanyaan_lanjutan`.

3. `app/modifikasi/page.tsx`
   - Menampilkan 14 kategori lengkap, masing-masing dengan daftar part:
     Kirian/CVT, Kaki-kaki, Pengereman, Suspensi, Knalpot, Mesin/Bore-up,
     Kelistrikan, Body & Tampilan, Lampu, Jok & Kenyamanan, Baut & Detail, Ban,
     Oli & Pelumas, Kopling & Transmisi Manual.
   - Setiap kategori dapat diklik dan membuka `/diagnosa` dengan pertanyaan
     modifikasi yang sudah terisi.
   - Peringatan tampil jelas: "Part racing bisa menghilangkan garansi pabrik dan
     wajib pasang di bengkel."

4. `components/DiagnosaResultCard.tsx`
   - Menampilkan kotak "Langkah berikutnya" berisi `pertanyaan_lanjutan`
     (budget dan urutan) setelah daftar part dan total budget.
   - Label harga kosong diubah menjadi "Tidak ketemu" agar jujur saat
     pencarian toko tidak menemukan harga.

## Tidak Diubah

Safety Engine, rate limit, pencarian harga (`lib/search.ts`), Supabase,
`lib/affiliate-links.ts`, `.env.local` / kunci API, dan alur diagnosa perbaikan.

## Hasil Verifikasi

- `npx tsc --noEmit` → EXIT 0 (tidak ada error tipe).
- `npm run build` → berhasil (Next.js 16.4.6, 157 halaman statis dihasilkan,
  termasuk `/modifikasi`).
- Tes localhost:3000 (server dev yang sudah berjalan) dengan pertanyaan bebas:
  motor Honda Vario 160, "mau ganti roller CVT biar tarikan lebih enteng",
  budget belum ditentukan, `askCount: 0`.
  - Respons langsung `jenis: "hasil"`, `mode: "modifikasi"` (tanpa klarifikasi).
  - 3 pilihan Roller CVT dari termurah ke termahal, masing-masing dengan nama +
    merk, fungsi, performa, keawetan, dan kecocokan.
  - Harga terisi dari pencarian toko (Rp 53.000–228.000) dengan tanggal dan URL
    sumber.
  - `pertanyaan_lanjutan` berisi pertanyaan budget dan urutan.
- Halaman `/modifikasi`: 14 kartu kategori tampil (28 kemunculan teks CTA di
  HTML + payload RSC) dan peringatan garansi/bengkel ditemukan.

Catatan: tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

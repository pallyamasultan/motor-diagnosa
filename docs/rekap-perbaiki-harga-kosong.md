# Rekap: Perbaikan Pencarian Harga Sparepart Kosong

**Tanggal:** 27 November 2026  
**Branch:** master

---

## File yang Diubah / Dibuat

| File | Aksi | Keterangan |
|---|---|---|
| `lib/search.ts` | ✏️ Dimodifikasi | Multi-varian query bertahap, sinonim part, fallback regex di level ekstraksi, serta tidak menyimpan cache bernilai NULL ke Supabase |
| `docs/rekap-perbaiki-harga-kosong.md` | 🆕 Dibuat | Dokumen rekap perubahan dan hasil verifikasi ini |

---

## Ringkasan Perubahan (`lib/search.ts`)

1. **Multi-varian query bertahap (`buildQueryVariants` & `searchPartWithVariants`)**:
   - Setiap part yang belum ada di cache dicari hingga 3–4 varian query secara berurutan (mulai dari query spesifik motor singkat, sinonim/merek motor, umum `"motor harga"`, hingga fallback tanpa nama motor `"{nama_part} harga"`).
   - Pencarian berhenti lebih cepat begitu varian pertama sudah menghasilkan snippet yang mengandung angka harga (`Rp`), sehingga kuota Tavily tetap hemat.
   - **Khusus Aki / Accu**: kode spesifik seperti `GTZ5S` / `GTZ6V` dan tanda kurung dibersihkan oleh `cleanPartName()` sehingga query awal langsung memakai `"aki motor {shortMotor} harga"`.
   - **Khusus Flasher / Sein**: ditambahkan varian `"flasher sein {shortMotor} harga"`, `"relay sein {brandModel} harga"`, `"flasher lampu sein motor harga"`, dan `"flasher sein harga"`.
   - **Nama motor panjang** (seperti `"Honda Vario 110 / 125 / 150"`) disederhanakan via `simplifyMotorName()` agar query tidak terlalu sempit.

2. **Tidak menyimpan hasil NULL ke Supabase**:
   - Jika semua upaya pencarian & ekstraksi tetap menghasilkan `null`, `upsertCachedPrice` tidak dipanggil — part dibiarkan tidak ter-cache agar percobaan berikutnya langsung mencari ulang.
   - Baris cache lama di Supabase yang sudah terlanjur bernilai `harga_min: null` dan `harga_max: null` otomatis dianggap sebagai cache miss saat dibaca, sehingga langsung memicu pencarian ulang.

3. **Fallback regex lebih tangguh**:
   - Mendukung format `Rp 15.000`, `Rp15.000`, `Rp 15,000`, maupun `IDR 15.000`.
   - Jika Gemini mengembalikan `null` padahal snippet Tavily mengandung angka `Rp`, `geminiExtractBatch()` otomatis memakai hasil `extractPriceByRegex()` sebagai jaring pengaman.

4. **Konfigurasi yang tetap dipertahankan**:
   - Alur cache Supabase (`getCachedPrice`, `upsertCachedPrice`) dan skema tabel `price_snapshots` tidak diubah.
   - Timeout Gemini tetap `60_000` ms (60 detik) dan ukuran mini-batch tetap `3` part per panggilan.
   - Model Gemini dan `.env.local` tidak diubah.

---

## Hasil Build & Tes

### TypeScript Check
- `npx tsc --noEmit` → **`TSC_EXIT: 0`** (tanpa error TypeScript).

### Tes Manual (`POST http://localhost:3000/api/chat`, `askCount: 2`)

1. **Tes 1 — Honda Vario 110 / 125 / 150 (5 keluhan)**:
   - Input: `"motor susah hidup pagi hari, tarikan terasa berat, rem bunyi saat diinjak, lampu sein tidak menyala, suara dengung di mesin"`
   - Hasil part yang dikembalikan:
     - `Aki (Battery)` [standar] → `Rp 327.000 – Rp 327.000`
     - `V-Belt dan Roller` [standar] → `Rp 135.000 – Rp 181.000`
     - `Busi` [standar] → `Rp 25.900 – Rp 150.000`
     - `Kampas Rem` [standar] → `Rp 62.999 – Rp 130.000`
   - Semua part memiliki estimasi harga dan tautan sumber.

2. **Tes 2 — Honda Vario 110 / 125 / 150 (motor ngebul / piston / turun mesin)**:
   - Input: `"knalpot keluar asap putih tipis terus menerus waktu digas, oli mesin cepat berkurang, curiga perlu ganti piston atau turun mesin"`
   - Hasil part yang dikembalikan:
     - `Piston Kit (Piston & Ring)` [standar] → `Rp 60.000 – Rp 142.290`
     - `Oli Mesin` [standar] → `Rp 35.000 – Rp 55.000`
     - `Seal Klep` [standar] → `Rp 13.000 – Rp 13.130`
   - Semua part memiliki estimasi harga dan tautan sumber.

---

## Yang Masih Pending / Manual

- [ ] Jika ingin menguji langsung part `Flasher Sein` secara terisolasi di UI `/diagnosa`, kirim keluhan khusus lampu sein mati pada Vario untuk memastikan UI menampilkan harganya dengan benar.
- [ ] Bersihkan baris lama bernilai `NULL` di tabel Supabase `price_snapshots` bila diinginkan (opsional, karena kode sekarang sudah menganggap baris `NULL` sebagai cache miss dan akan menimpanya saat harga ditemukan).
- [ ] Commit dan push perubahan (`lib/search.ts` dan `docs/rekap-perbaiki-harga-kosong.md`) ke repository GitHub.

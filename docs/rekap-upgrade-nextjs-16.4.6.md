# Rekap: Upgrade Next.js ke 16.4.6

Tanggal: 29 November 2026

## Versi Sebelum / Sesudah

| Paket | Sebelum | Sesudah |
| --- | --- | --- |
| `next` | 16.4.0 | **16.4.6** |
| `@next/env` | 16.4.0 | 16.4.6 |
| `@next/swc-*` | 16.4.0 | 16.4.6 |
| `react` | 19.3.0 | 19.3.0 (tidak berubah) |
| `react-dom` | 19.3.0 | 19.3.0 (tidak berubah) |

## File yang Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `package.json` | Diubah | `next` dari `^16.4.0` menjadi `^16.4.6`. |
| `package-lock.json` | Diubah | Resolusi `next`, `@next/env`, dan `@next/swc-*` ke 16.4.6. |
| `docs/rekap-upgrade-nextjs-16.4.6.md` | Baru | Rekap pekerjaan ini. |

Tidak ada perubahan kode aplikasi. Safety Engine, rate limit, pencarian harga,
Supabase, pencarian katalog, gambar, carousel, dan `.env.local` / kunci API
tidak disentuh.

## Ringkasan Perubahan

- Menjalankan `npm install next@16.4.6`.
- Hanya paket Next.js dan paket `@next/*` yang ikut naik. React dan React DOM
  tetap di versi 19.3.0 karena sudah memenuhi peer dependency.
- Tidak ada dependency lain yang perlu diubah untuk upgrade ini.
- Build tidak lagi menampilkan peringatan keamanan versi Next.js.

## Hasil Build & Test

1. **Type check**
   ```
   npx tsc --noEmit
   EXIT=0
   ```

2. **Tes Safety Engine**
   ```
   npx tsx --test safety.test.ts
   tests 99
   pass  99
   fail  0
   ```

3. **Production build**
   ```
   npm run build
   ```
   - Next.js 16.4.6 (Turbopack)
   - Kompilasi berhasil.
   - TypeScript selesai tanpa error.
   - 151 halaman statis berhasil dibuat (termasuk 140 halaman model).
   - Tidak ada peringatan keamanan versi Next.js seperti pada 16.4.0.

## Catatan

- `npm audit` masih melaporkan 2 temuan high di luar cakupan upgrade ini:
  `undici` (transitive) dan `zod` 4.6.5. Keduanya tidak diubah karena tugas ini
  hanya untuk upgrade Next.js.
- Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

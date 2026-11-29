# Rekap: Tombol Beli Affiliate di Hasil Diagnosa (Fase 1)

Tanggal: 29 November 2026

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `lib/affiliate-links.ts` | Baru | Sumber tunggal tautan affiliate: etalase umum, daftar tautan langsung, dan fungsi pencocokan. |
| `components/ResultCard.tsx` | Diubah | Menambahkan tombol "Beli" dan catatan affiliate di setiap kartu sparepart. |
| `docs/rekap-tombol-beli-affiliate.md` | Baru | Rekap pekerjaan ini. |

Tidak ada perubahan pada Safety Engine, rate limit, pencarian harga, Supabase,
pencarian katalog, gambar, carousel, maupun `.env.local` / kunci API.

## Ringkasan Perubahan

### 1. `lib/affiliate-links.ts`

- `AFFILIATE_SHOWCASE_URL` = `https://lynk.id/pallyama_sultan` — etalase umum
  yang dipakai sebagai fallback untuk semua part.
- `AFFILIATE_LINKS` — daftar tautan langsung per part. Saat ini **kosong**;
  strukturnya sudah siap diisi manual:

  ```ts
  { keywords: ["busi"], url: "https://..." }
  ```

  Pencocokan memakai `includes` tanpa membedakan huruf besar/kecil, sehingga
  "Busi", "busi NGK", dan "busi iridium" sama-sama cocok.
- `getAffiliateLink(namaPart)` — mengembalikan tautan langsung jika ada,
  atau `AFFILIATE_SHOWCASE_URL` jika tidak.
- `hasDirectAffiliateLink(namaPart)` dan `getAffiliateLabel(namaPart)` —
  membantu UI memilih label yang tepat.
- AI tidak pernah membuat tautan sendiri; tautan hanya berasal dari file ini.

### 2. `components/ResultCard.tsx`

- Setiap kartu sparepart kini punya tombol di bawah rincian harga/jasa:
  - Tautan langsung → label **"Beli di Toko"**.
  - Fallback etalase → label **"Lihat di Etalase"**.
- Tombol membuka tautan di tab baru (`target="_blank"`,
  `rel="sponsored noopener noreferrer"`).
- Di bawah tombol ada catatan kecil:
  **"Link affiliate — harga buat kamu tetap sama."**
- Tombol tetap muncul meskipun harga part belum ditemukan.

## Hasil Build & Test

1. **Type check**

   ```
   npx tsc --noEmit
   EXIT=0
   ```

2. **Production build**

   ```
   npm run build
   ```

   - Next.js 16.4.6 (Turbopack)
   - Kompilasi berhasil, TypeScript selesai tanpa error.
   - 151 halaman statis berhasil dibuat (termasuk 140 halaman model).

3. **Cek fungsi**

   ```
   AFFILIATE_SHOWCASE_URL = https://lynk.id/pallyama_sultan
   jumlah tautan langsung = 0
   getAffiliateLink("Busi Standar") = https://lynk.id/pallyama_sultan
   getAffiliateLabel("Busi Standar") = "Lihat di Etalase"
   ```

4. **Tes browser (Chrome headless + CDP)**

   Skenario: diagnosa Honda Vario 110 / 125 / 150 dengan 6 keluhan
   (CVT gredek, filter udara kotor, busi lemah, oli waktunya ganti,
   lampu sein mati, aki lemah).

   Hasil:

   - 5 kartu sparepart, **5 tombol Beli**, semuanya ada di kartu masing-masing.
   - Semua tombol memakai label **"Lihat di Etalase"** karena
     `AFFILIATE_LINKS` masih kosong.
   - Semua tombol mengarah ke `https://lynk.id/pallyama_sultan` dengan
     `target="_blank"` dan `rel="sponsored noopener noreferrer"`.
   - Catatan "Link affiliate — harga buat kamu tetap sama." muncul 5 kali.
   - Klik tombol pertama berhasil membuka tab baru dengan URL
     `https://lynk.id/pallyama_sultan`.

## Cara Menambah Tautan Langsung Nanti

Isi `AFFILIATE_LINKS` di `lib/affiliate-links.ts`, misalnya:

```ts
export const AFFILIATE_LINKS: AffiliateLink[] = [
  { keywords: ["busi"], url: "https://tautan-produk-busi" },
  { keywords: ["oli"], url: "https://tautan-produk-oli" },
  { keywords: ["aki", "accu"], url: "https://tautan-produk-aki" },
];
```

Setelah diisi, part yang cocok otomatis memakai label "Beli di Toko" dan
mengarah ke tautan langsung. Tidak ada perubahan lain yang diperlukan.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

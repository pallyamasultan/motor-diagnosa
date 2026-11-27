npm# Rekap: Perbaikan Timeout Harga & Menu Beranda

**Tanggal:** 27 November 2026  
**Branch:** master

---

## File yang Diubah

| File                     | Aksi             | Keterangan                                         |
| ------------------------ | ---------------- | -------------------------------------------------- |
| `lib/search.ts`          | ✏️ Ditulis ulang | Perbaikan timeout, batching, retry, regex fallback |
| `components/SiteNav.tsx` | ✏️ Dimodifikasi  | Tambah entri "00 Beranda" di array LINKS           |

---

## Bagian 1 — Perbaikan Timeout Ekstraksi Harga (`lib/search.ts`)

### Masalah yang ditemukan

Log terminal menunjukkan:

```
[search] Batch Gemini extraction failed: TimeoutError — The operation was aborted due to timeout
POST /api/chat 200 in 41s
```

Semua harga sparepart (Busi Standar, Kampas Rem Depan, V-Belt & Roller Set untuk Honda Vario) muncul sebagai "Belum ditemukan". Tabel Supabase `price_snapshots` tetap kosong.

**Akar masalah:**

- `AbortSignal.timeout(20000)` — 20 detik terlalu singkat untuk batch Gemini dengan 3 part × 5 snippet panjang.
- Ketika timeout, seluruh `catch` mengisi semua part dengan `null` sekaligus.
- Tidak ada mekanisme retry atau fallback.

### Perubahan yang dilakukan

| Parameter                 | Sebelum                 | Sesudah                                 |
| ------------------------- | ----------------------- | --------------------------------------- |
| Timeout Gemini            | 20 detik                | **60 detik**                            |
| `max_results` Tavily      | 5                       | **3** (hemat token)                     |
| Panjang snippet per hasil | tidak dibatasi          | **500 karakter**                        |
| Part per panggilan Gemini | semua sekaligus         | **≤ 3 (mini-batch)**                    |
| Retry                     | tidak ada               | **1× retry** (1-per-1 jika batch gagal) |
| Fallback gagal total      | null semua              | **regex Rp dari snippet**               |
| Isolasi kegagalan         | semua null jika 1 gagal | **per-part independen**                 |

### Alur baru (ringkas)

```
Supabase cache hit? → pakai cache
       ↓ (miss)
Tavily search paralel (3 hasil, snippet 500 kar)
       ↓
Gemini batch ≤ 3 part, timeout 60 s
  ├─ OK → upsert Supabase per-part
  └─ Timeout → retry 1-per-1, timeout 60 s
                ├─ OK → upsert Supabase
                └─ Timeout → regex Rp dari snippet → upsert Supabase
```

### Fungsi baru yang ditambahkan

| Fungsi                                   | Tujuan                                                      |
| ---------------------------------------- | ----------------------------------------------------------- |
| `extractPriceByRegex(snippets, url)`     | Ekstrak angka Rp dari teks mentah (filter 1.000–50.000.000) |
| `geminiExtractBatch(partEntries, motor)` | Satu panggilan Gemini untuk ≤ 3 part, throws kalau gagal    |
| `extractWithRetry(partEntries, motor)`   | Wrapper retry + regex fallback, tidak pernah throw          |

> [!NOTE]
> Regex fallback hanya mengambil angka yang **benar-benar ada di snippet Tavily** — tidak mengarang harga. Filter nilai 1.000–50.000.000 untuk menyaring noise non-harga.

---

## Bagian 2 — Tambah Menu Beranda di Navigasi Atas (`components/SiteNav.tsx`)

### Masalah yang ditemukan

Menu navigasi atas hanya menampilkan `01 DIAGNOSA` s.d. `07 TENTANG`. Tidak ada link ke Beranda (`/`). Satu-satunya cara kembali ke halaman utama adalah klik logo GARAGE77 — tidak intuitif untuk pengguna awam.

### Perubahan yang dilakukan

Tambah satu entri di awal array `LINKS`:

```ts
// Sebelum
const LINKS = [
  { href: "/diagnosa",   label: "Diagnosa",   nomor: "01" },
  ...
];

// Sesudah
const LINKS = [
  { href: "/",           label: "Beranda",    nomor: "00" },  // ← baru
  { href: "/diagnosa",   label: "Diagnosa",   nomor: "01" },
  ...
];
```

- Fungsi `isActive` sudah menangani `href === "/"` dengan tepat: hanya aktif saat `pathname === "/"` (bukan prefix match).
- Menu Beranda muncul di **desktop nav** dan **mobile fullscreen nav** — keduanya di-render dari array `LINKS` yang sama.
- Logo GARAGE77 tetap sebagai link ke `/` (tidak diubah).
- Tombol Beranda di halaman Diagnosa (`DiagnosaApp.tsx` baris 82) sudah benar ke `"/"` — tidak perlu diubah.

---

## Hasil Build

```
npx tsc --noEmit              →  TSC_EXIT: 0             ✅ tidak ada error TypeScript
npx next build --webpack      →  WEBPACK_BUILD_EXIT: 0   ✅ 151 halaman berhasil di-build
```

> [!NOTE]
> `npm run build` (Turbopack default di Next.js 16.4.0) mengalami `TurbopackInternalError` pada proses worker PostCSS (`app/globals.css`) di lingkungan Windows ini, sedangkan build production penuh dengan `npx next build --webpack` selesai tanpa error (`EXIT: 0`).

---

## Checklist Pending (Manual)

- [ ] **Restart dev server** (`npm run dev`) agar perubahan `lib/search.ts` aktif
- [ ] **Test diagnosa** dengan motor Honda Vario, minimal 3 part — pastikan harga muncul (tidak "Belum ditemukan")
- [ ] **Cek log terminal** — pastikan tidak ada `TimeoutError` lagi, dan muncul log `[search] Gemini batch` yang berhasil
- [ ] **Cek tabel Supabase** `price_snapshots` — baris harus bertambah setelah diagnosa berhasil
- [ ] **Test dengan 5+ part** — pastikan semua part mendapat harga (tidak ada yang di-potong)
- [ ] **Verifikasi menu Beranda** di browser: tampil di kiri menu, highlight saat di halaman `/`, tidak highlight di halaman lain
- [ ] **Git commit & push** perubahan ini

---

## Catatan Keamanan

- Tidak ada API key atau secret yang masuk ke kode maupun dokumen ini.
- `.env.local` tidak disentuh.
- Regex fallback hanya membaca data yang sudah ada di snippet — tidak ada koneksi API tambahan.

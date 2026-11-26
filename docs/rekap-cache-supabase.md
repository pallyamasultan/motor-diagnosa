# Rekap: Migrasi Cache Harga ke Supabase

**Tanggal:** 27 November 2026  
**Branch:** master  
**Commit:** `feat: move price cache to Supabase, fix 4-part limit`

---

## File yang Dibuat / Dimodifikasi

### 🆕 Dibuat

| File | Deskripsi |
|---|---|
| `lib/supabase.ts` | Supabase client ringan via fetch API native — tanpa dependency baru. Ekspor `getCachedPrice()` dan `upsertCachedPrice()`. Jika env kosong, semua operasi di-skip secara diam-diam (graceful fallback). |
| `docs/supabase-migration.sql` | SQL yang dijalankan sekali di Supabase SQL Editor: buat tabel `price_snapshots`, index pada `part_key` dan `expires_at`, serta RLS (Row Level Security) aktif tanpa policy publik. |
| `docs/rekap-cache-supabase.md` | File ini — ringkasan perubahan, langkah aktivasi, dan checklist pending. |
| `components/EmergencyCard.tsx` | Kartu respons darurat untuk 9 skenario bahaya aktif (kebakaran, rem blong, korsleting, dsb.). Dirender oleh `DiagnosaApp` ketika Safety Engine mendeteksi situasi darurat. |
| `lib/safety.ts` | Safety Engine deterministik — keyword matching sebelum Gemini dipanggil. 9 skenario, 0 AI dependency. |
| `lib/supabase.ts` | _(lihat di atas)_ |
| `.env.local.example` | Template env lengkap termasuk dua variabel Supabase baru. |

### ✏️ Dimodifikasi

| File | Perubahan Utama |
|---|---|
| `lib/search.ts` | Cache dipindah dari file JSON lokal (`cache/prices.json`) ke Supabase (`price_snapshots`). **Bug `parts.slice(0, 4)` dihapus** — semua part diproses tanpa batas keras. Alur baru: Supabase cache → Tavily paralel → Gemini batch → upsert Supabase. Fallback graceful jika env kosong. |
| `app/api/chat/route.ts` | Safety Engine (`checkEmergency`, `buildEmergencyResponse`, `enforceSafetyFlags`) disisipkan sebelum Gemini dipanggil. Post-AI enforcement untuk komponen kritis (rem, kelistrikan, bahan bakar). |
| `components/DiagnosaApp.tsx` | Tambah tipe `DaruratMessage`, import `EmergencyCard`, branch `jenis === "darurat"` di `sendMessage` (tidak simpan ke riwayat), rendering `kind === "darurat"` di `ChatBubble`. |
| `prompts/chat.md` | Tambah seksi "Konteks Sistem Keselamatan Otomatis" agar Gemini tahu bahwa pesan darurat sudah disaring sebelum sampai ke model. |

---

## Ringkasan Perubahan Cache

### Sebelum (file JSON lokal)

```
cache/prices.json  ← ditulis langsung ke disk
```

- File tunggal, tidak scalable di Vercel (filesystem read-only di production).
- Tidak bisa dibagi antar instance serverless.
- Bug: `parts.slice(0, 4)` → part ke-5 dan seterusnya selalu `null` tanpa alasan.

### Sesudah (Supabase)

```
price_snapshots (Supabase)  ← upsert per part_key
```

- Persistent di semua instance Vercel (serverless-safe).
- Upsert berdasarkan `part_key = "<part_lower>_<motor_lower>"`.
- TTL dikontrol via kolom `expires_at` (ISO UTC):
  - Ada harga ditemukan → TTL **2 hari**
  - Tidak ada harga → TTL **6 jam** (coba lagi lebih cepat)
- Semua part diproses: tidak ada batas jumlah.
- Jika `SUPABASE_URL` / `SUPABASE_SERVICE_KEY` kosong → fallback diam-diam, Tavily + Gemini tetap jalan normal.

### Skema Tabel `price_snapshots`

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `bigserial` | Primary key |
| `part_key` | `text UNIQUE` | `"<part_lower>_<motor_lower>"` |
| `motor` | `text` | Nama motor |
| `part_name` | `text` | Nama part |
| `harga_min` | `integer` | Harga minimum (Rupiah), null jika tidak ditemukan |
| `harga_max` | `integer` | Harga maksimum (Rupiah) |
| `sumber_url` | `text` | URL marketplace sumber harga |
| `tanggal` | `text` | Tanggal pencarian (format id-ID) |
| `expires_at` | `timestamptz` | Waktu kedaluwarsa cache (UTC) |
| `created_at` | `timestamptz` | Waktu baris dibuat (default `now()`) |

---

## Hasil Build

```
npx tsc --noEmit
EXIT: 0  — tidak ada error TypeScript
```

> [!IMPORTANT]
> Build bersih. Tidak ada breaking change pada interface publik `getPartPrices(parts, motor)` di `lib/search.ts` — signature sama, hanya implementasi internal cache yang berubah.

---

## Checklist Pending (Harus Dilakukan Manual)

- [ ] **Push ke GitHub** — `git push origin master`
- [ ] **Jalankan SQL di Supabase** — buka `docs/supabase-migration.sql`, copy-paste ke [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql)
- [ ] **Isi `.env.local`** dengan nilai nyata:
  ```
  SUPABASE_URL=https://<project-id>.supabase.co
  SUPABASE_SERVICE_KEY=eyJ...   ← service_role key (bukan anon key)
  ```
  > ⚠️ Gunakan **service_role key**, bukan anon key. Ditemukan di Settings > API.
- [ ] **Restart dev server** — `npm run dev` (agar env baru terbaca)
- [ ] **Test dengan 5+ part sekaligus** — kirim query yang menghasilkan banyak sparepart, pastikan semua part mendapat harga (bukan null untuk part ke-5+)
- [ ] **Verifikasi tabel di Supabase** — cek isi `price_snapshots` setelah test: baris harus muncul dengan `expires_at` yang benar

---

## Catatan Keamanan

- `.env.local` **tidak di-commit** (tercakup oleh `.env*` di `.gitignore`).
- `SUPABASE_SERVICE_KEY` hanya diakses di sisi server (`lib/supabase.ts` adalah server-only module).
- RLS aktif di tabel `price_snapshots` — anon key tidak bisa baca/tulis langsung dari client.
- Tidak ada API key atau secret yang masuk ke repository.

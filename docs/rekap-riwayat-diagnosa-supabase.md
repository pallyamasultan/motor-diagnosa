# Rekap: Simpan Riwayat Diagnosa ke Supabase

Tanggal: 27 November 2026

## Tujuan

Menyimpan hasil diagnosa normal ke Supabase agar riwayat tidak hilang saat tab
ditutup. localStorage tetap dipakai seperti sebelumnya sebagai riwayat di sisi
pengguna.

## File yang Dibuat / Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `docs/supabase-migration-diagnoses.sql` | Baru | Migrasi tabel `diagnoses` (belum dijalankan). |
| `lib/supabase.ts` | Diubah | Tipe `DiagnosisRecord` + fungsi `saveDiagnosis`. |
| `app/api/chat/route.ts` | Diubah | Panggil `saveDiagnosis` setelah diagnosa normal berhasil. |
| `docs/rekap-riwayat-diagnosa-supabase.md` | Baru | Rekap pekerjaan ini. |

## Ringkasan Perubahan

### 1. Tabel `diagnoses`

Kolom: `id`, `motor`, `keluhan`, `hasil` (jsonb), `sparepart` (jsonb),
`harga` (jsonb), `severity`, dan `created_at`.

Disertai index `created_at desc` dan `motor`, serta RLS aktif tanpa policy
publik — hanya `service_role` yang bisa mengakses, mengikuti pola
`price_snapshots`.

### 2. `saveDiagnosis` di `lib/supabase.ts`

- Menyimpan satu diagnosa lewat REST Supabase (`POST /rest/v1/diagnoses`).
- Memakai env `SUPABASE_URL` dan `SUPABASE_SERVICE_KEY` yang sudah ada.
- Jika env belum diisi, tabel belum ada, atau request gagal: hanya dicatat di
  log server, tidak melempar error ke pemanggil.
- Diberi batas waktu 5 detik agar tidak menahan respons ke pengguna.

### 3. Pemanggilan di `app/api/chat/route.ts`

- Dipanggil hanya setelah diagnosa normal (`jenis: "hasil"`) selesai, termasuk
  setelah harga sparepart diambil dan diurutkan.
- Yang disimpan: motor, keluhan awal user, ringkasan hasil, sparepart + harga +
  biaya jasa, estimasi total harga, dan tingkat keparahan.
- Diagnosa darurat dari Safety Engine keluar lebih awal dan **tidak** pernah
  memanggil `saveDiagnosis`.
- Safety Engine, rate limit, pencarian harga, localStorage, dan konfigurasi
  environment tidak diubah.

## Hasil Verifikasi

1. **Type check**
   ```
   npx tsc --noEmit
   EXIT=0
   ```

2. **Tes diagnosa normal via API** (dev server, `POST /api/chat`,
   `askCount: 2`):
   - `HTTP=200`, respons `jenis: "hasil"`.
   - Tabel `diagnoses` belum dibuat, sehingga Supabase membalas
     `404 PGRST205` ("Could not find the table 'public.diagnoses'").
   - Respons ke pengguna tetap sukses; kegagalan hanya tercatat di log server.
     Ini membuktikan silent fail berjalan.

3. **Tes jalur darurat** (`"rem blong tidak bisa berhenti"`):
   - `HTTP=200`, respons `jenis: "darurat"` dalam ~25 ms.
   - Tidak ada percobaan `saveDiagnosis` di log server.

## Catatan Penting

> **Migrasi SQL belum dijalankan.** File
> `docs/supabase-migration-diagnoses.sql` masih harus dijalankan oleh Clara di
> Supabase Dashboard → SQL Editor. Sebelum itu, diagnosa tetap berjalan normal,
> tetapi riwayat belum tersimpan ke Supabase.

Setelah migrasi dijalankan, tidak perlu mengubah kode atau restart konfigurasi:
`saveDiagnosis` akan langsung menulis ke tabel `diagnoses`.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

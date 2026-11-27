# Rekap: Gabung Aturan Prompt Perbaikan ke Chat

Tanggal: 27 November 2026

## Tujuan

Memindahkan aturan yang masih relevan dari `prompts/perbaikan.md` ke
`prompts/chat.md`, tanpa menyalin aturan harga yang sudah kedaluwarsa.

## File yang Diubah

| File | Status | Keterangan |
| --- | --- | --- |
| `prompts/chat.md` | Diubah | Ditambah aturan mode diagnosa, catatan sparepart, dan larangan DIY untuk rem. |
| `docs/rekap-gabung-prompt-perbaikan.md` | Baru | Rekap pekerjaan ini. |

## Ringkasan Perubahan

Aturan yang ditambahkan ke `prompts/chat.md`:

1. **Mode Diagnosa** — membedakan `mode: "perbaikan"` (gejala kerusakan,
   bunyi asing, performa turun) dan `mode: "modifikasi"` (tampilan/estetika
   seperti velg, body, lampu, spion, decal).
2. **Aturan Sparepart** — model wajib menjelaskan `catatan_keawetan` (daya
   tahan) dan `catatan_kecocokan` (kecocokan dengan motor pengguna).
3. **Aturan Keselamatan** — ditambahkan penegasan bahwa komponen rem sama
   sekali TIDAK BOLEH dikerjakan sendiri (DIY).

Aturan lama yang **tidak** disalin:

- Aturan "harga WAJIB null karena fitur pencarian harga belum aktif".
  Aturan ini sudah kedaluwarsa; `prompts/chat.md` tetap memakai aturan yang
  berlaku: harga diisi sistem dari hasil pencarian aktual dan model tidak
  menyebutkan harga.

Tidak ada perubahan pada Safety Engine, rate limit, pencarian harga, Supabase,
maupun `.env.local` / kunci API.

## Hasil Verifikasi

1. **Type check**
   ```
   npx tsc --noEmit
   EXIT=0
   ```

2. **Pemeriksaan prompt yang dibaca route**
   - `app/api/chat/route.ts` membaca `prompts/chat.md` melalui
     `path.join(process.cwd(), "prompts", "chat.md")`.
   - Pencarian teks `perbaikan.md` di seluruh repo tidak menemukan referensi
     kode yang tersisa. File `prompts/perbaikan.md` tidak lagi dipakai route.

Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

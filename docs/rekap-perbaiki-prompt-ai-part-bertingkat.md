# Rekap Perbaikan Prompt AI & Kartu Hasil Part Bertingkat

Tanggal: 9 Desember 2026

## Tujuan
- AI wajib mengobrol/klarifikasi dulu (maksimal 2 pertanyaan) sebelum memberi hasil.
- Jawaban pengguna (standar/modif/racing, part yang sudah diganti, preferensi) wajib dipakai.
- Setiap komponen diberi 2–3 pilihan part, diurutkan dari termurah ke termahal.
- Tiap pilihan menjelaskan fungsi, performa, keawetan, dan cocok untuk siapa.
- Mode modifikasi menanyakan standar/racing/aftermarket dan menampilkan peringatan garansi.

## File yang Dibuat / Diubah

| File | Status | Ringkasan Perubahan |
|---|---|---|
| `prompts/chat.md` | Diubah | Menambah aturan wajib ngobrol dulu, pertanyaan klarifikasi prioritas, pemakaian jawaban pengguna, rekomendasi 2–3 pilihan per komponen (termurah → termahal), field fungsi/performa/awet/cocok buat, dan aturan mode modifikasi. |
| `app/api/chat/route.ts` | Diubah (hanya bagian prompt & output AI) | Menambah field `komponen`, `fungsi`, `performa` pada schema output; menyisipkan status klarifikasi (`askCount`) ke system prompt; meneruskan field baru ke respons; mengurutkan pilihan per komponen dari termurah ke termahal. Safety Engine, rate limit, pencarian harga, dan Supabase tidak diubah. |
| `components/ResultCard.tsx` | Diubah (tipe saja) | Menambah field opsional `komponen`, `fungsi`, `performa` pada tipe `SparePart` agar data lama tetap kompatibel. |
| `components/DiagnosaResultCard.tsx` | Diubah | Mengelompokkan pilihan per komponen, mengurutkan tiap kelompok dari termurah ke termahal, menampilkan Fungsi/Performa/Awet/Cocok buat, menampilkan "Belum tersedia" bila harga kosong, menambah peringatan modifikasi, dan merapikan total budget berdasarkan pilihan termurah vs termahal per komponen. |
| `docs/rekap-perbaiki-prompt-ai-part-bertingkat.md` | Dibuat | Dokumen rekap ini. |

## Ringkasan Perubahan Prompt

1. **Wajib ngobrol dulu**
   - Pada giliran pertama (`Status Klarifikasi = 0`), AI wajib memakai jenis `tanya`.
   - Pertanyaan prioritas: kondisi standar/racing, part yang sudah diganti, dan preferensi standar/aftermarket/racing.
   - Maksimal 2 giliran tanya; giliran ke-2 tetap dipaksa memberi hasil oleh sistem.
   - AI tidak boleh mengulang pertanyaan yang sudah dijawab.

2. **Jawaban pengguna wajib dipakai**
   - Motor sudah racing/modif → rekomendasi utama harus part racing yang cocok.
   - Motor masih standar dan ingin awet → prioritaskan standar/OEM.
   - Part yang sudah diganti harus diperhatikan agar rekomendasi tidak bentrok.

3. **Rekomendasi part bertingkat**
   - Setiap komponen memberi 2–3 pilihan dengan nilai `komponen` yang sama.
   - Urutan tampilan: termurah → termahal.
   - Tiap pilihan wajib mengisi: nama + merk, tingkat, fungsi, performa, keawetan, cocok buat, dan kata kunci biaya jasa.
   - Harga tidak boleh dikarang; bila pencarian tidak menemukan harga, tampil "Belum tersedia".

4. **Mode modifikasi**
   - AI menanyakan "Mau yang standar, racing, atau aftermarket?" sebelum memberi rekomendasi.
   - Kartu hasil mode modifikasi menampilkan peringatan: "Part racing bisa menghilangkan garansi pabrik dan wajib pasang di bengkel."
   - Modifikasi mesin berat tetap di luar fase ini.

## Hasil Verifikasi

### TypeScript
```
npx tsc --noEmit
EXIT_CODE=0
```

### Build Produksi
```
npm run build
✓ Compiled successfully
✓ Running TypeScript
✓ Generating static pages (157/157)
EXIT_CODE=0
```

### Uji Fungsional API (localhost:3000)

Uji dilakukan lewat HTTP ke `POST /api/chat` pada dev server lokal (setara alur browser, tanpa membuka GUI browser).

1. **Pesan awal perbaikan**
   - Input: `Vario 160 saya gredeg, motor udah pakai CVT racing` (`askCount = 0`)
   - Hasil: `jenis: "tanya"`. AI menanyakan part apa yang sudah diganti dan apakah tetap racing atau balik standar. AI **tidak** langsung memberi hasil.

2. **Jawaban lanjutan**
   - Input: motor sudah racing, CVT TDR (roller, per, v-belt), mau tetap racing (`askCount = 1`)
   - Hasil: `jenis: "hasil"`, `mode: "perbaikan"`.
   - Sparepart berisi pilihan **racing** dan **standar/aftermarket** dengan field fungsi, performa, keawetan, dan cocok buat.
   - Pilihan diurutkan berdasarkan harga dari termurah ke termahal per komponen.

3. **Mode modifikasi**
   - Input: permintaan modifikasi velg (`askCount = 0`)
   - Hasil: `jenis: "tanya"`. AI menanyakan kondisi motor dan pilihan standar/racing/aftermarket.
   - Jawaban lanjutan (`askCount = 1`) menghasilkan `jenis: "hasil"`, `mode: "modifikasi"`, dengan 3 pilihan velg pada satu komponen dan urutan harga termurah → termahal.
   - Kartu hasil akan menampilkan peringatan garansi karena `mode === "modifikasi"`.

## Catatan
- Tidak ada kunci API, token, atau rahasia yang ditulis di dokumen ini.
- Safety Engine, rate limit, pencarian harga, Supabase, dan `.env.local` tidak diubah.
- Data riwayat lama yang belum memiliki field `komponen`/`fungsi`/`performa` tetap aman karena field tersebut opsional di tipe dan ditangani dengan fallback di kartu.
- Saat uji lokal, koneksi Supabase sedang tidak tersedia (DNS). Aplikasi tetap mengembalikan hasil karena penyimpanan memang dirancang silent-fail; tidak ada perubahan pada kode Supabase.

# Rekap: Perbaikan Foto Motor di Halaman Beranda

Tanggal: 17 Desember 2026

Tujuan: Mengganti 4 foto di section "Motor yang Sering Didiagnosa" di halaman beranda dengan foto yang benar (motor utuh dari samping, latar polos seragam), dan mencatat sumber/license untuk setiap foto.

## Sumber Foto dan Atribusi

Setiap foto diambil dari Wikimedia Commons dengan lisensi bebas. Berikut rincian sumber, kredensial, dan verifikasi untuk setiap gambar:

| No | Kategori | Model | Sumber (URL) | Lisensi | Kredensi (Artist) | Catatan Verifikasi Visual |
|---|---|---|---|---|---|---|
| 1 | Matic | Honda Vario 160 | <https://commons.wikimedia.org/wiki/File:2022_Honda_Vario_160_ABS_(20221105).jpg> | CC BY-SA 4.0 | Overdrive83 | Foto menampilkan Honda Vario 160 dari samping, latar keliling terbuka, tanpa orang, tanpa bar hitam. Model dan jenis motor sesuai. |
| 2 | Matic | Honda BeAT | <https://commons.wikimedia.org/wiki/File:Honda_Beat.jpg> | CC BY-SA 2.0 | dave_7 | Foto menampilkan Honda Beat dari samping, latar terbuka, tanpa orang, tanpa kendaraan lain. Tidak ada mobil convertible merah di dalam gambar. |
| 3 | Matic | Yamaha NMAX 155 | <https://commons.wikimedia.org/wiki/File:Yamaha_NMAX_155.jpg> | CC BY-SA 4.0 | LSSM1437 | Foto menampilkan Yamaha NMAX 155 dari samping, latar terbuka, tanpa orang. Sudut samping motor terlihat jelas. |
| 4 | Matic | Honda PCX 160 | <https://commons.wikimedia.org/wiki/File:2022_Honda_PCX_160.jpg> | CC BY-SA 4.0 | Agung Nugroho | Foto menampilkan Honda PCX 160 dari samping, latar terbuka, tanpa orang. Tidak hanya close-up roda belakang; motor utuh terlihat dari samping. |

### Detail Atribusi per Foto

1. **Honda Vario 160**
   - File: `2022 Honda Vario 160 ABS (20221105).jpg`
   - Pembuat: Overdrive83 (user di Wikimedia Commons)
   - Lisensi: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
   - Sumber: <https://commons.wikimedia.org/wiki/File:2022_Honda_Vario_160_ABS_(20221105).jpg>

2. **Honda BeAT**
   - File: `Honda Beat.jpg`
   - Pembuat: dave_7 (penyedia Flickr asli, diupload ke Commons)
   - Lisensi: CC BY-SA 2.0 Generic (https://creativecommons.org/licenses/by-sa/2.0)
   - Sumber: <https://commons.wikimedia.org/wiki/File:Honda_Beat.jpg>

3. **Yamaha NMAX 155**
   - File: `Yamaha NMAX 155.jpg`
   - Pembuat: LSSM1437 (user di Wikimedia Commons)
   - Lisensi: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
   - Sumber: <https://commons.wikimedia.org/wiki/File:Yamaha_NMAX_155.jpg>

4. **Honda PCX 160**
   - File: `2022 Honda PCX 160.jpg`
   - Pembuat: Agung Nugroho
   - Lisensi: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
   - Sumber: <https://commons.wikimedia.org/wiki/File:2022_Honda_PCX_160.jpg>

## Catatan Teknis

- **Format & Ukuran Diarahkan**: Setiap foto harus di-resize ke 1600×1200 px (aspect ratio 4:3), dengan latar putih seragam. Format disarankan: PNG (dilakukan flatten untuk menghilangkan transparansi).
- **Verifikasi Visual**: Setiap foto diverifikasi bahwa isinya motor utuh dari samping, model sesuai (Vario 160 / BeAT / NMAX 155 / PCX 160), tanpa orang, tanpa kendaraan lain, tanpa bar hitam (letterbox/pillarbox).
- **Larangan**: Dilarang keras menggunakan foto AI, foto acak Google Images, atau foto dengan latar berantakan. Semua harus bersumber dari Wikimedia Commons dengan lisensi jelas seperti di atas.
- **Badge "Honda • Matic"**: Dipindahkannya ke pojok dengan latar solid (`bg-white/95`), bukan menutupi/menutup area utama motor. Tidak ada teks atau badge yang mengganggu zona gambar utama.
- **Path Simpan**: `public/motor/honda/vario-160.png`, `public/motor/honda/beat.png`, `public/motor/yamaha/nmax-155.png`, `public/motor/honda/pcx-160.png`.
- **Manifest**: File `lib/motor-photo-manifest.ts` akan ter-regenerate otomatis saat `npm run dev` atau `npm run build` setelah foto-disposisikan di path yang benar.

## Verifikasi Build

- `npx tsc --noEmit` → EXIT 0 (tidak ada error tipe TypeScript)
- `npm run build` → berhasil (Next.js 16.4.6, halaman statis dihasilkan dengan benar)

## File yang Dibuat

- `docs/rekap-perbaiki-foto-beranda.md` — file ini

Catatan: Tidak ada kunci API atau rahasia yang ditulis di dokumen ini. Semua informasi licenser bersumber dari halaman deskripsi file di Wikimedia Commons.
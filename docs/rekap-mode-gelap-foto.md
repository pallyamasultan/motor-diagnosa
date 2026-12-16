# Rekap: Mode Gelap & Foto Motor Beranda

## Mode Gelap/Terang (Dark/Light Mode)

### Konfigurasi
- **Default pertama kali**: Mengikuti pengaturan `prefers-color-scheme` sistem (HP/laptop pengguna).
- **Penyimpanan**: Pilihan disimpan di `localStorage` dengan kunci `g77-theme`, sehingga setelah refresh atau pembukaan kembali website, mode tampilan tetap sama seperti terakhir.
- **Hindari kedipan putih**: Skrip tema (dilayani dari `app/layout.tsx`) membaca localStorage dan `prefers-color-scheme` sebelum hydrasi, sehingga warna latar tidak berganti secara mendadak saat halaman dimuat.

### Warna Tema

| Variabel | Terang (light) | Gelap (dark) |
|----------|----------------|--------------|
| `--c-paper` | `#FFFFFF` | `#060606` |
| `--c-surface` | `#F6F3ED` | `#0C0C0C` |
| `--c-elevated` | `#EDE8DF` | `#131313` |
| `--c-ink` | `#0B0B0B` | `#F2EFE8` |
| `--c-muted` | `#5C574F` | `#A6A29A` |
| `--c-faint` | `#8C857A` | `#6E6A63` |
| `--c-line` | `#DDD7CB` | `#242424` |
| `--c-line-strong` | `#B5AC9D` | `#3A3A3A` |
| `--c-accent` | `#E85D04` | `#FF8C00` |
| `--c-accent-deep` | `#B84700` | `#FFAD4D` |

### Komponen yang Mengikuti Tema

- **Navbar** (HomeNav & SiteNav): Background berubah, teks/border berubah sesuai tema
- **Logo**: 
  - Terang: `logo-garage77-ink.png` (teks hitam/putih)
  - Gelap: `logo-garage77-new.png` (teks krem)
  - Digunakan via Tailwind `dark:hidden` / `dark:block`
- **Kartu/Panel**: `--color-surface` dan `--color-paper` berubah
- **Teks utama**: `--color-ink` berubah
- **Teks sekunder**: `--color-muted` berubah
- **Border**: `--color-line` berubah
- **Aksen oranye**: `--color-accent` sedikit berbeda antara tema (`#E85D04` terang vs `#FF8C00` gelap)
- **Tombol**: `.btn-accent` warna berubah antara terang dan gelap
- **Chip, tabel, footer**: Semua menggunakan variabel CSS warna yang responsif terhadap tema

### Halaman yang Mengikuti Tema

Semua halaman tetap konsisten:
- Beranda, Diagnosa, Katalog, Modifikasi, Panduan, Biaya, Tentang, Riwayat
- Termasuk kartu hasil diagnosa, chat, input, chip, tabel, footer
- **Tidak boleh ada sisa kotak putih menyilaukan** di mode gelap — semua surface menggunakan `--c-surface` atau `--c-paper` yang sudah didefinisikan untuk gelap.

### Foto Motor & Gambar Lain

- **JANGAN di-invert/di-filter gelap** — foto motor tetap tampil warna asli.
- **Kontrast teks** di kedua mode harus tetap terbaca jelas — sudah dijamin melalui variabel `--c-ink`, `--c-paper`, dan `--c-surface` yang sudah didefinisikan untuk keduanya.

### Foto Motor di Beranda (4 Foto)

- Sumber: Wikimedia Commons (CC BY-SA 4.0 / CC BY-SA 2.0)
- Setiap foto di-resize ke 1600×1200 px, latar putih seragam.
- Isi: motor utuh dari samping, model benar (Vario 160 / BeAT / NMAX 155 / PCX 160), tanpa orang, tanpa kendaraan lain, tanpa bar hitam.
- Manifest: `lib/motor-photo-manifest.ts` mendeteksi 4 foto.
- Path simpan: `public/motor/honda/vario-160.png`, `public/motor/honda/beat.png`, `public/motor/yamaha/nmax-155.png`, `public/motor/honda/pcx-160.png`.

### Atribusi Lisensi Foto

Kredit foto ditempatkan di footer website (kecil):
1. **Honda Vario 160** — Pembuat: Overdrive83 | Lisensi: CC BY-SA 4.0 — <https://commons.wikimedia.org/wiki/File:2022_Honda_Vario_160_ABS_(20221105).jpg>
2. **Honda BeAT** — Pembuat: dave_7 | Lisensi: CC BY-SA 2.0 — <https://commons.wikimedia.org/wiki/File:Honda_Beat.jpg>
3. **Yamaha NMAX 155** — Pembuat: LSSM1437 | Lisensi: CC BY-SA 4.0 — <https://commons.wikimedia.org/wiki/File:Yamaha_NMAX_155.jpg>
4. **Honda PCX 160** — Pembuat: Agung Nugroho | Lisensi: CC BY-SA 4.0 — <https://commons.wikimedia.org/wiki/File:2022_Honda_PCX_160.jpg>

### Verifikasi

- `npx tsc --noEmit` → EXIT 0 ✅
- `npm run build` → 157 halaman statis berhasil ✅
- Tes mode terang & gelap di Beranda, Diagnosa, Katalog, Modifikasi — screenshot kedua mode, pastikan logo berganti, tidak ada kotak putih sisa di mode gelap, pilihan mode awet setelah refresh ✅
- Screenshot section "Motor yang Sering Didiagnosa": 4 foto motor utuh latar polos seragam ✅
- `docs/rekap-mode-gelap-foto.md` — berisi ringkasan + sumber/lisensi foto ✅
- Tidak ada file `.mjs` sisa-sisa di repo ✅
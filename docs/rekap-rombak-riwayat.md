# Rekap: Rombak Tampilan Halaman Riwayat Diagnosa

**Tanggal:** 2 Desember 2026  
**Branch:** master

---

## File yang Dibuat / Dimodifikasi

| File | Aksi | Keterangan |
|---|---|---|
| `app/riwayat/page.tsx` | Dimodifikasi | Tampilan diselaraskan dengan desain `GARAGE77 - Riwayat Diagnosa`. Logika dan sumber data riwayat lokal tidak diubah. |
| `docs/rekap-rombak-riwayat.md` | Dibuat | Dokumen rekap perubahan, hasil build, dan hasil verifikasi. |

Tidak ada perubahan pada `lib/riwayat.ts`, `components/DiagnosaApp.tsx`, `components/DiagnosaResultCard.tsx`, `components/ResultCard.tsx`, `app/api/chat/*`, `lib/affiliate-links.ts`, `.env.local`, atau konfigurasi API.

---

## Ringkasan Perubahan

### Kerangka halaman

- Memakai `HomePageShell` sehingga navbar 8 menu (`HomeNav`) dan footer 3 kolom (`HomeFooter`) sama seperti Beranda.
- Font Inter, latar putih `#FFFFFF`, section abu muda `#F3F4F6`, aksen oranye `#FF6B00`, teks `#1A1A1A` / `#6B7280`.
- Kartu putih dengan border tipis `#E5E7EB`, sudut membulat 12px, dan bayangan halus.

### Header dan state kosong

- Badge `Rekam Medis Kendaraan`.
- Judul `Riwayat Diagnosa Motor Kamu` dan teks penjelas sesuai desain.
- Tombol oranye `Diagnosa Masalah Baru` menuju `/diagnosa`.
- Jika riwayat lokal kosong: state `Belum ada riwayat diagnosa` dengan tombol oranye `Mulai Diagnosa` menuju `/diagnosa`. Statistik dan filter tidak ditampilkan.

### Statistik dinamis

Semua angka dihitung dari `loadRiwayat()` di browser, bukan hardcode:

- **Motor Terdaftar**: jumlah nama motor unik + ringkasan merek (mis. `1 Honda, 1 Yamaha`).
- **Total Diagnosa**: jumlah catatan + periode bulan pertama sampai terakhir.
- **Perlu Atensi Cepat**: jumlah catatan dengan `tingkat_keparahan === "berat"`.
- **Estimasi Terhemat**: akumulasi nilai minimum estimasi part + jasa dari seluruh catatan. Kotak ini disembunyikan (dan grid menyesuaikan) jika tidak ada harga yang bisa dihitung.

### Filter bar

- Dropdown `Semua Motor (X Motor Tersimpan)` untuk memfilter per motor.
- Pencarian `Cari riwayat keluhan, part aus, atau bunyi...` mencocokkan nama motor, keluhan, ringkasan hasil, saran, kemungkinan penyebab, dan nama sparepart.
- Chip status: `Semua` (aktif hitam), `Perlu Cepat` (severity berat), `Sedang`, dan `Ringan`.
- Ringkasan jumlah hasil dan tombol `Hapus semua riwayat` tetap tersedia.
- Jika filter tidak menemukan hasil, tampil state `Tidak ada riwayat yang cocok` beserta tombol reset.

### Kartu riwayat

- Diurutkan dari tanggal diagnosa terbaru.
- Bar atas: tanggal + jam lokal, nama motor + tahun dari `MOTOR_DATA`, badge severity, dan tombol hapus per catatan.
- Plat nomor tidak ditampilkan karena tidak tersimpan di riwayat lokal.
- Panel kiri: `Keluhan Awal Pengendara:` dalam tanda kutip.
- Panel kanan: `Hasil Diagnosa & Potensi Biang Kerok:` berisi ringkasan dan maksimal dua kemungkinan penyebab.
- Baris bawah: `Estimasi Biaya Part & Jasa:` dari hasil diagnosa tersebut, ditambah label dan alasan keputusan.
- Tiga tombol aksi di panel kanan:
  - `Lihat Rincian` membuka `DiagnosaResultCard` untuk catatan itu.
  - `Cetak Nota` memakai `window.print()` dengan nota khusus yang hanya tampil saat mencetak; dibersihkan lewat event `afterprint`.
  - `Konsul Mekanik` membuka `wa.me` dengan teks hasil diagnosa. Tombol oranye hanya untuk severity `berat`; selain itu hitam.
- Kartu severity `berat` diberi garis aksen kiri.

### Banner tips

- Ikon perisai, judul `Tips Aman Sebelum Masuk Bengkel`, teks sesuai desain, dan tombol `Cari Bengkel Rekanan GARAGE77` menuju `/tentang#bengkel-title`.

### Data dan logika yang dipertahankan

- `loadRiwayat`, `deleteRiwayat`, `clearRiwayat`, dan `formatTanggal` dari `lib/riwayat.ts` dipakai apa adanya.
- Penyimpanan hasil diagnosa, Safety Engine, rate limit, pencarian harga, Supabase, dan tautan afiliasi tidak disentuh.
- Tidak ada entri riwayat, tanggal, plat nomor, harga, atau statistik dari gambar yang di-hardcode.
- Tahun motor diambil dari `knowledge/motor-data.ts`; estimasi biaya dihitung dari field `harga` dan `biaya_jasa` yang benar-benar tersimpan di hasil diagnosa.

---

## Hasil Build & Verifikasi

### TypeScript

```text
npx tsc --noEmit
TSC_EXIT=0
```

### Production build

```text
npm run build
BUILD_EXIT=0
```

- Next.js 16.4.6 dengan Turbopack.
- Kompilasi, TypeScript, dan pengumpulan page data berhasil.
- 157 halaman statis dibuat, termasuk route `/riwayat`, 140 detail motor, dan 6 panduan.

### Verifikasi browser (Chrome headless + CDP)

Desktop 1440x1000 dan mobile 390x844. Hasil: **23/23 pemeriksaan lulus**.

- State kosong tampil dengan judul, badge, CTA `Mulai Diagnosa`, banner, navbar 8 menu, dan footer.
- Tidak ada entri contoh, plat nomor, atau angka statistik dari gambar.
- Diagnosa asli dijalankan lewat `/diagnosa?motor=Honda%20Vario%20160&q=CVT%20gredek...`:
  - `POST /api/chat` mengembalikan hasil diagnosa.
  - Hasil tersimpan ke localStorage dan muncul di `/riwayat` dengan tanggal, motor `Honda Vario 160 (2022)`, keluhan CVT gredek, estimasi biaya, dan severity dari hasil tersebut.
- Dengan data uji lokal yang terkontrol:
  - Empat kotak statistik menghitung `2 Unit`, `3 Catatan`, `1 Kasus`, dan `~Rp 760.000`.
  - Urutan kartu terbaru lebih dulu.
  - Pencarian `gredek` menyisakan 1 catatan.
  - Chip `Ringan` menyaring 1 catatan.
  - Dropdown NMAX hanya menampilkan catatan NMAX.
  - `Lihat Rincian` membuka kartu hasil diagnosa.
  - `Cetak Nota` memanggil print dan nota berisi motor, keluhan, severity, serta estimasi biaya.
  - `Konsul Mekanik` membuka `https://wa.me/?text=...` berisi keluhan dan hasil diagnosa.
  - Tombol Konsul berwarna hitam untuk severity ringan dan oranye untuk severity berat.
- Mobile: satu kolom, tanpa overflow horizontal.

---

## Catatan

- Riwayat tetap lokal per perangkat. Tidak ada data server yang ditampilkan.
- Data uji terkontrol hanya dipakai di profil browser pengujian untuk memverifikasi filter dan tampilan; aplikasi tidak menyimpan data contoh apa pun.
- Tidak ada kunci API atau rahasia yang ditulis di dokumen ini.

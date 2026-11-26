# Panduan Aset Gambar & Logo Dealer

Dokumen ini menjelaskan cara melengkapi **logo dealer asli** (Honda, Yamaha, Suzuki,
Kawasaki) dan **foto motor** ke dalam project, serta struktur folder drop-in yang
sudah disiapkan.

---

## 1. Kenapa memakai placeholder dulu?

Logo merek (Honda, Yamaha, Suzuki, Kawasaki) adalah **merek dagang (trademark)**
yang dimiliki masing-masing pabrikan, dan foto motor di situs resminya adalah
**karya berhak cipta (copyright)**. Keduanya **tidak bisa dibuat/diunduh otomatis**
oleh asisten ini tanpa izin — jadi yang disiapkan adalah:

- **Komponen** `<BrandLogo>` dan `<MotorImage>` yang sudah siap menampilkan file asli.
- **Placeholder** (SVG wordmark & siluet tipe motor) agar tata letak tetap rapi
  sebelum file asli tersedia.

Begitu file asli ditaruh di folder yang benar, tampilannya **otomatis berganti**
tanpa perlu mengubah kode.

---

## 2. Struktur folder drop-in

```
public/
├─ brands/                 ← logo dealer (PNG, background transparan)
│  ├─ honda.png
│  ├─ yamaha.png
│  ├─ suzuki.png
│  └─ kawasaki.png
└─ motor/
   ├─ <brandId>/           ← foto per model (PNG/JPG)
   │  ├─ honda/
   │  │  ├─ beat.png
   │  │  ├─ pcx-160.png
   │  │  └─ ...
   │  ├─ yamaha/
   │  ├─ suzuki/
   │  └─ kawasaki/
   └─ types/               ← siluet placeholder (sudah ada, jangan dihapus)
      ├─ matic.svg
      ├─ bebek.svg
      ├─ sport.svg
      ├─ offroad.svg
      ├─ classic.svg
      ├─ cruiser.svg
      ├─ supermoto.svg
      └─ listrik.svg
```

> Nama file `brandId` dan `modelId` mengikuti nilai `id` di
> `knowledge/motor-data.ts`. Contoh: model "BeAT" punya `id: "beat"`,
> maka file fotonya bernama `public/motor/honda/beat.png`.

---

## 3. Urutan fallback yang dipakai komponen

### `<BrandLogo>` (logo dealer)
1. `public/brands/<id>.png` → logo asli
2. `public/brands/<id>.svg` → placeholder wordmark (sudah ada)
3. lingkaran warna + inisial (bawaan)

### `<MotorImage>` (foto motor)
1. `public/motor/<brandId>/<modelId>.png` → foto asli
2. `public/motor/types/<type>.svg` → siluet tipe motor
3. ikon motor generik

---

## 4. Sumber resmi logo & foto (direkomendasikan)

Ambil aset hanya dari **halaman resmi / media kit** agar aman secara hukum.

| Brand    | Situs resmi Indonesia          | Media kit / press global             |
|----------|--------------------------------|--------------------------------------|
| Honda    | https://www.astra-honda.com    | https://global.honda (bagian Newsroom/Press) |
| Yamaha   | https://www.yamaha-motor.co.id | https://global.yamaha-motor.com (Media Library) |
| Suzuki   | https://www.suzuki.co.id       | https://www.globalsuzuki.com (News)  |
| Kawasaki | https://www.kawasaki-motor.co.id | https://www.kawasaki.com (Media)   |

**Tips:**
- Logo: cari versi **PNG transparan** (umumnya tersedia di halaman "Brand/Press Kit").
- Foto motor: gunakan foto **samping (side view)** agar konsisten dengan siluet placeholder.
- Ukuran foto disarankan rasio **4:3** (mis. 800×600 px).
- Jika sumber meminta atribusi, cantumkan kredit pada halaman "Tentang".

> URL di atas dapat berubah; verifikasi lewat mesin pencari bila tautan tidak aktif.

---

## 5. Langkah cepat melengkapi aset

1. Unduh logo resmi → simpan sebagai `public/brands/honda.png`, dst.
2. Unduh foto tiap model → simpan sebagai `public/motor/<brandId>/<modelId>.png`.
3. Tidak perlu mengubah kode apa pun — komponen akan otomatis memuat file baru.
4. Jalankan ulang/refresh halaman untuk melihat hasilnya.

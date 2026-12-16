/**
 * Panduan perawatan motor untuk halaman /panduan.
 *
 * Isi bersifat edukasi umum, tanpa angka harga. Interval servis mengacu pada
 * data internal `knowledge/jadwal-servis.ts`. Selalu rujuk buku manual motor
 * masing-masing untuk angka pasti.
 */

export interface PanduanPerawatan {
  slug: string;
  judul: string;
  kategori: string;
  ringkas: string;
  poin: string[];
  catatan?: string;
}

export const PANDUAN_PERAWATAN: PanduanPerawatan[] = [
  {
    slug: "ganti-oli-berkala",
    judul: "Ganti Oli Berkala",
    kategori: "Mesin",
    ringkas:
      "Oli mesin melumasi bagian bergerak dan membantu menjaga suhu mesin. Ganti oli secara berkala agar mesin tidak cepat aus. Jangan tunggu sampai oli terlihat hitam pekat atau mesin terdengar kasar.",
    poin: [
      "Motor matic: interval ganti oli mesin tercatat 2.000–2.500 km.",
      "Motor bebek dan classic: interval 2.000–2.500 km.",
      "Motor sport: interval 2.000–2.500 km.",
      "Selalu cek level oli dengan motor berdiri tegak dan mesin dalam kondisi sesuai buku manual.",
      "Gunakan oli dengan spesifikasi yang dianjurkan pabrikan, bukan sekadar yang paling murah.",
    ],
    catatan:
      "Jika oli cepat berkurang atau keluar asap putih dari knalpot, hentikan pemakaian dan periksa ke bengkel.",
  },
  {
    slug: "rawat-cvt-matic",
    judul: "Rawat CVT Matic",
    kategori: "CVT",
    ringkas:
      "CVT menyalurkan tenaga mesin ke roda belakang pada motor matic. Komponen di dalamnya seperti V-belt dan roller bisa aus seiring pemakaian. Servis rutin membuat tarikan tetap halus dan menghindari getaran saat berakselerasi.",
    poin: [
      "Data servis GARAGE77 mencatat servis CVT / V-Belt pada interval 20.000–25.000 km untuk motor matic.",
      "Waspadai gejala gredek saat tarikan awal, suara berdecit, atau tenaga terasa hilang.",
      "Bersihkan area CVT dari debu dan kotoran saat servis rutin.",
      "Periksa kondisi roller, V-belt, dan kampas ganda; ganti jika sudah aus.",
    ],
    catatan:
      "Bongkar CVT membutuhkan alat khusus. Jika belum berpengalaman, serahkan ke bengkel agar tidak ada komponen yang salah pasang.",
  },
  {
    slug: "cek-rem-berkala",
    judul: "Cek Rem Berkala",
    kategori: "Keselamatan",
    ringkas:
      "Rem adalah sistem keselamatan yang tidak boleh diabaikan. Periksa kampas rem, ketebalan cakram, dan respons tuas secara berkala. Jika terasa blong atau berbunyi kasar, segera periksa ke bengkel.",
    poin: [
      "Jadwal pemeriksaan kampas rem di data GARAGE77 adalah 10.000–15.000 km.",
      "Cek ketebalan kampas rem depan dan belakang, termasuk kemungkinan bocor oli rem.",
      "Pastikan tuas rem tidak terlalu dalam saat ditekan.",
      "Jangan menambah cairan rem dengan merek atau tipe yang tidak sesuai.",
    ],
    catatan:
      "Masalah rem wajib ditangani mekanik bengkel fisik. Jangan mencoba membongkar sistem rem sendiri demi keselamatan.",
  },
  {
    slug: "rawat-aki",
    judul: "Rawat Aki",
    kategori: "Kelistrikan",
    ringkas:
      "Aki menyuplai daya untuk starter, lampu, dan sistem kelistrikan motor. Terminal yang kotor atau aki yang lemah membuat motor susah hidup. Perawatan sederhana bisa memperpanjang umur aki.",
    poin: [
      "Bersihkan terminal aki dari kerak dan pastikan kabel terpasang kencang.",
      "Periksa kondisi aki secara berkala, misalnya setiap tiga bulan.",
      "Hindari menyalakan banyak aksesori kelistrikan saat mesin belum hidup.",
      "Jika starter terdengar lambat atau lampu meredup, periksa tegangan aki di bengkel.",
    ],
    catatan:
      "Kelistrikan utama termasuk sistem pengisian dan kabel aki sebaiknya diperiksa mekanik. Jangan membuka aki basah sendiri jika belum paham cairan elektrolit.",
  },
  {
    slug: "cek-tekanan-ban",
    judul: "Cek Tekanan Ban",
    kategori: "Roda",
    ringkas:
      "Tekanan ban yang kurang membuat motor berat dan ban cepat aus. Tekanan berlebih juga mengurangi cengkeraman di jalan. Cek tekanan saat ban dingin, minimal dua minggu sekali.",
    poin: [
      "Gunakan tekanan sesuai buku manual motor, karena tiap model berbeda.",
      "Periksa juga permukaan ban dari retak, paku, atau benang yang mulai muncul.",
      "Cek tekanan sebelum perjalanan jauh dan saat membawa beban lebih.",
      "Jangan mengukur tekanan tepat setelah perjalanan panjang karena angkanya bisa lebih tinggi.",
    ],
    catatan:
      "Jika ban sudah tipis atau benjol, ganti ke bengkel. Jangan memaksakan ban yang sudah tidak layak pakai.",
  },
  {
    slug: "servis-berkala",
    judul: "Servis Berkala",
    kategori: "Perawatan",
    ringkas:
      "Servis berkala menggabungkan beberapa pemeriksaan dalam satu kunjungan. Tujuannya menemukan masalah kecil sebelum menjadi kerusakan besar. Ikuti buku manual dan catat setiap servis yang sudah dilakukan.",
    poin: [
      "Catat jarak tempuh dan tanggal servis agar jadwal berikutnya tidak terlewat.",
      "Periksa oli, busi, filter udara, rem, dan kondisi ban dalam satu jadwal.",
      "Busi tercatat dicek pada interval 8.000 km untuk matic, bebek, dan classic, serta 12.000 km untuk sport.",
      "Filter udara tercatat pada interval 10.000 km.",
      "Simpan nota servis sebagai riwayat kondisi motor.",
    ],
    catatan:
      "Untuk motor listrik, jadwal perawatan berbeda. Data GARAGE77 mencatat cek baterai setiap tiga bulan dan tekanan ban setiap dua minggu.",
  },
];

export function getPanduan(slug: string) {
  return PANDUAN_PERAWATAN.find((item) => item.slug === slug);
}

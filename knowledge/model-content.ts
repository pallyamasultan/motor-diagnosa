import type { MotorModel } from "./motor-data";
import { MOTOR_DATA } from "./motor-data";

/**
 * Konten dasar untuk halaman detail motor.
 *
 * Setiap keluhan disimpan sebagai pasangan { judul, gejala } agar halaman
 * detail bisa menampilkan judul ringkas di samping deskripsi gejala yang
 * utuh. Semua teks berasal dari data yang sudah ada di proyek.
 */

export interface KeluhanUmum {
  /** Judul singkat dari keluhan. */
  judul: string;
  /** Deskripsi gejala fisik yang dirasakan. */
  gejala: string;
}

export interface ModelContent {
  keluhanUmum: KeluhanUmum[];
  intervalSpa: string;
  catatanSpa: string;
}

const CONTENT_BY_TYPE: Record<MotorModel["type"], ModelContent> = {
  Matic: {
    keluhanUmum: [
      {
        judul: "Tarikan berat",
        gejala: "Tarikan terasa berat, terutama saat menyalip",
      },
      {
        judul: "Oli sudah kotor",
        gejala: "Oli berubah warna atau berbau gosong",
      },
      {
        judul: "Motor tersendat",
        gejala: "Motor tersendat-nyendat saat mulai jalan",
      },
      {
        judul: "Gigi kasar",
        gejala: "Gigi mekanis terasa kasar atau menggerak saat memutar",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Servis CVT rutin adalah kunci umur panjang motor matic.",
  },
  Listrik: {
    keluhanUmum: [
      {
        judul: "Jarak tempuh pendek",
        gejala: "Jarak tempuh jauh lebih pendek dari perkiraan",
      },
      {
        judul: "Tidak mau mengisi daya",
        gejala: "Motor tidak mau mengisi daya meskipun sudah dicharger",
      },
      {
        judul: "Baterai cepat habis",
        gejala: "Baterai terasa cepat habis saat dipakai lama",
      },
      {
        judul: "Lampu menyala tanpa sebab",
        gejala: "Lampu indikator menyala tanpa sebab jelas",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa:
      "Hindari mengisi daya di bawah 20 persen dan di atas 80 persen terlalu sering.",
  },
  Bebek: {
    keluhanUmum: [
      {
        judul: "Bunyi tak tak",
        gejala: "Bunyi decel 'tak tak' saat melepas gas",
      },
      {
        judul: "Bocor",
        gejala: "Bocor di area silinder atau kopling",
      },
      {
        judul: "Susah dihidupkan",
        gejala: "Susah dihidupkan saat pagi hari",
      },
      {
        judul: "Rantai kasar",
        gejala: "Rantai terasa kasar dan berbunyi",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Cek kopling dan rantai secara berkala agar motor awet.",
  },
  Sport: {
    keluhanUmum: [
      {
        judul: "Bunyi dari rem depan",
        gejala: "Bunyi dari arah rem depan saat ditekan",
      },
      {
        judul: "Kulit kopling licin",
        gejala: "Kulit kopling mulai licin dan selip",
      },
      {
        judul: "Oli cepat habis",
        gejala: "Oli cepat habis atau berubah warna",
      },
      {
        judul: "Bearing berbunyi",
        gejala: "Bearing roda berbunyi saat berputar",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Prioritaskan perawatan rem dan kopling demi keselamatan.",
  },
  Offroad: {
    keluhanUmum: [
      {
        judul: "Rantai berantakan",
        gejala: "Rantai berantakan saat suspensi ditekan",
      },
      {
        judul: "Bunyi dari roda",
        gejala: "Bunyi dari arah roda saat putaran pelan",
      },
      {
        judul: "Kabel & selang",
        gejala: "Kabel dan selang getas karena pemakaian luar ruang",
      },
      {
        judul: "Bocor filter udara",
        gejala: "Bocor kecil di area filter udara",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Cek rantai, suspensi, dan bearing setelah pemakaian berat.",
  },
  Supermoto: {
    keluhanUmum: [
      {
        judul: "Bunyi dari roda depan",
        gejala: "Bunyi dari arah roda depan saat dikendarai",
      },
      {
        judul: "Rantai cepat kendur",
        gejala: "Rantai cepat kendur setelah dipakai lama",
      },
      {
        judul: "Pelek keras",
        gejala: "Pelek penyuspensi terasa keras",
      },
      {
        judul: "Oli cepat berkurang",
        gejala: "Oli cepat berkurang padahal tidak bocor terlihat",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Sering dipakai di aspal, jadi cek Kampas rem dan ban lebih sering.",
  },
  Classic: {
    keluhanUmum: [
      {
        judul: "Bunyi langsam",
        gejala: "Bunyi langsam saat mengendingkan gas",
      },
      {
        judul: "Lampu redup",
        gejala: "Lampu redup saat putaran mesin naik",
      },
      {
        judul: "Karat",
        gejala: "Karat pada bodi dan knalpot",
      },
      {
        judul: "Rembor kecil",
        gejala: "Rembor kecil di area tangki",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Simpan di tempat kering dan bersihkan dari garam.",
  },
  Cruiser: {
    keluhanUmum: [
      {
        judul: "Oli cepat habis",
        gejala: "Oli cepat habis dan perlu ditambah secara rutin",
      },
      {
        judul: "Bunyi rem",
        gejala: "Bunyi rem dari arah depan",
      },
      {
        judul: "Kulit kopling selip",
        gejala: "Kulit kopling mulai selip saat menanjak",
      },
      {
        judul: "Baterai drop",
        gejala: "Baterai sering drop di pagi hari",
      },
    ],
    intervalSpa: "Setiap 2.000 - 2.500 km",
    catatanSpa: "Perawatan rutin penting karena motor ini sering dipakai jarak jauh.",
  },
};

export function getModelContent(model: MotorModel): ModelContent {
  return CONTENT_BY_TYPE[model.type];
}

/**
 * Keluhan umum untuk satu model, dipilih secara berbeda antar model
 * dengan tipe yang sama (menggunakan data keluhan yang sudah ada di proyek).
 */
export function getKeluhanUmum(model: MotorModel): string {
  const content = CONTENT_BY_TYPE[model.type];
  if (content.keluhanUmum.length === 0) return "";

  // Hitung indeks model di antara model dengan tipe yang sama,
  // mengikuti urutan data MOTOR_DATA.
  let idx = 0;
  for (const brand of Object.values(MOTOR_DATA)) {
    for (const m of brand.models) {
      if (m.type !== model.type) continue;
      if (m.id === model.id) break;
      idx++;
    }
  }

  const item = content.keluhanUmum[idx % content.keluhanUmum.length];
  return item?.gejala ?? "";
}

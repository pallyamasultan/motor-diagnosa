import type { MotorType } from "./motor-data";

/**
 * Jadwal servis berkala — data generik per TIPE motor.
 *
 * Nilai di sini adalah estimasi umum untuk membantu pemilik motor awam.
 * Selalu rujuk buku manual untuk angka pasti per model.
 */

export interface ServisItem {
  icon: string;
  label: string;
  interval: string;
}

const OLI = {
  icon: "🔄",
  label: "Ganti Oli Mesin",
} as const;
const BUSI = {
  icon: "⚡",
  label: "Ganti Busi",
} as const;
const CVT = {
  icon: "⚙️",
  label: "Servis CVT / V-Belt",
} as const;
const RANTAI = {
  icon: "🔗",
  label: "Rantai & Gear Set",
} as const;
const REM = {
  icon: "🛑",
  label: "Kampas Rem",
} as const;
const UDARA = {
  icon: "💨",
  label: "Filter Udara",
} as const;
const BATERAI = {
  icon: "🔋",
  label: "Cek Kesehatan Baterai",
} as const;

const JADWAL: Record<MotorType, ServisItem[]> = {
  Matic: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "8.000 km" },
    { ...CVT, interval: "20.000–25.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Bebek: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "8.000 km" },
    { ...RANTAI, interval: "15.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Sport: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "12.000 km" },
    { ...RANTAI, interval: "15.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Offroad: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "8.000 km" },
    { ...RANTAI, interval: "10.000–15.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Supermoto: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "8.000 km" },
    { ...RANTAI, interval: "10.000–15.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Classic: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "8.000 km" },
    { ...RANTAI, interval: "15.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Cruiser: [
    { ...OLI, interval: "2.000–2.500 km" },
    { ...BUSI, interval: "8.000 km" },
    { ...RANTAI, interval: "15.000 km" },
    { ...REM, interval: "10.000–15.000 km" },
    { ...UDARA, interval: "10.000 km" },
  ],
  Listrik: [
    { ...BATERAI, interval: "Setiap 3 bulan" },
    { ...REM, interval: "10.000–15.000 km" },
    { icon: "🛞", label: "Tekanan & Kondisi Ban", interval: "Setiap 2 minggu" },
    { icon: "🧊", label: "Cek Sistem Pendingin Baterai", interval: "Setiap 6 bulan" },
  ],
};

export function getJadwalServis(type: MotorType): ServisItem[] {
  return JADWAL[type];
}

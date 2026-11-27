/**
 * lib/safety.ts
 *
 * Safety Engine — Garage 77
 *
 * Layer deterministic yang berjalan SEBELUM Gemini dipanggil.
 * Deteksi situasi darurat berbasis keyword matching murni:
 * - Tidak ada I/O, tidak ada network, tidak ada AI.
 * - Waktu eksekusi < 1ms untuk input normal.
 * - Tidak terpengaruh prompt injection.
 *
 * ATURAN: Jangan modifikasi file ini tanpa memperbarui safety.test.ts.
 */

// ─── Tipe Data ────────────────────────────────────────────────────────────────

export type EmergencyLevel = "BAHAYA_AKTIF" | "KRITIS";

export interface EmergencyScenario {
  /** ID unik skenario, dipakai untuk logging dan test. */
  id: string;
  level: EmergencyLevel;
  nama: string;
  /**
   * Kata kunci yang memicu deteksi darurat.
   * Semua lowercase. Pencocokan substring (includes).
   */
  keywords: string[];
  /**
   * Kata kunci yang MEMBATALKAN trigger meski keyword utama cocok.
   * Digunakan untuk mengurangi false positive.
   */
  excludeKeywords?: string[];
  /** Instruksi keselamatan yang ditampilkan pengguna secara berurutan. */
  instruksiSegera: string[];
  bolehDikendarai: false;
  butuhLayananDarurat: boolean;
  /** Nomor darurat yang relevan, misal "113 (Pemadam Kebakaran)". */
  nomorDarurat?: string;
  /** Tindakan yang dilarang agar pengguna tidak memperburuk situasi. */
  laranganDiagnostik: string[];
}

export interface SafetyCheckResult {
  isEmergency: boolean;
  scenario: EmergencyScenario | null;
  level: EmergencyLevel | null;
}

export interface EmergencyResponsePayload {
  jenis: "darurat";
  motor: string;
  scenario_id: string;
  nama_darurat: string;
  level: EmergencyLevel;
  instruksi_segera: string[];
  boleh_dikendarai: false;
  butuh_layanan_darurat: boolean;
  nomor_darurat: string | null;
  larangan_diagnostik: string[];
  disclaimer: string;
}

// ─── Database Skenario Darurat ─────────────────────────────────────────────

export const EMERGENCY_SCENARIOS: EmergencyScenario[] = [
  // ── Skenario 1: Kebakaran Motor ─────────────────────────────────────────
  {
    id: "kebakaran",
    level: "BAHAYA_AKTIF",
    nama: "Kebakaran Motor",
    keywords: [
      "terbakar",
      "kebakar",
      "kebakaran",
      "keluar api",
      "ada api",
      "muncul api",
      "knalpot meledak",
      "meledak dan api",
      "percikan api",
      "motor nyala api",
    ],
    excludeKeywords: [
      "lampu api",
      "api led",
      "warna api",
      "tema api",
      "stiker api",
      "decal api",
    ],
    instruksiSegera: [
      "Segera matikan mesin dan kunci kontak sekarang.",
      "Jauhkan diri dari motor minimal 10 meter.",
      "JANGAN siram dengan air — bensin dan api bereaksi berbahaya.",
      "Hubungi pemadam kebakaran di nomor 113 atau 119 segera.",
      "Jangan coba memadamkan sendiri jika api sudah besar.",
      "Jangan kembali ke motor sampai api benar-benar padam dan dinyatakan aman.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: true,
    nomorDarurat: "113 (Pemadam Kebakaran) / 110 (Polisi)",
    laranganDiagnostik: [
      "Jangan periksa bagian motor apapun selama atau setelah kebakaran.",
      "Jangan coba menyalakan motor kembali.",
      "Jangan membuka tangki bensin atau bagian kelistrikan.",
    ],
  },

  // ── Skenario 2: Kebocoran Bahan Bakar ───────────────────────────────────
  {
    id: "kebocoran_bbm",
    level: "BAHAYA_AKTIF",
    nama: "Kebocoran Bahan Bakar",
    keywords: [
      "bensin bocor",
      "bahan bakar bocor",
      "solar bocor",
      "bau bensin kuat",
      "bau solar kuat",
      "tercium bau bensin",
      "tercium bau bahan bakar",
      "selang bensin bocor",
      "tangki bocor",
      "bensin tumpah",
      "cairan bensin keluar",
      "bau bakar menyengat",
    ],
    excludeKeywords: [
      "bensin boros",
      "bensin habis",
      "isi bensin",
      "bensin full",
      "indikator bensin",
      "lampu bensin",
    ],
    instruksiSegera: [
      "Segera matikan mesin dan kunci kontak.",
      "JANGAN menyalakan atau mematikan saklar listrik apapun — bisa memicu percikan.",
      "Jauhkan motor dari sumber api: rokok, motor panas lain, kompor.",
      "Dorong motor ke area terbuka yang berventilasi baik.",
      "Jangan dikendarai — hubungi bengkel atau jasa derek segera.",
      "Jika bau bensin sangat kuat di ruang tertutup, segera evakuasi dan buka ventilasi.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: false,
    nomorDarurat: "113 (jika ada api atau di area tertutup)",
    laranganDiagnostik: [
      "Jangan coba mencari sumber bocor sendiri — memperparah tumpahan.",
      "Jangan menyalakan ulang motor.",
      "Jangan menambal sendiri selang atau tangki yang bocor.",
    ],
  },

  // ── Skenario 3: Rem Blong Total ──────────────────────────────────────────
  {
    id: "rem_blong",
    level: "BAHAYA_AKTIF",
    nama: "Rem Blong Total",
    keywords: [
      "rem blong",
      "rem tidak berfungsi",
      "tidak bisa berhenti",
      "rem mati",
      "rem gagal",
      "injak rem tidak ada respon",
      "tuas rem amblas",
      "rem amblas",
      "rem kosong",
      "rem tidak ada respon",
      "blong total",
      "motor tidak bisa berhenti",
    ],
    excludeKeywords: [
      "rem bunyi",
      "rem berdecit",
      "rem agak",
      "rem kurang",
      "rem sedikit",
      "kampas rem",
      "minyak rem",
      "setel rem",
    ],
    instruksiSegera: [
      "Jika motor masih bergerak: turunkan gigi secara bertahap untuk engine braking.",
      "Lepaskan gas perlahan — jangan panik dan jangan belok mendadak.",
      "Jika ada rem yang masih berfungsi sebagian, gunakan dengan sangat hati-hati.",
      "Arahkan ke pinggir jalan atau area aman secara bertahap.",
      "Setelah berhenti di tempat aman: matikan mesin, jangan dikendarai lagi.",
      "Hubungi bengkel atau jasa derek — JANGAN berkendara ke bengkel sendiri.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: true,
    nomorDarurat: "110 (Polisi) jika di jalan raya / tol",
    laranganDiagnostik: [
      "Jangan berkendara lebih jauh meski dengan kecepatan rendah.",
      "Jangan mencoba memperbaiki rem sendiri di pinggir jalan.",
      "Jangan memompa tuas rem berulang kali — tidak efektif untuk rem hidraulis yang bocor.",
    ],
  },

  // ── Skenario 4: Stang / Kemudi Tidak Responsif ───────────────────────────
  {
    id: "kemudi_gagal",
    level: "BAHAYA_AKTIF",
    nama: "Kemudi Tidak Responsif",
    keywords: [
      "stang patah",
      "kemudi buntu",
      "stang tidak bisa belok",
      "setang tidak bisa belok",
      "stang keras total",
      "fork patah",
      "segitiga patah",
      "suspensi depan patah",
      "motor tidak bisa belok",
      "setang oblak parah tidak bisa dikendalikan",
      "kehilangan kendali kemudi",
    ],
    excludeKeywords: [
      "stang sedikit",
      "stang agak",
      "stang oblak ringan",
      "bearing stang",
      "setel stang",
      "ganti stang",
      "modif stang",
    ],
    instruksiSegera: [
      "Hentikan motor perlahan di tempat aman — jangan rem mendadak.",
      "Kurangi gas secara bertahap sambil menjaga keseimbangan.",
      "Matikan mesin setelah berhenti di tempat yang aman.",
      "JANGAN dikendarai dalam kondisi apapun — risiko kehilangan kendali fatal.",
      "Hubungi bengkel atau jasa derek. Minta diderek, bukan didorong jika suspensi terlibat.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: true,
    nomorDarurat: "110 (Polisi) jika di jalan raya",
    laranganDiagnostik: [
      "Jangan coba 'merasakan' apakah masih bisa belok dengan berkendara perlahan.",
      "Jangan berkendara ke bengkel sendiri meski jarak dekat.",
    ],
  },

  // ── Skenario 5: Ban Pecah Saat Berkendara ───────────────────────────────
  {
    id: "ban_pecah",
    level: "BAHAYA_AKTIF",
    nama: "Ban Pecah Saat Berkendara",
    keywords: [
      "ban meledak",
      "ban pecah saat jalan",
      "ban pecah waktu jalan",
      "ban tiba-tiba kempis saat jalan",
      "ban hilang tekanan mendadak",
      "ban kempes mendadak saat jalan",
      "ban pecah saat berkendara",
      "motor oleng tiba-tiba karena ban",
      "ban meledak saat berkendara",
      "ban blowout",
    ],
    excludeKeywords: [
      "ban bocor",
      "ban kempes",
      "ban kempis",
      "tambal ban",
      "ganti ban",
      "tekanan ban",
      "cek ban",
      "ban aus",
      "ban tipis",
    ],
    instruksiSegera: [
      "Jangan panik dan JANGAN rem mendadak — motor akan oleng berbahaya.",
      "Pegang stang dengan kuat menggunakan kedua tangan.",
      "Lepaskan gas perlahan, biarkan motor melambat dengan sendirinya.",
      "Arahkan ke pinggir jalan secara sangat bertahap.",
      "Setelah berhenti: nyalakan lampu hazard atau sein, posisikan diri jauh dari jalur kendaraan.",
      "Hubungi tambal ban atau jasa derek — JANGAN dikendarai dalam kondisi ban rusak.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: true,
    nomorDarurat: "110 (Polisi) jika di jalan tol atau raya padat",
    laranganDiagnostik: [
      "Jangan berkendara ke tempat tambal ban meski jarak dekat — ban rusak bisa merusak pelek.",
      "Jangan mengganti ban di tengah jalan raya tanpa pengaman yang memadai.",
    ],
  },

  // ── Skenario 6: Mesin Overheat Parah ────────────────────────────────────
  {
    id: "overheat_parah",
    level: "BAHAYA_AKTIF",
    nama: "Mesin Overheat Parah",
    keywords: [
      "mesin sangat panas",
      "overheat",
      "uap dari mesin",
      "uap keluar dari radiator",
      "radiator bocor",
      "coolant habis mendadak",
      "cairan radiator keluar",
      "mesin mengeluarkan uap",
      "bau hangus dari mesin parah",
      "mesin terlalu panas tidak bisa jalan",
      "temperatur mesin sangat tinggi",
      "indikator suhu merah menyala",
    ],
    excludeKeywords: [
      "mesin agak panas",
      "mesin terasa panas",
      "panas biasa",
      "normal panas",
      "cek radiator",
      "ganti coolant",
      "isi coolant",
    ],
    instruksiSegera: [
      "Segera pinggirkan motor dan matikan mesin.",
      "JANGAN langsung menyentuh mesin — tunggu minimal 20–30 menit.",
      "JANGAN membuka tutup radiator saat mesin panas — cairan panas bisa menyemprot dan menyebabkan luka bakar serius.",
      "Biarkan mesin mendingin secara alami di tempat yang berventilasi.",
      "Jangan menyalakan ulang sebelum diperiksa mekanik.",
      "Hubungi bengkel atau jasa derek.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: false,
    laranganDiagnostik: [
      "Jangan tambahkan air dingin ke radiator atau mesin yang masih panas.",
      "Jangan menyalakan ulang motor.",
      "Jangan membuka tutup radiator atau oil cap saat mesin masih panas.",
    ],
  },

  // ── Skenario 7: Asap Tebal dari Mesin ───────────────────────────────────
  {
    id: "asap_tebal",
    level: "BAHAYA_AKTIF",
    nama: "Asap Tebal dari Mesin",
    keywords: [
      "asap tebal",
      "asap hitam pekat",
      "asap putih tebal",
      "asap biru tebal",
      "asap banyak keluar",
      "motor berasap parah",
      "knalpot ngebul parah",
      "asap memenuhi jalan",
      "asap sangat banyak",
      "asap tidak berhenti",
    ],
    excludeKeywords: [
      "asap putih tipis",
      "asap tipis",
      "embun",
      "asap pagi",
      "asap sedikit",
      "knalpot sedikit berasap",
    ],
    instruksiSegera: [
      "Segera pinggirkan dan matikan motor.",
      "Jangan menyalakan ulang — asap tebal menandakan pembakaran tidak normal atau kebocoran serius.",
      "Jauhi motor jika asap tidak berhenti setelah dimatikan — potensi kebakaran.",
      "Hubungi bengkel atau jasa derek — jangan dikendarai.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: false,
    nomorDarurat: "113 (jika asap disertai api atau bau bensin kuat)",
    laranganDiagnostik: [
      "Jangan berkendara lebih jauh untuk 'melihat apakah berhenti sendiri'.",
      "Jangan menyalakan ulang motor sebelum sumber asap diketahui.",
    ],
  },

  // ── Skenario 8: Suspensi / Rangka Rusak Struktural ──────────────────────
  {
    id: "kerusakan_struktural",
    level: "BAHAYA_AKTIF",
    nama: "Kerusakan Struktural Motor",
    keywords: [
      "rangka retak",
      "frame bengkok",
      "bodi patah",
      "suspensi patah",
      "shock depan patah",
      "fork bengkok parah",
      "motor patah",
      "kerangka motor rusak",
      "arm patah",
      "swingarm patah",
      "subframe patah",
      "rangka bengkok",
    ],
    excludeKeywords: [
      "baut patah",
      "clip patah",
      "plastik patah",
      "spion patah",
      "lampu patah",
      "sein patah",
      "behel patah",
      "footstep patah",
    ],
    instruksiSegera: [
      "JANGAN dikendarai dalam kondisi apapun — risiko kehilangan kendali total.",
      "Hubungi bengkel atau jasa derek segera.",
      "Jangan mencoba 'uji coba' apakah masih bisa dipakai meski dengan kecepatan rendah.",
      "Motor dalam kondisi tidak layak jalan hingga diperiksa dan diperbaiki oleh mekanik.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: false,
    laranganDiagnostik: [
      "Jangan berkendara meski dengan kecepatan rendah.",
      "Jangan mencoba meluruskan atau memperbaiki rangka sendiri.",
    ],
  },

  // ── Skenario 9: Korsleting / Kelistrikan Berbahaya ──────────────────────
  {
    id: "korsleting",
    level: "BAHAYA_AKTIF",
    nama: "Korsleting / Kelistrikan Berbahaya",
    keywords: [
      "kabel terbakar",
      "kabel hangus",
      "bau kabel terbakar",
      "bau kabel hangus",
      "percikan dari kabel",
      "percikan api dari kabel",
      "konsleting",
      "korsleting",
      "hubung singkat",
      "asap dari panel listrik",
      "aki meledak",
      "bau gosong kelistrikan",
      "panel listrik panas sekali",
      "kabel bercabang dan keluar asap",
    ],
    excludeKeywords: [
      "lampu tidak nyala",
      "sein tidak nyala",
      "soket copot",
      "kabel gas",
      "kabel kopling",
      "kabel rem",
      "kabel speedometer",
    ],
    instruksiSegera: [
      "Segera matikan kunci kontak.",
      "Jika aman dijangkau: cabut kabel aki dari terminal negatif (kabel hitam) terlebih dahulu.",
      "JANGAN menyentuh kabel yang terlihat terbakar atau mengeluarkan percikan.",
      "Jauhkan dari sumber air — air tidak boleh disiramkan ke korsleting listrik.",
      "Jangan menyalakan ulang sebelum sistem kelistrikan diperiksa total oleh mekanik listrik.",
    ],
    bolehDikendarai: false,
    butuhLayananDarurat: false,
    nomorDarurat: "113 (jika ada api dari korsleting)",
    laranganDiagnostik: [
      "Jangan coba menyalakan motor kembali.",
      "Jangan memeriksa kabel tanpa alat proteksi (sarung tangan karet).",
      "Jangan menambal kabel yang terbakar dengan isolasi biasa tanpa perbaikan menyeluruh.",
    ],
  },
];

// ─── Fungsi Utama: Deteksi Darurat ────────────────────────────────────────────

/**
 * Periksa apakah teks mengandung sinyal situasi darurat.
 *
 * Strategi:
 * 1. Gabungkan pesan terbaru + 2 riwayat percakapan terakhir untuk konteks.
 * 2. Normalisasi teks: lowercase + normalisasi unicode.
 * 3. Periksa setiap skenario: keyword match → exclude keyword check.
 * 4. Kembalikan skenario pertama yang cocok (urutan = prioritas).
 *
 * @param message  - Pesan terbaru dari pengguna
 * @param history  - Riwayat percakapan (role + content)
 * @returns SafetyCheckResult
 */
export function checkEmergency(
  message: string,
  history: Array<{ role: string; content: string }>
): SafetyCheckResult {
  // Gabungkan pesan + 2 riwayat terakhir untuk konteks percakapan
  const contextParts = [
    message,
    ...history
      .slice(-2)
      .filter((h) => h.role === "user")
      .map((h) => h.content),
  ];

  const normalizedText = contextParts
    .join(" ")
    .toLowerCase()
    .normalize("NFC") // Normalisasi unicode Indonesia (é, ñ, dll.)
    .replace(/\s+/g, " ") // Normalisasi whitespace
    .trim();

  // ponytail: reorder skenario untuk kabel alih-alih rule engine komprehensif; upgrade saat ada skenario konflik baru
  const scenarios = normalizedText.includes("kabel")
    ? [
        ...EMERGENCY_SCENARIOS.filter((s) => s.id === "korsleting"),
        ...EMERGENCY_SCENARIOS.filter((s) => s.id !== "korsleting"),
      ]
    : EMERGENCY_SCENARIOS;

  for (const scenario of scenarios) {
    // Cek apakah ada keyword yang cocok
    const hasKeyword = scenario.keywords.some((kw) =>
      normalizedText.includes(kw.toLowerCase())
    );
    if (!hasKeyword) continue;

    // Cek apakah ada exclude keyword yang membatalkan trigger
    const hasExclude = scenario.excludeKeywords?.some((kw) =>
      normalizedText.includes(kw.toLowerCase())
    );
    if (hasExclude) continue;

    // Skenario ditemukan
    return {
      isEmergency: scenario.level === "BAHAYA_AKTIF",
      scenario,
      level: scenario.level,
    };
  }

  return { isEmergency: false, scenario: null, level: null };
}

// ─── Fungsi Pembangun Respons Darurat ─────────────────────────────────────────

/**
 * Membangun payload respons darurat yang dikirim ke client.
 * Format ini dikenali oleh DiagnosaApp sebagai jenis "darurat"
 * dan dirender oleh EmergencyCard, bukan ResultCard.
 */
export function buildEmergencyResponse(
  scenario: EmergencyScenario,
  motor: string
): EmergencyResponsePayload {
  return {
    jenis: "darurat",
    motor,
    scenario_id: scenario.id,
    nama_darurat: scenario.nama,
    level: scenario.level,
    instruksi_segera: scenario.instruksiSegera,
    boleh_dikendarai: false,
    butuh_layanan_darurat: scenario.butuhLayananDarurat,
    nomor_darurat: scenario.nomorDarurat ?? null,
    larangan_diagnostik: scenario.laranganDiagnostik,
    disclaimer:
      "Ini adalah respons keselamatan otomatis berdasarkan deskripsi yang Anda berikan. " +
      "Prioritaskan keselamatan diri dan orang lain. " +
      "Jika situasi tidak sesuai, hubungi mekanik atau layanan darurat.",
  };
}

// ─── Fungsi Safety Flag Enforcer ──────────────────────────────────────────────

/**
 * Validasi dan paksakan safety flags pada output AI.
 * Mencegah AI menghasilkan instruksi DIY berbahaya untuk komponen kritis.
 *
 * Dijalankan SETELAH output Gemini diterima, SEBELUM dikembalikan ke client.
 */

const CRITICAL_SAFETY_KEYWORDS = [
  // Sistem rem
  "rem", "brake", "kaliper", "minyak rem", "kampas rem",
  // Sistem bahan bakar
  "bensin", "solar", "bahan bakar", "injektor", "karburator",
  "tangki", "selang bensin",
  // Sistem kelistrikan
  "kelistrikan", "kabel", "aki", "accu", "cdi", "ecu", "alternator",
];

export function enforceSafetyFlags<
  T extends {
    jenis: string;
    bisa_diy?: boolean;
    langkah_diy?: string[];
    wajib_ke_bengkel?: boolean;
    keputusan?: { label: string; alasan: string };
    tingkat_keparahan?: string;
  }
>(output: T, message: string, motor: string): T {
  if (output.jenis !== "hasil") return output;

  const textToCheck = `${message} ${motor}`.toLowerCase();
  const isCritical = CRITICAL_SAFETY_KEYWORDS.some((kw) =>
    textToCheck.includes(kw)
  );

  if (!isCritical) return output;

  // Paksakan safety flags untuk komponen kritis
  return {
    ...output,
    bisa_diy: false,
    langkah_diy: [],
    wajib_ke_bengkel: true,
    tingkat_keparahan:
      output.tingkat_keparahan === "ringan" ? "sedang" : output.tingkat_keparahan,
    keputusan: output.keputusan
      ? {
          ...output.keputusan,
          label: "Wajib ke bengkel",
        }
      : output.keputusan,
  };
}

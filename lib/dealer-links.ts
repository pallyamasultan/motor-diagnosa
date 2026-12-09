/**
 * Tautan pencarian bengkel resmi berdasarkan merek motor.
 * Hanya membuka Google Maps — tidak menyimpan daftar bengkel di aplikasi.
 */

const DEALER_QUERY: Record<string, string> = {
  honda: "AHASS terdekat",
  yamaha: "Yamaha dealer terdekat",
  suzuki: "Suzuki dealer terdekat",
  kawasaki: "Kawasaki dealer terdekat",
};

export function getDealerSearch(motor: string): { query: string; url: string } {
  const brand = motor.trim().toLowerCase().split(/\s+/)[0] ?? "";
  const query = DEALER_QUERY[brand] ?? "dealer motor resmi terdekat";

  return {
    query,
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  };
}

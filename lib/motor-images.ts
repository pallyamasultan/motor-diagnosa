import type { BrandId, MotorModel, MotorType } from "@/knowledge/motor-data";
import { MOTOR_PHOTO_KEYS } from "./motor-photo-manifest";

/**
 * Pemetaan terpusat untuk aset gambar motor & logo dealer.
 *
 * Konvensi path (drop-in):
 *   - Logo dealer asli   : /public/brands/<id>.png  (mis. brands/honda.png)
 *   - Foto motor asli    : /public/motor/<brandId>/<modelId>.png
 *   - Siluet placeholder : /public/motor/types/<type>.svg
 *
 * Semua fungsi di sini mengembalikan path "sumber kebenaran" yang dipakai
 * oleh komponen <BrandLogo> dan <MotorImage>. Saat file asli belum ada,
 * komponen akan otomatis jatuh ke fallback (siluet / inisial berwarna).
 */

/** Path logo dealer (asli) berdasarkan id brand. */
export function brandLogoPath(brandId: BrandId | string): string {
  return `/brands/${brandId}.png`;
}

/**
 * Path foto motor (asli) berdasarkan brand + id model.
 * File asli cukup di-drop ke folder yang sesuai; jika belum ada,
 * komponen akan memakai siluet tipe motor sebagai fallback.
 */
export function motorImagePath(brandId: BrandId | string, modelId: string): string {
  return `/motor/${brandId}/${modelId}.png`;
}

/**
 * Apakah foto asli model ini benar-benar ada di public/motor?
 * Dipakai agar komponen tidak memicu request 404 untuk foto yang belum tersedia.
 */
export function hasMotorPhoto(
  brandId: BrandId | string,
  modelId: string
): boolean {
  return MOTOR_PHOTO_KEYS.has(`${brandId}/${modelId}`);
}

/** Path siluet placeholder berdasarkan tipe motor. */
export function typeSilhouettePath(type: MotorType | string): string {
  const slug = type.toLowerCase();
  return `/motor/types/${slug}.svg`;
}

/** Label ramah untuk tipe motor (dipakai di atribut alt). */
export function typeLabel(type: MotorType | string): string {
  return `${type} motor`;
}

/** Alt text foto motor. */
export function motorAltText(brandName: string, model: MotorModel): string {
  return `${brandName} ${model.name} — tipe ${model.type}`;
}

/** Alt text logo dealer. */
export function brandAltText(brandName: string): string {
  return `Logo dealer ${brandName}`;
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { BrandData, MotorModel } from "@/knowledge/motor-data";
import {
  motorImagePath,
  typeSilhouettePath,
  motorAltText,
  hasMotorPhoto,
} from "@/lib/motor-images";

type MotorImageSrc = "png" | "svg" | "fallback";

interface MotorImageProps {
  brand: BrandData;
  model: MotorModel;
  /** Kelas untuk membungkus rasio/kontainer gambar. */
  className?: string;
  /** Rasio tampilan kontainer. */
  ratio?: "wide" | "square" | "card";
  priority?: boolean;
}

const RATIO: Record<NonNullable<MotorImageProps["ratio"]>, string> = {
  wide: "aspect-[16/9]",
  square: "aspect-square",
  card: "aspect-[4/3]",
};

/**
 * Gambar motor per tipe/model.
 * Urutan: foto asli → siluet tipe → ikon generik.
 */
export function MotorImage({
  brand,
  model,
  className = "",
  ratio = "card",
  priority = false,
}: MotorImageProps) {
  const [src, setSrc] = useState<MotorImageSrc>(() =>
    // Hanya coba PNG jika manifest mendeteksi fotonya ada. Ini menghindari
    // request 404 untuk model yang belum punya foto asli.
    hasMotorPhoto(brand.id, model.id) ? "png" : "svg"
  );
  const imgRef = useRef<HTMLImageElement>(null);
  const r = RATIO[ratio];

  const alt = motorAltText(brand.name, model);

  /**
   * Jika foto gagal dimuat sebelum React sempat hidrasi, event `onError`
   * tidak selalu terpanggil. Periksa sekali setelah mount agar fallback
   * siluet tetap muncul dan tidak menyisakan ikon gambar rusak.
   */
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth === 0) {
      setSrc((prev) => (prev === "png" ? "svg" : "fallback"));
    }
  }, [src]);

  if (src === "fallback") {
    return (
      <div
        className={`${r} ${className} flex w-full items-center justify-center border border-line bg-surface text-faint`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-12 w-12 opacity-40"
          aria-hidden="true"
        >
          <path d="M17.5 4a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM19 10.5h-3.25L13 8.75V12H6.5A2.5 2.5 0 004 14.5v2A1.5 1.5 0 005.5 18a2 2 0 104 0h5a2 2 0 104 0 1.5 1.5 0 001.5-1.5v-5.5a.5.5 0 00-.5-.5z" />
        </svg>
      </div>
    );
  }

  const imageSrc =
    src === "png"
      ? motorImagePath(brand.id, model.id)
      : typeSilhouettePath(model.type);

  return (
    <div
      className={`${r} ${className} relative w-full overflow-hidden border border-line bg-surface`}
    >
      <Image
        ref={imgRef}
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        className="object-contain p-4 opacity-90"
        sizes="(max-width: 640px) 100vw, 400px"
        onError={() => setSrc((prev) => (prev === "png" ? "svg" : "fallback"))}
        unoptimized
      />
    </div>
  );
}

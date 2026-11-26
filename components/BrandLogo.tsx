"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { BrandData } from "@/knowledge/motor-data";
import { brandLogoPath, brandAltText } from "@/lib/motor-images";

type BrandLogoSrc = "png" | "svg" | "fallback";

interface BrandLogoProps {
  brand: BrandData;
  size?: "sm" | "md" | "lg" | "xl";
  /** Tampilkan teks nama brand di samping logo (opsional). */
  withName?: boolean;
  /** Hanya gambar logo, tanpa chip putih. Cocok untuk kartu/etalase. */
  bare?: boolean;
  className?: string;
}

const SIZE: Record<
  NonNullable<BrandLogoProps["size"]>,
  { box: string; pad: string; text: string; initial: string }
> = {
  sm: { box: "h-8 w-8", pad: "p-0.5", text: "text-sm", initial: "text-sm" },
  md: { box: "h-11 w-11", pad: "p-1", text: "text-base", initial: "text-lg" },
  lg: { box: "h-16 w-16", pad: "p-1.5", text: "text-lg", initial: "text-2xl" },
  xl: { box: "h-20 w-20", pad: "p-2", text: "text-xl", initial: "text-3xl" },
};

/**
 * Logo dealer (Honda / Yamaha / Suzuki / Kawasaki).
 * Logo asli berwarna gelap, jadi selalu ditempatkan di atas chip putih agar
 * tetap terbaca pada tema terang maupun gelap.
 */
export function BrandLogo({
  brand,
  size = "md",
  withName = false,
  bare = false,
  className = "",
}: BrandLogoProps) {
  const [src, setSrc] = useState<BrandLogoSrc>("png");
  const imgRef = useRef<HTMLImageElement>(null);
  const s = SIZE[size];

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth === 0) {
      setSrc((prev) => (prev === "png" ? "svg" : "fallback"));
    }
  }, [src]);

  const fallback = (
    <div
      className={`${s.box} ${brand.color} flex shrink-0 items-center justify-center font-black text-white`}
    >
      <span className={s.initial}>{brand.name[0]}</span>
    </div>
  );

  const isPng = src === "png";

  if (bare) {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        {src === "fallback" ? (
          <span
            className={`flex h-full w-full items-center justify-center font-black text-white ${brand.color}`}
          >
            <span className={s.initial}>{brand.name[0]}</span>
          </span>
        ) : (
          <Image
            ref={imgRef}
            src={isPng ? brandLogoPath(brand.id) : `/brands/${brand.id}.svg`}
            alt={brandAltText(brand.name)}
            width={240}
            height={240}
            className="h-full w-full object-contain"
            onError={() => setSrc((prev) => (prev === "png" ? "svg" : "fallback"))}
            unoptimized
          />
        )}
      </span>
    );
  }

  if (src === "fallback") {
    return withName ? (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        {fallback}
        <span className={`font-extrabold text-ink ${s.text}`}>{brand.name}</span>
      </span>
    ) : (
      fallback
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`${s.box} ${s.pad} flex shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-line`}
      >
        <Image
          ref={imgRef}
          src={isPng ? brandLogoPath(brand.id) : `/brands/${brand.id}.svg`}
          alt={brandAltText(brand.name)}
          width={160}
          height={160}
          className="h-full w-full object-contain"
          onError={() => setSrc((prev) => (prev === "png" ? "svg" : "fallback"))}
          unoptimized
        />
      </span>
      {withName && (
        <span className={`font-extrabold text-ink ${s.text}`}>{brand.name}</span>
      )}
    </span>
  );
}

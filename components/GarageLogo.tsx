import Image from "next/image";
import Link from "next/link";

interface GarageLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "hero";
  withLink?: boolean;
}

export function GarageLogo({
  className = "",
  size = "md",
  withLink = true,
}: GarageLogoProps) {
  const sizeMap = {
    sm:   { width: 140, height: 59,  hClass: "h-8 w-auto"               },
    md:   { width: 180, height: 76,  hClass: "h-10 w-auto"              },
    lg:   { width: 240, height: 101, hClass: "h-14 w-auto"              },
    hero: { width: 360, height: 152, hClass: "h-24 sm:h-28 md:h-32 w-auto" },
  };

  const { width, height, hClass } = sizeMap[size];

  const content = (
    <div className={`inline-flex items-center select-none ${className}`}>
      {/* Versi gelap (teks krem) */}
      <Image
        src="/logo-garage77-new.png"
        alt="GARAGE 77 — AI Auto Care"
        width={width}
        height={height}
        priority={size === "hero" || size === "md"}
        className={`${hClass} hidden object-contain transition-transform duration-300 hover:scale-[1.02] dark:block`}
      />
      {/* Versi terang (teks hitam) */}
      <Image
        src="/logo-garage77-ink.png"
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        priority={size === "hero" || size === "md"}
        className={`${hClass} object-contain transition-transform duration-300 hover:scale-[1.02] dark:hidden`}
      />
    </div>
  );

  if (withLink) {
    return (
      <Link href="/" className="inline-block focus:outline-none" aria-label="GARAGE 77 Beranda">
        {content}
      </Link>
    );
  }

  return content;
}

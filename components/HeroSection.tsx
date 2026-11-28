"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { MOTOR_DATA, type BrandData } from "@/knowledge/motor-data";

type BrandSlide = {
  kind: "brand";
  id: BrandData["id"];
  name: string;
  href: string;
  count: number;
  description: string;
  brand: BrandData;
};

type AllSlide = {
  kind: "all";
  id: "all";
  name: string;
  href: string;
  count: number;
  description: string;
};

type Slide = BrandSlide | AllSlide;

const BRAND_DESCRIPTION: Record<BrandData["id"], string> = {
  honda: "Matic irit sampai sport harian. Dari BeAT sampai CBR.",
  yamaha: "Mesin halus dan responsif. Dari NMAX sampai R25.",
  suzuki: "Ringan, irit, dan mudah dirawat untuk pemakaian harian.",
  kawasaki: "Karakter tegas untuk sport dan offroad.",
};

const TOTAL_MODEL = Object.values(MOTOR_DATA).reduce(
  (total, brand) => total + brand.models.length,
  0
);

const BRAND_ORDER: BrandData["id"][] = ["honda", "yamaha", "suzuki", "kawasaki"];

const SLIDES: Slide[] = [
  ...BRAND_ORDER.map((id) => {
    const brand = MOTOR_DATA[id];
    return {
      kind: "brand" as const,
      id: brand.id,
      name: brand.name,
      href: `/motor#brand-${brand.id}`,
      count: brand.models.length,
      description: BRAND_DESCRIPTION[brand.id],
      brand,
    };
  }),
  {
    kind: "all",
    id: "all",
    name: "Semua motor",
    href: "/motor",
    count: TOTAL_MODEL,
    description: "Seluruh merek dan tipe dalam satu katalog.",
  },
];

const INITIAL_ACTIVE = 0;

/**
 * Hero utama bergaya etalase dealer: logo merek bisa digeser ke kiri/kanan,
 * diklik, atau dipindah dengan tombol panah.
 */
export function HeroSection() {
  const [active, setActive] = useState(INITIAL_ACTIVE);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(1024);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragXRef = useRef(0);
  const dragRef = useRef({
    startX: 0,
    startY: 0,
    active: false,
    moved: false,
    pointerId: null as number | null,
    pressedIndex: null as number | null,
  });

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const measure = () => setStageWidth(node.getBoundingClientRect().width);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const total = SLIDES.length;
  const compact = stageWidth < 640;
  const visibleRadius = compact ? 1 : 2;
  const spacing = Math.max(compact ? 100 : 120, Math.min(235, stageWidth * 0.185));
  const tileSize = Math.max(156, Math.min(218, stageWidth * 0.2));

  const move = (direction: 1 | -1) => {
    setActive((current) => (current + direction + total) % total);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    // Simpan tile yang ditekan. Pointer capture membuat event click tidak
    // selalu sampai ke <button>, jadi tap dipilih manual di finishDrag.
    const tile = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-slide-index]"
    );

    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      active: true,
      moved: false,
      pointerId: event.pointerId,
      pressedIndex: tile ? Number(tile.dataset.slideIndex) : null,
    };
    dragXRef.current = 0;
    setDragX(0);
    setDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer sudah tidak aktif (mis. tap sangat cepat) — abaikan.
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    if (dragRef.current.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - dragRef.current.startX;
    const deltaY = event.clientY - dragRef.current.startY;

    if (!dragRef.current.moved && Math.abs(deltaX) > 7) {
      dragRef.current.moved = true;
    }

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      event.preventDefault();
      const resisted = Math.max(-spacing * 1.5, Math.min(spacing * 1.5, deltaX));
      dragXRef.current = resisted;
      setDragX(resisted);
    }
  };

  const finishDrag = (cancelled = false) => {
    if (!dragRef.current.active) return;

    dragRef.current.active = false;
    dragRef.current.pointerId = null;
    const delta = dragXRef.current;
    const { moved, pressedIndex } = dragRef.current;

    setDragging(false);

    if (cancelled) {
      dragXRef.current = 0;
      setDragX(0);
      return;
    }

    if (Math.abs(delta) > Math.max(36, spacing * 0.22)) {
      move(delta < 0 ? 1 : -1);
    } else if (!moved && pressedIndex !== null) {
      // Tap/klik singkat: pilih dealer yang ditekan.
      setActive(pressedIndex);
    }

    if (moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 320);
    }

    dragXRef.current = 0;
    setDragX(0);
  };

  const handleTileClick = (index: number) => {
    if (dragRef.current.moved) return;
    setActive(index);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const activeSlide = SLIDES[active];

  return (
    <section
      aria-labelledby="hero-title"
      className="bg-paper px-3 pb-3 pt-3 sm:px-5 sm:pb-5 sm:pt-5"
    >
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[26px] border border-white/10 bg-[#070707] text-white shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9)] sm:rounded-[34px]">
        {/* Cahaya hangat khas garage, bukan gradien neon. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 78% 54% at 50% 76%, rgba(255,140,0,0.14), transparent 68%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent"
        />

        <div className="relative px-4 pb-7 pt-9 sm:px-8 sm:pb-9 sm:pt-11 lg:pt-12">
          <div className="text-center">
            <p className="kicker flex items-center justify-center gap-2 text-accent">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              Asisten motor harian · Indonesia
            </p>
            <h1
              id="hero-title"
              className="display mt-4 text-[clamp(2.7rem,11.5vw,8.3rem)] leading-[0.82] text-white"
            >
              GARAGE <span className="text-accent">77</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/50 sm:mt-5 sm:text-base">
              Pilih merek motormu. Geser logo ke kiri atau kanan untuk melihat
              dealer lain, lalu mulai dari motor yang paling kamu kenal.
            </p>
          </div>

          {/* Etalase logo dealer */}
          <div
            ref={stageRef}
            role="region"
            aria-roledescription="korsel"
            aria-label="Pilih merek motor"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={() => finishDrag(false)}
            onPointerCancel={() => finishDrag(true)}
            onLostPointerCapture={() => finishDrag(true)}
            onDragStart={(event) => event.preventDefault()}
            tabIndex={0}
            className="relative mt-6 h-[230px] touch-pan-y select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mt-8 sm:h-[300px]"
            style={{ cursor: dragging ? "grabbing" : "grab" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
              style={{
                background:
                  "radial-gradient(ellipse 62% 70% at 50% 100%, rgba(255,140,0,0.18), transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[12%] top-[72%] h-px bg-white/5"
            />

            {SLIDES.map((slide, index) => {
              const rawOffset = (index - active + total) % total;
              const offset = rawOffset > total / 2 ? rawOffset - total : rawOffset;
              const distance = Math.abs(offset);

              if (distance > visibleRadius) return null;

              const scale = distance === 0 ? 1 : distance === 1 ? 0.7 : 0.46;
              const opacity = distance === 0 ? 1 : distance === 1 ? 0.66 : 0.26;

              return (
                <button
                  key={slide.id}
                  type="button"
                  data-slide-index={index}
                  draggable={false}
                  onClick={() => handleTileClick(index)}
                  aria-label={`Pilih ${slide.name}`}
                  aria-current={index === active ? "true" : undefined}
                  className="hero-slide absolute left-1/2 top-1/2 block"
                  style={{
                    width: tileSize,
                    height: tileSize,
                    opacity,
                    zIndex: 20 - distance,
                    transform: `translate(-50%, -50%) translateX(${
                      offset * spacing + dragX
                    }px) scale(${scale})`,
                    transition: dragging
                      ? "none"
                      : "transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
                  }}
                >
                  <span
                    className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26px] bg-[#F7F3EA] ring-1 ring-black/10 sm:rounded-[32px] ${
                      distance === 0
                        ? "shadow-[0_35px_70px_-24px_rgba(255,140,0,0.55)] ring-2 ring-accent"
                        : "shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85)]"
                    }`}
                  >
                    {distance === 0 && (
                      <>
                        <span className="absolute left-4 top-4 font-mono text-[9px] tracking-[0.16em] text-black/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="absolute bottom-4 right-4 font-mono text-[8px] uppercase tracking-[0.16em] text-black/30">
                          {slide.kind === "brand" ? "Dealer" : "Katalog"}
                        </span>
                      </>
                    )}

                    {slide.kind === "brand" ? (
                      <BrandLogo
                        brand={slide.brand}
                        bare
                        size="xl"
                        className="h-[62%] w-[62%]"
                      />
                    ) : (
                      <span className="flex flex-col items-center">
                        <span className="display text-[clamp(2.8rem,6vw,4.2rem)] leading-none text-[#0A0A0A]">
                          77<span className="text-accent">.</span>
                        </span>
                        <span className="mt-2 font-mono text-[8px] uppercase tracking-[0.18em] text-black/40">
                          Semua merek
                        </span>
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Keterangan dealer aktif */}
          <div
            className="relative mt-1 text-center sm:mt-0"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-6 bg-accent/60" aria-hidden="true" />
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className="h-px w-6 bg-accent/60" aria-hidden="true" />
            </div>
            <p className="display mt-2 text-3xl text-white sm:text-4xl">
              {activeSlide.name}
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-white/45 sm:text-sm">
              {activeSlide.description}
            </p>
            <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              {activeSlide.count} tipe motor
            </p>
          </div>

          {/* Navigasi korsel */}
          <div className="relative mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Dealer sebelumnya"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-accent hover:text-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 12H5M11 18l-6-6 6-6"
                />
              </svg>
            </button>

            <div className="relative h-6 w-44 sm:w-64" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
              <span
                className="hero-progress absolute left-0 top-1/2 h-px -translate-y-1/2 bg-accent transition-[width] duration-500"
                style={{ width: `${(active / (total - 1)) * 100}%` }}
              />
              <span
                className="hero-progress absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(255,140,0,0.14)] transition-[left] duration-500"
                style={{ left: `${(active / (total - 1)) * 100}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Dealer berikutnya"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-accent hover:text-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M13 6l6 6-6 6"
                />
              </svg>
            </button>
          </div>

          <p className="mt-1.5 text-center font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">
            Geser logo · klik dealer · atau pakai panah
          </p>

          {/* Aksi */}
          <div className="relative mt-5 flex flex-col items-stretch justify-center gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <Link
              href={activeSlide.href}
              className="btn btn-accent w-full sm:w-auto"
            >
              {activeSlide.kind === "brand"
                ? `Lihat motor ${activeSlide.name}`
                : "Lihat semua motor"}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 12h16M14 6l6 6-6 6"
                />
              </svg>
            </Link>
            <Link
              href="/diagnosa"
              className="btn w-full border border-white/20 text-white hover:border-white hover:bg-white hover:text-[#070707] sm:w-auto"
            >
              Mulai diagnosa
            </Link>
          </div>
        </div>

        {/* Strip kecil penutup panel */}
        <div className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/10 px-4 py-3.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30 sm:px-8">
          <span>Honda / Yamaha / Suzuki / Kawasaki</span>
          <span>{TOTAL_MODEL} tipe motor terdaftar</span>
        </div>
      </div>
    </section>
  );
}

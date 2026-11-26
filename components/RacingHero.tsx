"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { CheckeredFlag } from "./CheckeredFlag";

export interface HeroBike {
  id: string;
  name: string;
  brand: "Honda" | "Yamaha" | "Kawasaki" | "Suzuki";
  modelYear: string;
  category: string;
  engine: string;
  power: string;
  image: string;
  accent: string;
  description: string;
}

export const HERO_BIKES: HeroBike[] = [
  {
    id: "cbr250rr-sp",
    name: "Honda CBR250RR SP",
    brand: "Honda",
    modelYear: "2023",
    category: "Super Sport 250cc",
    engine: "249.7cc Parallel Twin DOHC 8-Valve",
    power: "42 PS @ 13.000 RPM",
    image: "/hero-bikes/cbr250rr-sp.jpg",
    accent: "#FF8C00",
    description: "Total Control — Throttle by Wire & Quick Shifter",
  },
  {
    id: "cbr250rr-racing",
    name: "Honda CBR250RR ARRC AP250",
    brand: "Honda",
    modelYear: "Championship Spec",
    category: "Racing Track Edition",
    engine: "249.7cc ARRC Tuned Spec",
    power: "Gerry Salim #31 Champion Livery",
    image: "/hero-bikes/cbr250rr-racing.jpg",
    accent: "#FF6B00",
    description: "Juara Asia Road Racing Championship AP250",
  },
  {
    id: "ninja250-race",
    name: "Kawasaki Ninja 250",
    brand: "Kawasaki",
    modelYear: "2018-2024",
    category: "Sport Fairing 250cc",
    engine: "249cc Liquid-Cooled Parallel Twin",
    power: "39 PS @ 12.500 RPM",
    image: "/hero-bikes/ninja250-race.jpg",
    accent: "#00E070",
    description: "High-Revving Performance & Assist Slipper Clutch",
  },
  {
    id: "yamaha-r25",
    name: "Yamaha YZF-R25",
    brand: "Yamaha",
    modelYear: "Racing Heritage",
    category: "Supersport 250cc",
    engine: "250cc 2-Cylinder DOHC Fuel Injection",
    power: "36 PS @ 12.000 RPM",
    image: "/hero-bikes/yamaha-r25.jpg",
    accent: "#0099FF",
    description: "R-Series Racing DNA with Upside Down Suspension",
  },
  {
    id: "suzuki-gsxr",
    name: "Suzuki GSX-R150",
    brand: "Suzuki",
    modelYear: "Race Edition",
    category: "Lightweight Sport",
    engine: "147.3cc DOHC 4-Valve Water-Cooled",
    power: "19.2 PS @ 10.500 RPM",
    image: "/hero-bikes/suzuki-gsxr.jpg",
    accent: "#FFB000",
    description: "Best Power-to-Weight Ratio in 150cc Class",
  },
  {
    id: "cbr250rr-red",
    name: "Honda CBR250RR Racing Red",
    brand: "Honda",
    modelYear: "Aero Winglet Edition",
    category: "Super Sport Twin",
    engine: "249.7cc High Compression Engine",
    power: "Dual Exhaust & Riding Modes",
    image: "/hero-bikes/cbr250rr-red.jpg",
    accent: "#FF4500",
    description: "Aggressive Aerodynamic Cowling & Inverted Forks",
  },
];

const ROTATION_INTERVAL = 4500; // 4.5 seconds per slide

export function RacingHero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentBike = HERO_BIKES[currentIndex];
  const nextIndex = (currentIndex + 1) % HERO_BIKES.length;
  const nextBike = HERO_BIKES[nextIndex];

  // Auto-slide effect
  useEffect(() => {
    if (isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    setProgress(0);
    const startTime = Date.now();
    const intervalMs = 50;

    progressIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / ROTATION_INTERVAL) * 100);
      setProgress(pct);
    }, intervalMs);

    timerRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_BIKES.length);
    }, ROTATION_INTERVAL);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentIndex, isPaused]);

  const goToSlide = (idx: number) => {
    setCurrentIndex(idx);
    setProgress(0);
  };

  const nextSlide = () => {
    goToSlide((currentIndex + 1) % HERO_BIKES.length);
  };

  const prevSlide = () => {
    goToSlide((currentIndex - 1 + HERO_BIKES.length) % HERO_BIKES.length);
  };

  return (
    <section
      className="relative w-full bg-black overflow-hidden border-b border-[#1c1c1c]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ─── Ambient Glow Background ─── */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[500px] h-[400px] bg-[#FF8C00]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-1/3 w-[600px] h-[300px] bg-[#FF8C00]/6 rounded-full blur-[160px] pointer-events-none" />

      {/* ─── Edge Double Chevron (Inspired by Reference Image Left Edge) ─── */}
      <div className="hidden lg:flex flex-col gap-2 absolute left-4 top-24 z-20 text-[#FF8C00] select-none opacity-80 animate-pulse">
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
          <path d="M7 6l6 6-6 6M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* ─── Checkered Flag Decorations (Top-Center/Left & Bottom-Left) ─── */}
      <div className="absolute top-0 left-0 md:left-24 z-10 w-64 md:w-80 pointer-events-none">
        <CheckeredFlag position="top" className="w-full h-auto" />
      </div>
      <div className="absolute bottom-0 left-0 z-10 w-48 md:w-64 pointer-events-none">
        <CheckeredFlag position="bottom" className="w-full h-auto" />
      </div>

      {/* ─── Main Content Container ─── */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[560px]">

          {/* ═════════════════════════════════════════════════════════════════
              LEFT COLUMN: SPEED DEMONS UNLEASHED STYLE TYPOGRAPHY & CTA
             ═════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-6 z-20 flex flex-col justify-center">

            {/* Top Badge: Racing Block pattern + Brand Label */}
            <div className="flex items-center gap-3 mb-6">
              {/* Mini Racing Checkerboard Icon */}
              <div className="grid grid-cols-3 gap-0.5 w-6 h-4 p-0.5 bg-[#141414] border border-[#FF8C00]/40 rounded-sm">
                <span className="bg-[#FF8C00]" />
                <span className="bg-transparent" />
                <span className="bg-[#FF8C00]" />
                <span className="bg-transparent" />
                <span className="bg-[#FF8C00]" />
                <span className="bg-transparent" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.25em] text-[#FF8C00]">
                GARAGE 77 // MOTOR SPORT &amp; AI CARE
              </span>
            </div>

            {/* Massive Racing Typography (Italic, Condensed Bold) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black italic tracking-tighter text-white uppercase leading-[0.95] mb-5">
              SPEED &amp; CARE<br />
              <span className="text-[#FF8C00] drop-shadow-[0_0_35px_rgba(255,140,0,0.45)]">
                UNLEASHED
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base md:text-lg font-medium text-[#A3A3A3] leading-relaxed mb-8 max-w-xl">
              Diagnosa keluhan motor sport &amp; harian dalam hitungan detik. Temukan akar masalah mesin, estimasi biaya bengkel riil, dan panduan modifikasi visual berbasis AI.
            </p>

            {/* CTA Buttons — Speed Demons Red block button converted to RACING ORANGE #FF8C00 */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="/diagnosa"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FF8C00] hover:bg-[#FF7A00] text-black font-black text-sm uppercase tracking-wider rounded-md transition-all duration-200 shadow-[0_0_28px_rgba(255,140,0,0.4)] hover:shadow-[0_0_40px_rgba(255,140,0,0.65)] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>MULAI DIAGNOSA</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>

              <Link
                href="/motor"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#0d0d0d] hover:bg-[#151515] text-white hover:text-[#FF8C00] font-bold text-sm uppercase tracking-wider rounded-md border border-[#262626] hover:border-[#FF8C00]/60 transition-all duration-200"
              >
                <span>KATALOG MOTOR</span>
                <span className="text-[#666] group-hover:text-[#FF8C00]">›</span>
              </Link>
            </div>

            {/* Sub-Footer Line from Reference: www.garage77.id + Orange Chevrons */}
            <div className="flex items-center gap-6 pt-4 border-t border-[#1a1a1a]/80">
              <div className="flex flex-col">
                <span className="text-xs font-mono font-bold tracking-wider text-[#888]">
                  www.garage77.id
                </span>
                <span className="text-[10px] text-[#555] tracking-wide">
                  Platform Asisten Motor #1 Indonesia
                </span>
              </div>

              {/* Red Chevrons from reference turned Orange: >>>> */}
              <div className="flex items-center gap-1 text-[#FF8C00]">
                <span className="inline-block w-2.5 h-4 bg-[#FF8C00] clip-chevron" />
                <span className="inline-block w-2.5 h-4 bg-[#FF8C00] clip-chevron" />
                <span className="inline-block w-2.5 h-4 bg-[#FF8C00] clip-chevron opacity-80" />
                <span className="inline-block w-2.5 h-4 bg-[#FF8C00] clip-chevron opacity-50" />
              </div>
            </div>

          </div>

          {/* ═════════════════════════════════════════════════════════════════
              RIGHT COLUMN: REAL-TIME SLANTED MOTORCYCLE RACING PANELS
             ═════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-6 relative w-full h-[360px] sm:h-[440px] lg:h-[500px] select-none">

            {/* Slanted Container Mask */}
            <div className="relative w-full h-full flex sm:gap-3 overflow-hidden rounded-xl border border-[#222]">

              {/* Diagonal Divider Accent Ribbon (Orange glowing slash) */}
              <div
                className="hidden sm:block absolute -top-10 -bottom-10 left-[62%] w-2 bg-[#FF8C00] z-20 shadow-[0_0_20px_#FF8C00] pointer-events-none"
                style={{
                  transform: "skewX(-14deg)",
                }}
              />

              {/* ─── PRIMARY SLANTED PANEL (Active Motorcycle) ─── */}
              <div
                className="relative h-full w-full sm:flex-1 overflow-hidden group cursor-pointer"
                style={{
                  clipPath: undefined,
                }}
                onClick={nextSlide}
                title="Klik untuk melihat motor berikutnya"
              >
                {/* Active Bike Photo with Ken Burns slow zoom */}
                <div className="relative w-full h-full">
                  <Image
                    key={currentBike.id}
                    src={currentBike.image}
                    alt={currentBike.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transform transition-transform duration-[4500ms] ease-out scale-100 group-hover:scale-105"
                  />
                  {/* High contrast racing gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
                </div>

                {/* Bike Info Telemetry Overlay (Bottom-Left) */}
                <div className="absolute bottom-5 left-5 right-6 sm:right-12 z-10 text-white">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-[#FF8C00] text-black">
                      {currentBike.brand}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#FF8C00] tracking-wide">
                      {currentBike.category}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-2xl font-black italic uppercase tracking-tight text-white drop-shadow-md">
                    {currentBike.name}
                  </h3>

                  <p className="text-xs text-[#d1d1d1] font-mono mt-0.5 line-clamp-1">
                    {currentBike.engine} • {currentBike.power}
                  </p>

                  <div className="mt-2 text-[10px] text-[#FF8C00]/90 font-medium italic flex items-center gap-1.5">
                    <span>⚡ {currentBike.description}</span>
                  </div>
                </div>

                {/* Live Realtime Indicator Pulse */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#333]">
                  <span className="w-2 h-2 rounded-full bg-[#FF8C00] animate-ping" />
                  <span className="text-[10px] font-mono font-bold tracking-wider text-[#FF8C00]">
                    LIVE SHOWCASE
                  </span>
                </div>
              </div>

              {/* ─── SECONDARY SLANTED PANEL (Next Queued Bike Preview) ─── */}
              <div
                className="hidden sm:block relative w-[36%] h-full overflow-hidden cursor-pointer group"
                style={{
                  clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)",
                }}
                onClick={nextSlide}
                title={`Selanjutnya: ${nextBike.name} (Klik untuk buka)`}
              >
                <div className="relative w-full h-full">
                  <Image
                    key={nextBike.id}
                    src={nextBike.image}
                    alt={nextBike.name}
                    fill
                    sizes="(max-width: 768px) 40vw, 25vw"
                    className="object-cover object-center filter grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 brightness-75 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
                </div>

                {/* Next preview badge */}
                <div className="absolute top-4 right-4 z-10 px-2 py-0.5 rounded bg-black/80 border border-[#333] text-[9px] font-mono text-[#888] group-hover:text-[#FF8C00] transition-colors">
                  NEXT »
                </div>

                {/* Next Bike Preview label */}
                <div className="absolute bottom-5 right-4 left-10 z-10 text-right">
                  <p className="text-[10px] uppercase font-bold text-[#FF8C00]">Next Up</p>
                  <p className="text-xs font-black text-white italic truncate">{nextBike.name}</p>
                </div>
              </div>

              {/* ─── Telemetry Real-time Auto-Slide Progress Bar ─── */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1a1a1a] z-30">
                <div
                  className="h-full bg-gradient-to-r from-[#FF8C00] to-[#FFA733] transition-all duration-75 ease-linear shadow-[0_0_8px_#FF8C00]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* ─── Navigation Arrows ─── */}
              <div className="absolute top-4 right-4 sm:right-20 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  aria-label="Motor Sebelumnya"
                  className="w-8 h-8 rounded-full bg-black/75 hover:bg-[#FF8C00] hover:text-black text-white border border-[#333] hover:border-[#FF8C00] flex items-center justify-center transition-all duration-150 backdrop-blur-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  aria-label="Motor Berikutnya"
                  className="w-8 h-8 rounded-full bg-black/75 hover:bg-[#FF8C00] hover:text-black text-white border border-[#333] hover:border-[#FF8C00] flex items-center justify-center transition-all duration-150 backdrop-blur-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

            </div>

            {/* ─── Bike Selector Pills (Interactive Tabs Below Slider) ─── */}
            <div className="flex items-center justify-between gap-2 mt-4 px-1 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5">
                {HERO_BIKES.map((bike, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={bike.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`px-3 py-1.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-150 border whitespace-nowrap ${
                        isActive
                          ? "bg-[#FF8C00] text-black border-[#FF8C00] shadow-[0_0_12px_rgba(255,140,0,0.5)]"
                          : "bg-[#0c0c0c] text-[#777] border-[#1e1e1e] hover:border-[#FF8C00]/50 hover:text-white"
                      }`}
                    >
                      <span className="opacity-60 mr-1">0{idx + 1}</span>
                      <span>{bike.brand}</span>
                    </button>
                  );
                })}
              </div>

              {/* Status info: Playing / Paused */}
              <span className="hidden sm:inline-block text-[10px] font-mono text-[#555] uppercase tracking-wider whitespace-nowrap pl-2">
                {isPaused ? "⏸ DIHENTIKAN" : "▶ OTOMATIS BERGANTIAN"}
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

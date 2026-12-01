"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import type { ResultData } from "@/components/ResultCard";
import { DiagnosaResultCard } from "@/components/DiagnosaResultCard";
import { EmergencyCard } from "@/components/EmergencyCard";
import { BrandLogo } from "@/components/BrandLogo";
import {
  MOTOR_DATA,
  type BrandId,
  type MotorModel,
} from "@/knowledge/motor-data";
import { saveRiwayat } from "@/lib/riwayat";
import type { EmergencyResponsePayload } from "@/lib/safety";

// ──────────────────────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────────────────────
interface TanyaMessage {
  id: string;
  role: "assistant";
  kind: "tanya";
  pertanyaan: string;
  opsi: string[];
}

interface HasilMessage {
  id: string;
  role: "assistant";
  kind: "hasil";
  data: ResultData;
}

interface UserMessage {
  id: string;
  role: "user";
  kind: "text";
  content: string;
}

interface ErrorMessage {
  id: string;
  role: "assistant";
  kind: "error";
  content: string;
}

interface DaruratMessage {
  id: string;
  role: "assistant";
  kind: "darurat";
  data: EmergencyResponsePayload;
}

type ChatMessage =
  | UserMessage
  | TanyaMessage
  | HasilMessage
  | ErrorMessage
  | DaruratMessage;

interface HistoryEntry {
  role: "user" | "assistant";
  content: string;
}

const LS_MOTOR_KEY = "motor_diagnosa_motor";
const SS_HISTORY_KEY = "motor_diagnosa_history";

const BRAND_DEALER: Record<BrandId, string> = {
  honda: "Astra Motor",
  yamaha: "Garpu Tala",
  suzuki: "Indomobil",
  kawasaki: "KMI Motor",
};

const BRAND_ORDER: BrandId[] = ["honda", "yamaha", "suzuki", "kawasaki"];

/**
 * Pilihan model populer per merek. Hanya untuk memperpendek daftar chip —
 * semua model tetap bisa diakses lewat tombol "Lihat semua model".
 */
const FEATURED_MODELS: Record<BrandId, { id: string; label: string }[]> = {
  honda: [
    { id: "vario-160", label: "Vario 160" },
    { id: "vario", label: "Vario 125" },
    { id: "beat", label: "BeAT eSP" },
    { id: "scoopy", label: "Scoopy" },
    { id: "pcx-160", label: "PCX 160" },
    { id: "genio-110", label: "Genio 110" },
    { id: "adv-160", label: "ADV 160" },
  ],
  yamaha: [
    { id: "nmax-155", label: "NMAX 155" },
    { id: "aerox-155", label: "Aerox 155" },
    { id: "nmax-turbo", label: "NMAX Turbo" },
    { id: "lexi-lx-155", label: "Lexi LX 155" },
    { id: "mio-m3", label: "Mio M3" },
    { id: "freego", label: "FreeGo" },
  ],
  suzuki: [
    { id: "avenis-125", label: "Avenis 125" },
    { id: "burgman-street-125ex", label: "Burgman Street 125EX" },
    { id: "satria-f150", label: "Satria F150" },
    { id: "nex-crossover", label: "Nex Crossover" },
    { id: "address", label: "Address" },
    { id: "saluto-125", label: "Saluto 125" },
  ],
  kawasaki: [
    { id: "klx-230sm", label: "KLX 230SM" },
    { id: "ninja-zx-25r", label: "Ninja ZX-25R" },
    { id: "ninja-250", label: "Ninja 250" },
    { id: "z250", label: "Z250" },
    { id: "d-tracker-150", label: "D-Tracker 150" },
    { id: "klx-150", label: "KLX 150" },
  ],
};

const QUICK_COMPLAINTS = [
  { label: "CVT Gredeg", text: "CVT gredeg" },
  { label: "Aki Tekor", text: "Aki tekor" },
  { label: "Stang Berat / Komstir", text: "Stang berat / komstir" },
  { label: "Tarikan Ngempos", text: "Tarikan ngempos" },
];

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

function findMotor(motor: string) {
  for (const key of Object.keys(MOTOR_DATA) as BrandId[]) {
    const brand = MOTOR_DATA[key];
    const model = brand.models.find(
      (item) => `${brand.name} ${item.name}` === motor
    );
    if (model) return { brandId: key, brand, model };
  }
  return null;
}

// ──────────────────────────────────────────────────────────────────────────────
// Ikon
// ──────────────────────────────────────────────────────────────────────────────
function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function WrenchIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.6-.5-.5-2.6 2.2-2.2Z"
      />
    </svg>
  );
}

function DatabaseIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path
        strokeLinecap="round"
        d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"
      />
    </svg>
  );
}

function MicIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path strokeLinecap="round" d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

function PaperclipIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m20.5 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.4 3.4 0 0 1 4.8 4.8l-8.5 8.5a1.8 1.8 0 0 1-2.5-2.5l7.8-7.8"
      />
    </svg>
  );
}

function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
      />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// 1. Hero / breadcrumb
// ──────────────────────────────────────────────────────────────────────────────
function StepIndicator({ step }: { step: number }) {
  const steps = ["Motor", "Keluhan", "Hasil"];
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
        Alur Diagnosa
      </p>
      <div className="mt-3 flex items-start">
        {steps.map((label, index) => {
          const number = index + 1;
          const done = number < step;
          const active = number === step;
          return (
            <React.Fragment key={label}>
              {index > 0 && (
                <span className="mt-3.5 flex-1 text-center text-[#D1D5DB]" aria-hidden="true">
                  <ArrowRightIcon className="mx-auto h-3.5 w-3.5" />
                </span>
              )}
              <div className="flex w-[62px] shrink-0 flex-col items-center gap-1.5 text-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                    active || done
                      ? "bg-[#FF6B00] text-white"
                      : "border border-[#E5E7EB] bg-white text-[#9CA3AF]"
                  }`}
                >
                  {done ? <CheckIcon className="h-4 w-4" /> : number}
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    active || done ? "text-[#1A1A1A]" : "text-[#9CA3AF]"
                  }`}
                >
                  {label}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

function DiagnosaHero({ step }: { step: number }) {
  return (
    <section className="border-b border-[#E5E7EB] bg-[#F3F4F6]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
          <Link
            href="/"
            className="font-medium text-[#6B7280] transition-colors hover:text-[#FF6B00]"
          >
            GARAGE77
          </Link>
          <span className="text-[#9CA3AF]" aria-hidden="true">
            &gt;
          </span>
          <span className="font-semibold text-[#1A1A1A]">Diagnosa Mandiri</span>
        </nav>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FDE4D2] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF6B00] sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" aria-hidden="true" />
              Sistem Diagnosa Mekanik Komunitas
            </span>

            <h1 className="mt-4 max-w-[640px] text-[clamp(2rem,4.2vw,3.15rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#1A1A1A]">
              Diagnosa Masalah Motor Mandiri
            </h1>

            <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-[#6B7280]">
              Cari tahu penyebab gejala motor sebelum ke bengkel agar tidak
              digetok harga onderdil.
            </p>
          </div>

          <StepIndicator step={step} />
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// 2. Pilih motor
// ──────────────────────────────────────────────────────────────────────────────
function MotorPicker({
  activeBrand,
  onBrandChange,
  motor,
  onSelect,
  onUbahSpesifikasi,
}: {
  activeBrand: BrandId;
  onBrandChange: (brand: BrandId) => void;
  motor: string;
  onSelect: (motorName: string) => void;
  onUbahSpesifikasi: () => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const brand = MOTOR_DATA[activeBrand];
  const selected = motor ? findMotor(motor) : null;

  const featured: { label: string; model: MotorModel }[] = [];
  for (const item of FEATURED_MODELS[activeBrand]) {
    const model = brand.models.find((entry) => entry.id === item.id);
    if (model) featured.push({ label: item.label, model });
  }

  const chips = showAll
    ? brand.models.map((model) => ({ label: model.name, model }))
    : featured;

  return (
    <section id="pilih-motor" className="scroll-mt-24 bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-bold text-white">
              1
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6B00]">
                Tahap Awal
              </p>
              <h2 className="mt-1 text-[clamp(1.45rem,2.5vw,1.9rem)] font-extrabold tracking-[-0.03em] text-[#1A1A1A]">
                Pilih Motor Kamu
              </h2>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1.5 text-[11px] font-semibold text-[#4B5563]">
            <DatabaseIcon className="h-3.5 w-3.5 text-[#FF6B00]" />
            Database Skutik &amp; Bebek Terupdate
          </span>
        </div>

        <div className="mt-6 rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6">
          {/* Merk pabrikan */}
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
            Merk Pabrikan
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {BRAND_ORDER.map((id) => {
              const item = MOTOR_DATA[id];
              const active = id === activeBrand;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onBrandChange(id);
                    setShowAll(false);
                  }}
                  aria-pressed={active}
                  className={`group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors sm:p-4 ${
                    active
                      ? "border-[#FF6B00] bg-[#FFF7F0]"
                      : "border-[#E5E7EB] bg-white hover:border-[#FF6B00]/60"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-[#E5E7EB]">
                    <BrandLogo brand={item} size="sm" bare />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-extrabold uppercase tracking-[0.02em] text-[#1A1A1A]">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-[#6B7280]">
                      {BRAND_DEALER[id]}
                    </span>
                  </span>
                  {active && (
                    <span className="hidden h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white sm:flex">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Model */}
          <div className="mt-6 border-t border-[#E5E7EB] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                Model / Seri Motor
              </p>
              <span className="text-[11px] text-[#9CA3AF]">
                {brand.name} · {brand.models.length} tipe
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {chips.map(({ label, model }) => {
                const motorName = `${brand.name} ${model.name}`;
                const active = motor === motorName;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => onSelect(motorName)}
                    aria-pressed={active}
                    title={`${motorName} · ${model.tahun}`}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#FF6B00] bg-[#FF6B00] text-white"
                        : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#FF6B00] hover:text-[#FF6B00]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="mt-3 text-[11px] font-semibold text-[#FF6B00] hover:underline"
            >
              {showAll
                ? "Tampilkan pilihan populer"
                : `Lihat semua model ${brand.name} (${brand.models.length})`}
            </button>
          </div>

          {/* Spesifikasi aktif */}
          <div className="mt-6 flex flex-col gap-3 rounded-xl bg-[#F3F4F6] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#FF6B00] ring-1 ring-[#E5E7EB]">
                <WrenchIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  Spesifikasi Aktif untuk Analisa
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-[#1A1A1A]">
                  {selected ? (
                    <>
                      Dipilih: {selected.brand.name} {selected.model.name}{" "}
                      <span className="font-normal text-[#6B7280]">
                        (Tahun {selected.model.tahun})
                      </span>
                    </>
                  ) : (
                    <span className="font-normal text-[#6B7280]">
                      Belum dipilih — pilih model motor di atas.
                    </span>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onUbahSpesifikasi}
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-[#FF6B00] hover:underline sm:self-auto"
            >
              Ubah Spesifikasi
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// 3. Chat keluhan
// ──────────────────────────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="anim-fade-in flex items-start gap-2.5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF7F0] text-[#FF6B00] ring-1 ring-[#FDE4D2]">
        <WrenchIcon className="h-4 w-4" />
      </span>
      <div>
        <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
          <span className="font-semibold text-[#1A1A1A]">Pak Eko</span>
          <span aria-hidden="true">·</span>
          <span>sedang mengetik…</span>
        </div>
        <div className="mt-1 inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-[#E5E7EB] bg-white px-4 py-3">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF6B00]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF6B00] [animation-delay:0.15s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF6B00] [animation-delay:0.3s]" />
        </div>
      </div>
    </div>
  );
}

function GreetingBubble() {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF7F0] text-[#FF6B00] ring-1 ring-[#FDE4D2]">
        <WrenchIcon className="h-4 w-4" />
      </span>
      <div className="max-w-[88%]">
        <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
          <span className="font-semibold text-[#1A1A1A]">Pak Eko</span>
          <span aria-hidden="true">·</span>
          <span>Baru saja</span>
        </div>
        <div className="mt-1 rounded-2xl rounded-tl-md border border-[#E5E7EB] bg-white px-4 py-3 text-sm leading-relaxed text-[#1A1A1A]">
          Halo! Saya Pak Eko, mekanik kepala GARAGE77. Ceritakan keluhan motor
          kamu dengan bahasa sehari-hari — misalnya bunyi, getaran, atau tarikan
          yang berubah. Saya bantu tebak penyebabnya sebelum kamu ke bengkel.
        </div>
      </div>
    </div>
  );
}

function ChatBubble({
  message,
  onQuickReply,
  isLastAI,
}: {
  message: ChatMessage;
  onQuickReply: (text: string) => void;
  isLastAI: boolean;
}) {
  if (message.kind === "hasil") return null;

  if (message.role === "user") {
    return (
      <div className="anim-fade-in flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#FF6B00] px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="anim-fade-in flex items-start gap-2.5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF7F0] text-[#FF6B00] ring-1 ring-[#FDE4D2]">
        <WrenchIcon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
          <span className="font-semibold text-[#1A1A1A]">Pak Eko</span>
          <span aria-hidden="true">·</span>
          <span>Mekanik GARAGE77</span>
        </div>

        <div className="mt-1 space-y-2">
          {message.kind === "tanya" && (
            <>
              <div className="rounded-2xl rounded-tl-md border border-[#E5E7EB] bg-white px-4 py-3 text-sm leading-relaxed text-[#1A1A1A]">
                {message.pertanyaan}
              </div>
              {isLastAI && (
                <div className="flex flex-wrap gap-2">
                  {message.opsi.map((opsi, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => onQuickReply(opsi)}
                      className="rounded-full border border-[#FFD6B8] bg-[#FFF7F0] px-3 py-1.5 text-xs font-medium text-[#B54708] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
                    >
                      {opsi}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {message.kind === "darurat" && <EmergencyCard data={message.data} />}

          {message.kind === "error" && (
            <div className="rounded-xl border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]">
              {message.content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ChatPanel({
  motor,
  motorSet,
  messages,
  isLoading,
  input,
  onInputChange,
  onKeyDown,
  onSend,
  onQuickReply,
  onQuickComplaint,
  onGantiMotor,
  lastAIMessageId,
  textareaRef,
  scrollRef,
}: {
  motor: string;
  motorSet: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
  input: string;
  onInputChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onSend: () => void;
  onQuickReply: (text: string) => void;
  onQuickComplaint: (text: string) => void;
  onGantiMotor: () => void;
  lastAIMessageId?: string;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  scrollRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <section
      id="chat-keluhan"
      className="scroll-mt-24 border-y border-[#E5E7EB] bg-[#F3F4F6]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-bold text-white">
              2
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6B00]">
                Gejala &amp; Kerusakan
              </p>
              <h2 className="mt-1 text-[clamp(1.45rem,2.5vw,1.9rem)] font-extrabold tracking-[-0.03em] text-[#1A1A1A]">
                Chat Box Keluhan Motor
              </h2>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ABEFC6] bg-[#ECFDF3] px-3 py-1.5 text-[11px] font-semibold text-[#067647]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#12B76A]" aria-hidden="true" />
            Mekanik Virtual Standby
          </span>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          {/* Header chat */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white">
                <WrenchIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight text-[#1A1A1A]">
                  Pak Eko
                </p>
                <p className="text-[11px] text-[#6B7280]">
                  Mekanik Kepala GARAGE77
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-2.5 py-1 text-[10px] font-semibold text-[#067647]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#12B76A]" aria-hidden="true" />
                Online
              </span>
              {motorSet && (
                <button
                  type="button"
                  onClick={onGantiMotor}
                  className="text-[11px] font-semibold text-[#6B7280] underline underline-offset-2 transition-colors hover:text-[#FF6B00]"
                >
                  Ganti motor
                </button>
              )}
            </div>
          </div>

          {motorSet && (
            <div className="border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-2 text-[11px] text-[#6B7280] sm:px-5">
              Mendiagnosa:{" "}
              <span className="font-semibold text-[#1A1A1A]">{motor}</span>
            </div>
          )}

          {/* Pesan */}
          <div
            ref={scrollRef}
            className="h-[420px] overflow-y-auto bg-white px-4 py-5 sm:h-[460px] sm:px-6"
          >
            <div className="mx-auto max-w-3xl space-y-5" aria-live="polite">
              <GreetingBubble />

              {messages.map((message) => (
                <ChatBubble
                  key={message.id}
                  message={message}
                  onQuickReply={onQuickReply}
                  isLastAI={message.id === lastAIMessageId}
                />
              ))}

              {isLoading && <TypingIndicator />}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] px-3 py-4 sm:px-5">
            <div className="mx-auto max-w-3xl">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-2 transition-colors focus-within:border-[#FF6B00]">
                <div className="flex items-end gap-1.5">
                  <div className="flex shrink-0 items-center gap-0.5 pb-0.5">
                    <button
                      type="button"
                      title="Fitur rekam suara segera hadir"
                      aria-label="Rekam suara (segera hadir)"
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#FF6B00]"
                    >
                      <MicIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      title="Fitur lampiran segera hadir"
                      aria-label="Lampirkan foto (segera hadir)"
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#FF6B00]"
                    >
                      <PaperclipIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <textarea
                    ref={textareaRef}
                    id="chat-input"
                    rows={1}
                    value={input}
                    onChange={onInputChange}
                    onKeyDown={onKeyDown}
                    disabled={!motorSet || isLoading}
                    placeholder={
                      motorSet
                        ? "Ceritakan keluhan motor kamu… (Enter untuk kirim)"
                        : "Pilih motor dulu di atas untuk mulai bercerita…"
                    }
                    className="max-h-[120px] min-h-9 flex-1 resize-none bg-transparent px-1 py-2 text-sm leading-relaxed text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ height: "auto" }}
                  />

                  <button
                    type="button"
                    id="send-button"
                    onClick={onSend}
                    disabled={!motorSet || isLoading || !input.trim()}
                    className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#FF6B00] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#E85F00] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Kirim
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-[#6B7280]">
                  Sering ditanyakan:
                </span>
                {QUICK_COMPLAINTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onQuickComplaint(item.text)}
                    className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-medium text-[#4B5563] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
                  >
                    #{item.label}
                  </button>
                ))}
              </div>

              <p className="mt-2 text-center text-[10px] text-[#9CA3AF]">
                Estimasi awal AI, bukan pengganti pemeriksaan mekanik.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// 4. Hasil diagnosa (placeholder sebelum ada hasil)
// ──────────────────────────────────────────────────────────────────────────────
function HasilPlaceholder({ loading }: { loading: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="flex flex-col gap-4 border-b border-[#E5E7EB] p-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-sm font-bold text-[#9CA3AF]">
            3
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Kesimpulan Mekanik
            </p>
            <h2 className="text-xl font-extrabold tracking-[-0.02em] text-[#1A1A1A]">
              Hasil Analisa Diagnosa
            </h2>
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#6B7280]">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              loading ? "animate-pulse bg-[#FF6B00]" : "bg-[#9CA3AF]"
            }`}
            aria-hidden="true"
          />
          {loading ? "Menganalisa keluhan…" : "Menunggu keluhan"}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF7F0] text-[#FF6B00] ring-1 ring-[#FDE4D2]">
          <WrenchIcon className="h-6 w-6" />
        </span>
        <p className="mt-4 text-base font-bold text-[#1A1A1A]">
          {loading ? "Pak Eko sedang menganalisa keluhanmu…" : "Hasil analisa belum tersedia"}
        </p>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6B7280]">
          {loading
            ? "Mohon tunggu sebentar. Hasil akan muncul otomatis setelah analisa selesai."
            : "Pilih motor lalu ceritakan keluhanmu di chat. Setelah itu, kemungkinan penyebab, rekomendasi sparepart, dan estimasi biaya akan muncul di sini."}
        </p>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// 5. Banner bengkel rekanan
// ──────────────────────────────────────────────────────────────────────────────
function PartnerBanner() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-16 pt-2 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 rounded-2xl border border-[#FDE4D2] bg-[#FFF7F0] p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white">
              <PinIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold leading-snug text-[#1A1A1A] sm:text-base">
                Mau servis bergaransi di Bengkel Rekanan GARAGE77?
              </p>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#6B7280]">
                Tunjukkan lembar diagnosa ini di kasir untuk klaim diskon jasa
                servis 15%.
              </p>
            </div>
          </div>

          <Link
            href="/tentang#bengkel-title"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-[#1A1A1A] px-5 text-sm font-semibold text-white transition-colors hover:bg-black sm:self-auto"
          >
            Lihat Lokasi Bengkel Terdekat
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main
// ──────────────────────────────────────────────────────────────────────────────
export function DiagnosaApp() {
  const [motor, setMotor] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [askCount, setAskCount] = useState(0);
  const [pendingQuery, setPendingQuery] = useState<string | null>(null);
  const [firstKeluhan, setFirstKeluhan] = useState("");
  const [activeBrand, setActiveBrand] = useState<BrandId>("honda");
  const [resultPulse, setResultPulse] = useState(0);

  const chatScrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const presetMotor = params.get("motor");
    const presetQuery = params.get("q");
    const brandParam = params.get("brand");
    const resolvedBrand =
      brandParam && brandParam in MOTOR_DATA ? (brandParam as BrandId) : null;

    if (presetMotor || presetQuery || resolvedBrand) {
      window.history.replaceState(null, "", "/diagnosa");
    }

    if (presetMotor) {
      setMotor(presetMotor);
      const found = findMotor(presetMotor);
      if (found) setActiveBrand(found.brandId);
      setMessages([]);
      setAskCount(0);
      localStorage.setItem(LS_MOTOR_KEY, presetMotor);
      sessionStorage.removeItem(SS_HISTORY_KEY);
      if (presetQuery) {
        setTimeout(() => sendMessage(presetQuery, presetMotor), 150);
      }
      return;
    }

    if (resolvedBrand) {
      setActiveBrand(resolvedBrand);
      if (presetQuery) {
        setPendingQuery(presetQuery);
      }
      return;
    }

    const savedMotor = localStorage.getItem(LS_MOTOR_KEY);
    if (savedMotor) {
      setMotor(savedMotor);
      const found = findMotor(savedMotor);
      if (found) setActiveBrand(found.brandId);
      if (presetQuery) {
        setMessages([]);
        setAskCount(0);
        sessionStorage.removeItem(SS_HISTORY_KEY);
        setTimeout(() => sendMessage(presetQuery, savedMotor), 150);
        return;
      }
    }

    if (!presetQuery) {
      const savedHistory = sessionStorage.getItem(SS_HISTORY_KEY);
      if (savedHistory) {
        try {
          const { messages: msgs, askCount: ac } = JSON.parse(savedHistory);
          setMessages(msgs);
          setAskCount(ac);
        } catch {
          // Abaikan error parse
        }
      }
    }

    if (presetQuery && !savedMotor) {
      setPendingQuery(presetQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const container = chatScrollRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (motor) {
      sessionStorage.setItem(
        SS_HISTORY_KEY,
        JSON.stringify({ messages, askCount })
      );
    }
  }, [messages, askCount, motor]);

  // Gulir ke kartu hasil begitu analisa baru selesai dibuat.
  useEffect(() => {
    if (resultPulse === 0) return;
    const target = document.getElementById("hasil-diagnosa");
    if (!target) return;
    const timer = window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [resultPulse]);

  const buildHistory = useCallback((msgs: ChatMessage[]): HistoryEntry[] => {
    const result: HistoryEntry[] = [];
    for (const m of msgs) {
      if (m.role === "user") {
        result.push({ role: "user", content: m.content });
      } else if (m.kind === "tanya") {
        result.push({ role: "assistant", content: m.pertanyaan });
      } else if (m.kind === "hasil") {
        result.push({ role: "assistant", content: "[Hasil analisa diberikan]" });
      }
    }
    return result.slice(-10);
  }, []);

  const sendMessage = useCallback(
    async (text: string, motorOverride?: string) => {
      const activeMotor = motorOverride ?? motor;
      const trimmed = text.trim();
      if (!trimmed || isLoading || !activeMotor) return;

      if (!firstKeluhan) {
        setFirstKeluhan(trimmed);
      }

      const userMsg: UserMessage = {
        id: generateId(),
        role: "user",
        kind: "text",
        content: trimmed,
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsLoading(true);

      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }

      try {
        const history = buildHistory(messages);
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ motor: activeMotor, message: trimmed, history, askCount }),
        });

        const data = await response.json();

        if (!response.ok) {
          setMessages((prev) => [
            ...prev,
            {
              id: generateId(),
              role: "assistant",
              kind: "error",
              content: data.error || "Terjadi kesalahan.",
            } as ErrorMessage,
          ]);
          return;
        }

        if (data.jenis === "darurat") {
          // Situasi darurat — tampilkan EmergencyCard, JANGAN simpan ke riwayat
          setMessages((prev) => [
            ...prev,
            {
              id: generateId(),
              role: "assistant",
              kind: "darurat",
              data,
            } as DaruratMessage,
          ]);
          // Tidak increment askCount — darurat bukan giliran tanya
          // Tidak panggil saveRiwayat() — respons darurat bukan diagnosa
        } else if (data.jenis === "tanya") {
          setAskCount((c) => c + 1);
          setMessages((prev) => [
            ...prev,
            {
              id: generateId(),
              role: "assistant",
              kind: "tanya",
              pertanyaan: data.pertanyaan,
              opsi: data.opsi,
            } as TanyaMessage,
          ]);
        } else {
          setAskCount(0);
          const hasilData = data as ResultData;
          setMessages((prev) => [
            ...prev,
            {
              id: generateId(),
              role: "assistant",
              kind: "hasil",
              data: hasilData,
            } as HasilMessage,
          ]);
          setResultPulse((value) => value + 1);
          saveRiwayat(activeMotor, firstKeluhan || trimmed, hasilData);
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: generateId(),
            role: "assistant",
            kind: "error",
            content: "Koneksi gagal. Periksa jaringan Anda.",
          } as ErrorMessage,
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, motor, messages, askCount, buildHistory, firstKeluhan]
  );

  const handleMotorSelect = (motorName: string) => {
    const found = findMotor(motorName);
    if (found) setActiveBrand(found.brandId);
    setMotor(motorName);
    localStorage.setItem(LS_MOTOR_KEY, motorName);
    setMessages([]);
    setAskCount(0);
    setFirstKeluhan("");
    setInput("");
    if (pendingQuery) {
      setPendingQuery(null);
      setTimeout(() => sendMessage(pendingQuery, motorName), 100);
    }
    setTimeout(() => {
      document
        .getElementById("chat-keluhan")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const handleChangeMotor = () => {
    setMotor("");
    setMessages([]);
    setAskCount(0);
    setFirstKeluhan("");
    setInput("");
    localStorage.removeItem(LS_MOTOR_KEY);
    sessionStorage.removeItem(SS_HISTORY_KEY);
    setTimeout(() => {
      document
        .getElementById("pilih-motor")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleUbahSpesifikasi = () => {
    const found = motor ? findMotor(motor) : null;
    if (found) setActiveBrand(found.brandId);
    document
      .getElementById("pilih-motor")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  const handleQuickComplaint = (text: string) => {
    setInput(text);
    window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
      textareaRef.current?.setSelectionRange(text.length, text.length);
    });
  };

  const motorSet = motor.length > 0;
  const lastAIIndex = [...messages]
    .reverse()
    .findIndex((m) => m.role === "assistant");
  const lastAIMessage =
    lastAIIndex !== -1 ? messages[messages.length - 1 - lastAIIndex] : undefined;

  const hasilMessages = messages.filter(
    (message): message is HasilMessage => message.kind === "hasil"
  );
  const latestHasil = hasilMessages[hasilMessages.length - 1];
  const step = latestHasil ? 3 : motorSet ? 2 : 1;

  return (
    <div className="bg-white">
      <DiagnosaHero step={step} />

      <MotorPicker
        activeBrand={activeBrand}
        onBrandChange={setActiveBrand}
        motor={motor}
        onSelect={handleMotorSelect}
        onUbahSpesifikasi={handleUbahSpesifikasi}
      />

      <ChatPanel
        motor={motor}
        motorSet={motorSet}
        messages={messages}
        isLoading={isLoading}
        input={input}
        onInputChange={handleTextareaChange}
        onKeyDown={handleKeyDown}
        onSend={() => sendMessage(input)}
        onQuickReply={(text) => sendMessage(text)}
        onQuickComplaint={handleQuickComplaint}
        onGantiMotor={handleChangeMotor}
        lastAIMessageId={lastAIMessage?.id}
        textareaRef={textareaRef}
        scrollRef={chatScrollRef}
      />

      <section
        id="hasil-analisa"
        aria-label="Hasil analisa diagnosa"
        className="scroll-mt-24 border-t border-[#E5E7EB] bg-[#F3F4F6]"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          {latestHasil ? (
            <DiagnosaResultCard
              key={latestHasil.id}
              data={latestHasil.data}
              motor={motor}
            />
          ) : (
            <HasilPlaceholder loading={isLoading} />
          )}
        </div>
      </section>

      <PartnerBanner />
    </div>
  );
}

export default DiagnosaApp;

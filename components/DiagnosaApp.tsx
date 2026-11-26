"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ResultCard, type ResultData } from "@/components/ResultCard";
import { EmergencyCard } from "@/components/EmergencyCard";
import { BrandLogo } from "@/components/BrandLogo";
import { MotorImage } from "@/components/MotorImage";
import { GarageLogo } from "@/components/GarageLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MOTOR_DATA, type BrandId } from "@/knowledge/motor-data";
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

type ChatMessage = UserMessage | TanyaMessage | HasilMessage | ErrorMessage | DaruratMessage;

interface HistoryEntry {
  role: "user" | "assistant";
  content: string;
}

const LS_MOTOR_KEY = "motor_diagnosa_motor";
const SS_HISTORY_KEY = "motor_diagnosa_history";

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

// ──────────────────────────────────────────────────────────────────────────────
// Header ringkas khusus halaman diagnosa
// ──────────────────────────────────────────────────────────────────────────────
function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-paper px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-4">
        <GarageLogo size="md" />
        <span className="mono-label hidden border-l border-line pl-4 sm:inline">
          Ruang diagnosa
        </span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link href="/" className="btn btn-outline btn-sm hidden sm:inline-flex">
          Beranda
        </Link>
      </div>
    </header>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// SelectionScreen – pemilihan motor
// ──────────────────────────────────────────────────────────────────────────────
function SelectionScreen({
  onSelect,
  initialBrand = null,
}: {
  onSelect: (motorName: string) => void;
  initialBrand?: BrandId | null;
}) {
  const [activeBrand, setActiveBrand] = useState<BrandId | null>(initialBrand);

  if (!activeBrand) {
    return (
      <div className="mx-auto w-full max-w-[1120px] px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid border border-line lg:grid-cols-12">
          {/* Kiri */}
          <div className="flex flex-col justify-between border-b border-line bg-surface p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="accent-bar" />
                <span className="kicker text-accent-deep">Langkah 01 / 03</span>
              </div>
              <h1 className="display mt-6 text-4xl text-ink sm:text-5xl">
                Pilih
                <br />
                <span className="serif-accent text-accent-deep">motormu.</span>
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Setelah motor dipilih, kamu bisa langsung bercerita dengan
                bahasa sehari-hari. Tidak ada akun, tidak ada formulir panjang.
              </p>
            </div>

            <ol className="mt-10 border-t border-line">
              {[
                ["01", "Pilih merek & tipe", "atau langsung tulis modelnya"],
                ["02", "Ceritakan keluhan", "suara, getaran, atau perubahan rasa"],
                ["03", "Baca kartu hasil", "penyebab, biaya, dan saran tindakan"],
              ].map(([nomor, judul, teks]) => (
                <li key={nomor} className="flex gap-3 border-b border-line py-3">
                  <span className="font-mono text-[10px] text-faint">{nomor}</span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{judul}</p>
                    <p className="text-[11px] text-faint">{teks}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Kanan */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-3">
              <p className="mono-label">Merek motor</p>
              <span className="font-mono text-[10px] text-faint">
                {Object.keys(MOTOR_DATA).length} merek
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 border-l border-t border-line">
              {(Object.keys(MOTOR_DATA) as BrandId[]).map((key) => {
                const brand = MOTOR_DATA[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveBrand(key)}
                    className="group flex flex-col items-start justify-between gap-6 border-b border-r border-line bg-paper p-4 text-left transition-colors hover:bg-surface sm:p-5"
                  >
                    <span className="flex h-12 w-12 items-center justify-center bg-white p-1.5 ring-1 ring-line">
                      <BrandLogo brand={brand} size="md" />
                    </span>
                    <span className="w-full">
                      <span className="block text-base font-bold text-ink transition-colors group-hover:text-accent-deep sm:text-lg">
                        {brand.name}
                      </span>
                      <span className="mono-label mt-1 block">
                        {brand.models.length} tipe
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-l-2 border-accent bg-surface px-4 py-3">
              <p className="text-[11px] leading-relaxed text-muted">
                Motormu tidak ada di daftar? Pilih merek terdekat lalu tulis
                modelnya di kolom keluhan.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const brand = MOTOR_DATA[activeBrand];

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid border border-line lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-line bg-surface p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div>
            <button
              type="button"
              onClick={() => setActiveBrand(null)}
              className="link-arrow"
            >
              <span aria-hidden="true">←</span> Ganti merek
            </button>
            <div className="mt-8 flex h-14 w-14 items-center justify-center bg-white p-2 ring-1 ring-line">
              <BrandLogo brand={brand} size="lg" />
            </div>
            <h1 className="display mt-5 text-4xl text-ink sm:text-5xl">
              {brand.name}
            </h1>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Pilih tipe yang paling dekat dengan motormu. Tahun boleh berbeda —
              gejalanya biasanya mirip.
            </p>
          </div>
          <p className="mono-label mt-8 hidden lg:block">
            {String(brand.models.length).padStart(2, "0")} tipe tersedia
          </p>
        </div>

        <div className="flex flex-col p-4 sm:p-6 lg:col-span-7">
          <div className="flex items-baseline justify-between gap-3 pb-3">
            <p className="mono-label">Pilih tipe</p>
            <p className="mono-label lg:hidden">{brand.models.length} tipe</p>
          </div>

          <div className="max-h-[52vh] space-y-2 overflow-y-auto pr-1 lg:max-h-[58vh]">
            {brand.models.map((model) => (
              <button
                key={model.id}
                type="button"
                onClick={() => onSelect(`${brand.name} ${model.name}`)}
                className="group flex w-full items-center gap-3 border border-line bg-paper p-2.5 text-left transition-colors hover:border-accent hover:bg-surface"
              >
                <div className="w-12 shrink-0">
                  <MotorImage brand={brand} model={model} ratio="square" />
                </div>
                <span className="flex-1 pr-2">
                  <span className="block text-sm font-semibold text-ink transition-colors group-hover:text-accent-deep">
                    {model.name}
                  </span>
                  <span className="mono-label mt-0.5 block">
                    {model.type} · {model.tahun}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-xs text-faint transition-colors group-hover:text-accent-deep">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Bar motor (mobile)
// ──────────────────────────────────────────────────────────────────────────────
function MotorBar({
  motor,
  onChangeMotor,
}: {
  motor: string;
  onChangeMotor: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5 md:hidden">
      <div className="min-w-0">
        <p className="mono-label">Motor aktif</p>
        <p className="truncate text-sm font-bold text-ink">{motor}</p>
      </div>
      <button
        type="button"
        onClick={onChangeMotor}
        className="shrink-0 border border-line bg-paper px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent-deep"
      >
        Ganti
      </button>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Sidebar (desktop)
// ──────────────────────────────────────────────────────────────────────────────
function MotorSidebar({
  motor,
  onChangeMotor,
  onSend,
  disabled,
}: {
  motor: string;
  onChangeMotor: () => void;
  onSend: (text: string) => void;
  disabled: boolean;
}) {
  const examples = [
    "Susah hidup pagi hari",
    "Rem bunyi saat diinjak",
    "Tarikan terasa berat",
    "Mau ganti velg racing",
    "Lampu sein tidak menyala",
    "Suara dengung di mesin",
  ];

  return (
    <aside className="hidden h-full w-[272px] shrink-0 flex-col overflow-y-auto border-r border-line bg-surface md:flex">
      <div className="border-b border-line p-5">
        <p className="mono-label">Motor aktif</p>
        <p className="mt-1.5 text-base font-bold leading-tight text-ink">{motor}</p>
        <button
          type="button"
          onClick={onChangeMotor}
          disabled={disabled}
          className="mt-3 w-full border border-line bg-paper py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-muted transition-colors hover:border-accent hover:text-accent-deep disabled:opacity-40"
        >
          Ganti motor
        </button>
      </div>

      <div className="flex-1 p-5">
        <p className="mono-label">Coba tanyakan</p>
        <div className="mt-3 space-y-1.5">
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => onSend(ex)}
              disabled={disabled}
              className="w-full border border-line bg-paper px-3 py-2 text-left text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent-deep disabled:opacity-40"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-line p-5">
        <p className="text-[10px] leading-relaxed text-faint">
          Hasil adalah estimasi awal. Rem, kelistrikan, dan bahan bakar selalu
          ke mekanik.
        </p>
        <Link href="/riwayat" className="link-arrow mt-4">
          Riwayat lokal
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </aside>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// TypingIndicator
// ──────────────────────────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="anim-fade-in flex flex-col gap-2">
      <span className="mono-label">Garage 77</span>
      <div className="max-w-md border border-line bg-surface px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:0.15s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:0.3s]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            Membaca keluhan…
          </span>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// ChatBubble
// ──────────────────────────────────────────────────────────────────────────────
function ChatBubble({
  message,
  onQuickReply,
  isLastAI,
  motor,
}: {
  message: ChatMessage;
  onQuickReply?: (text: string) => void;
  isLastAI: boolean;
  motor?: string;
}) {
  if (message.role === "user") {
    return (
      <div className="anim-fade-in flex justify-end">
        <div className="max-w-[85%] bg-ink px-4 py-2.5 text-sm leading-relaxed text-paper">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2">
        <span className="mono-label">Garage 77</span>

        {message.kind === "tanya" && (
          <div className="max-w-[92%] border border-line bg-surface px-4 py-3">
            <p className="text-sm leading-relaxed text-ink">{message.pertanyaan}</p>
          </div>
        )}

        {message.kind === "hasil" && (
          <div className="w-full border border-line bg-surface p-4 sm:p-5">
            <ResultCard data={message.data} motor={motor} />
          </div>
        )}

        {message.kind === "darurat" && (
          <div className="w-full">
            <EmergencyCard data={message.data} />
          </div>
        )}

        {message.kind === "error" && (
          <div className="max-w-[92%] border-l-2 border-bad bg-bad/5 px-4 py-3">
            <p className="text-sm font-medium text-bad">{message.content}</p>
          </div>
        )}
      </div>

      {message.kind === "tanya" && isLastAI && onQuickReply && (
        <div className="flex flex-wrap gap-2">
          {message.opsi.map((opsi, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onQuickReply(opsi)}
              className="border border-line bg-paper px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent-deep"
            >
              {opsi}
            </button>
          ))}
        </div>
      )}
    </div>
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
  const [presetBrand, setPresetBrand] = useState<BrandId | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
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
      setPresetBrand(resolvedBrand);
      if (presetQuery) {
        setPendingQuery(presetQuery);
      }
      return;
    }

    const savedMotor = localStorage.getItem(LS_MOTOR_KEY);
    if (savedMotor) {
      setMotor(savedMotor);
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
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (motor) {
      sessionStorage.setItem(
        SS_HISTORY_KEY,
        JSON.stringify({ messages, askCount })
      );
    }
  }, [messages, askCount, motor]);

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
    setMotor(motorName);
    setPresetBrand(null);
    localStorage.setItem(LS_MOTOR_KEY, motorName);
    setMessages([]);
    setAskCount(0);
    setFirstKeluhan("");
    if (pendingQuery) {
      setPendingQuery(null);
      setTimeout(() => sendMessage(pendingQuery, motorName), 100);
    }
  };

  const handleChangeMotor = () => {
    setMotor("");
    setPresetBrand(null);
    setMessages([]);
    setAskCount(0);
    setFirstKeluhan("");
    localStorage.removeItem(LS_MOTOR_KEY);
    sessionStorage.removeItem(SS_HISTORY_KEY);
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

  const motorSet = motor.length > 0;

  if (!motorSet) {
    return (
      <div className="min-h-[100dvh] bg-paper">
        <AppHeader />
        <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center">
          <SelectionScreen
            key={presetBrand ?? "all-brands"}
            initialBrand={presetBrand}
            onSelect={handleMotorSelect}
          />
        </div>
      </div>
    );
  }

  const lastAIIndex = [...messages].reverse().findIndex((m) => m.role === "assistant");
  const lastAIMessage =
    lastAIIndex !== -1 ? messages[messages.length - 1 - lastAIIndex] : undefined;

  return (
    <div className="flex h-[100dvh] flex-col bg-paper">
      <AppHeader />

      <div className="flex min-h-0 flex-1 justify-center overflow-hidden">
        <div className="flex w-full max-w-[1320px] overflow-hidden border-x border-line">
          <MotorSidebar
            motor={motor}
            onChangeMotor={handleChangeMotor}
            onSend={sendMessage}
            disabled={isLoading}
          />

          <div className="relative flex min-w-0 flex-1 flex-col bg-paper">
            {/* Header mobile + subheader desktop */}
            <MotorBar motor={motor} onChangeMotor={handleChangeMotor} />
            <div className="hidden items-center gap-2 border-b border-line bg-surface px-5 py-2.5 md:flex">
              <span className="mono-label">Mendiagnosa</span>
              <span className="h-3 w-px bg-line-strong" />
              <span className="text-xs font-semibold text-ink">{motor}</span>
              <span className="ml-auto flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                <span className="h-1.5 w-1.5 bg-good" />
                Sesi aktif
              </span>
            </div>

            {/* Pesan */}
            <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              {messages.length === 0 && (
                <div className="mx-auto flex h-full max-w-lg flex-col items-center justify-center py-10 text-center">
                  <span className="display text-7xl text-line-strong">01</span>
                  <p className="mt-5 text-base font-semibold text-ink">
                    Mulai dari satu kalimat.
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    Ceritakan keluhan atau rencana modifikasi untuk{" "}
                    <span className="font-semibold text-ink">{motor}</span>.
                    Tidak perlu istilah teknis.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {[
                      "Susah hidup pagi hari",
                      "Rem bunyi saat diinjak",
                      "Mau ganti velg",
                    ].map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => sendMessage(ex)}
                        className="border border-line bg-surface px-3 py-2 text-xs text-muted transition-colors hover:border-accent hover:text-accent-deep"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mx-auto max-w-3xl space-y-5">
                {messages.map((msg) => (
                  <ChatBubble
                    key={msg.id}
                    message={msg}
                    motor={motor}
                    onQuickReply={(text) => sendMessage(text)}
                    isLastAI={msg.id === lastAIMessage?.id}
                  />
                ))}
                {isLoading && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            </main>

            {/* Input */}
            <footer className="shrink-0 border-t border-line bg-surface px-3 py-3 sm:px-5">
              <div className="mx-auto max-w-3xl">
                <div className="flex items-end gap-2 border border-line bg-paper p-1.5 focus-within:border-accent">
                  <textarea
                    ref={textareaRef}
                    id="chat-input"
                    rows={1}
                    value={input}
                    onChange={handleTextareaChange}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    placeholder="Ketik keluhan Anda… (Enter untuk kirim)"
                    className="max-h-[120px] flex-1 resize-none bg-transparent px-2.5 py-2 text-sm leading-relaxed text-ink placeholder:text-faint focus:outline-none disabled:opacity-50"
                    style={{ height: "auto" }}
                  />
                  <button
                    type="button"
                    id="send-button"
                    onClick={() => sendMessage(input)}
                    disabled={isLoading || !input.trim()}
                    aria-label="Kirim pesan"
                    className="flex h-9 w-9 shrink-0 items-center justify-center bg-accent text-[#0A0A0A] transition-colors hover:bg-ink hover:text-paper disabled:opacity-40"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h15M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
                <p className="mt-2 text-center text-[10px] text-faint">
                  Estimasi awal AI, bukan pengganti pemeriksaan mekanik.
                </p>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiagnosaApp;

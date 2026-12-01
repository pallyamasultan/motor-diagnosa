"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * Kotak pencarian keluhan di hero beranda.
 * Hanya mengarahkan ke /diagnosa dengan keluhan terisi — tidak mengubah
 * alur diagnosa yang sudah ada.
 */
export function HomeHeroSearch() {
  const router = useRouter();
  const [keluhan, setKeluhan] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = keluhan.trim();
    router.push(
      query ? `/diagnosa?q=${encodeURIComponent(query)}` : "/diagnosa"
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-7 flex flex-col gap-2 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.25)] sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 px-2">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="h-4 w-4 shrink-0 text-[#9CA3AF]"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="text"
          value={keluhan}
          onChange={(event) => setKeluhan(event.target.value)}
          aria-label="Ceritakan keluhan motor"
          placeholder="Cth: Vario 150 gredek tarikan awal..."
          className="h-11 w-full min-w-0 bg-transparent text-sm text-[#1A1A1A] outline-none placeholder:text-[#9CA3AF]"
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E85F00]"
      >
        Mulai Diagnosa
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}

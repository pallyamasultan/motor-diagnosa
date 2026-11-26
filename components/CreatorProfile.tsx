"use client";

import Image from "next/image";
import { useState } from "react";

export interface CreatorInfo {
  name: string;
  degree: string;
  role: string;
  avatarUrl: string;
  moto: string;
  bio: string;
  location: string;
  education: {
    campus: string;
    major: string;
    title: string;
  };
  bike: {
    model: string;
    concept: string;
    color: string;
    specs: string[];
  };
  skills: {
    category: string;
    items: string[];
  }[];
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    email: string;
  };
}

export const CREATOR_DATA: CreatorInfo = {
  name: "Osewa Pallyama Sultan Khadir",
  degree: "S.Kom",
  role: "Founder & Full-Stack AI Developer",
  avatarUrl: "/creator.jpg",
  moto:
    "Menggabungkan baris kode dengan deru mesin — menghadirkan solusi teknologi cerdas yang jujur dan transparan bagi sesama pengendara motor.",
  bio:
    "Lulusan Sarjana Komputer (S.Kom) yang memadukan dunia software engineering dengan kecintaan mendalam pada otomotif roda dua Indonesia. Terinspirasi dari keresahan pribadi saat motor mengalami kendala di perjalanan dan rasa was-was akibat ketidakpastian estimasi biaya servis di bengkel, Motor Diagnosa (Garage 77) dibangun sebagai asisten AI cerdas untuk memberikan diagnosa awal yang cepat, objektif, dan dapat diandalkan oleh pengendara awam sekalipun.",
  location: "Indonesia",
  education: {
    campus: "Universitas",
    major: "Teknik Informatika / Ilmu Komputer",
    title: "Sarjana Komputer (S.Kom)",
  },
  bike: {
    model: "Yamaha Aerox 155 Connected",
    concept: "Street Racing & Clean Aesthetics",
    color: "Deep Violet Purple Metallic x Matte Black",
    specs: [
      "Custom Deep Violet Purple Repaint (Bunglon Pearl)",
      "Street Racing Spoke Wheels (Velg Jari-jari Sport)",
      "Custom CVT Clear Cover & Racing Air Filter",
      "Ergonomic Sport Cockpit & Daily Suspension Setup",
    ],
  },
  skills: [
    {
      category: "Software Engineering & AI",
      items: [
        "Next.js (App Router)",
        "TypeScript",
        "Google Gemini AI",
        "Tailwind CSS",
        "Web Search Engine",
      ],
    },
    {
      category: "Otomotif & Motor Knowledge",
      items: [
        "Diagnosa Keluhan CVT/Matic",
        "Kalkulasi Biaya Servis Riil",
        "Modifikasi Estetika Street",
        "Rekomendasi 3-Tier Part",
      ],
    },
  ],
  socials: {
    github: "https://github.com/pallyamasultan",
    linkedin: "https://linkedin.com/in/pallyamasultan",
    instagram: "https://instagram.com/pallyamasultan",
    email: "pallyamasultan@gmail.com",
  },
};

type Tab = "cerita" | "motor" | "teknologi";

const TABS: { id: Tab; label: string; nomor: string }[] = [
  { id: "cerita", label: "Cerita & visi", nomor: "01" },
  { id: "motor", label: "Motor harian", nomor: "02" },
  { id: "teknologi", label: "Perkakas", nomor: "03" },
];

export function CreatorProfile() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("cerita");

  const handleCopyEmail = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(CREATOR_DATA.socials.email);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = CREATOR_DATA.socials.email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="border border-line">
      {/* Kepala panel */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-5 py-3">
        <span className="kicker text-accent-deep">Profil pengembang</span>
        <span className="mono-label">Garage 77 / Pendiri</span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Foto & kontak */}
        <div className="border-b border-line p-5 sm:p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
            <Image
              src={CREATOR_DATA.avatarUrl}
              alt={`${CREATOR_DATA.name}, ${CREATOR_DATA.degree} bersama Yamaha Aerox custom`}
              fill
              sizes="(max-width: 1024px) 100vw, 360px"
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                Foto / Wisuda
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                {CREATOR_DATA.bike.model}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 border border-line">
            <a
              href={CREATOR_DATA.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              className="flex items-center justify-center border-r border-line py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted transition-colors hover:bg-surface hover:text-accent-deep"
            >
              IG
            </a>
            <a
              href={CREATOR_DATA.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="flex items-center justify-center border-r border-line py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted transition-colors hover:bg-surface hover:text-accent-deep"
            >
              GH
            </a>
            <a
              href={CREATOR_DATA.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="flex items-center justify-center py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted transition-colors hover:bg-surface hover:text-accent-deep"
            >
              IN
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`mt-2 w-full border px-3 py-2.5 font-mono text-[10px] transition-colors ${
              copied
                ? "border-good/50 bg-good/10 text-good"
                : "border-line text-muted hover:border-accent/50 hover:text-accent-deep"
            }`}
          >
            {copied ? "Email disalin ✓" : CREATOR_DATA.socials.email}
          </button>
        </div>

        {/* Identitas & cerita */}
        <div className="p-5 sm:p-7 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip border-accent/40 text-accent-deep">
              {CREATOR_DATA.education.title}
            </span>
            <span className="chip">Aerox enthusiast</span>
            <span className="chip">{CREATOR_DATA.location}</span>
          </div>

          <h2 className="display mt-4 text-2xl text-ink sm:text-3xl lg:text-4xl">
            {CREATOR_DATA.name}
            <span className="serif-accent text-accent-deep">, {CREATOR_DATA.degree}</span>
          </h2>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {CREATOR_DATA.role}
          </p>

          <blockquote className="mt-6 border-l-2 border-accent pl-4">
            <p className="serif-accent text-lg leading-snug text-ink sm:text-xl">
              &ldquo;{CREATOR_DATA.moto}&rdquo;
            </p>
          </blockquote>

          {/* Tab */}
          <div className="mt-7 flex border-b border-line">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={active}
                  className={`relative flex items-center gap-1.5 px-3 py-3 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors sm:px-4 ${
                    active ? "text-ink" : "text-faint hover:text-muted"
                  }`}
                >
                  <span className="hidden text-[8px] sm:inline">{tab.nomor}</span>
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-px h-[2px] bg-accent" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-6">
            {activeTab === "cerita" && (
              <div className="anim-fade-in space-y-4 text-sm leading-relaxed text-muted">
                <p>{CREATOR_DATA.bio}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-line bg-surface p-4">
                    <p className="mono-label text-accent-deep">Masalah yang diselesaikan</p>
                    <p className="mt-2 text-xs leading-relaxed">
                      Mengurangi rasa cemas terhadap vonis berlebih atau harga
                      suku cadang yang naik tanpa kejelasan.
                    </p>
                  </div>
                  <div className="border border-line bg-surface p-4">
                    <p className="mono-label text-accent-deep">Sudut pandang bikers</p>
                    <p className="mt-2 text-xs leading-relaxed">
                      Dibangun dari pengalaman harian pengguna motor matic —
                      mulai dari tarikan CVT sampai estetika street.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "motor" && (
              <div className="anim-fade-in">
                <div className="border border-line">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-surface p-4">
                    <div>
                      <h3 className="text-base font-bold text-ink">
                        {CREATOR_DATA.bike.model}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">
                        {CREATOR_DATA.bike.concept}
                      </p>
                    </div>
                    <span className="chip">Daily rider</span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted">
                      <span className="mono-label mr-2">Warna</span>
                      {CREATOR_DATA.bike.color}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {CREATOR_DATA.bike.specs.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 border-l border-accent/40 pl-3 text-xs leading-relaxed text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-3 text-[10px] italic text-faint">
                  Foto profil diambil saat wisuda, bersama motor harian.
                </p>
              </div>
            )}

            {activeTab === "teknologi" && (
              <div className="anim-fade-in space-y-4">
                {CREATOR_DATA.skills.map((group) => (
                  <div key={group.category} className="border border-line p-4">
                    <p className="mono-label text-accent-deep">{group.category}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="border border-line bg-surface px-2 py-1 text-[11px] text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

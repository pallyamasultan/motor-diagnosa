import type { Metadata } from "next";
import { HomePageShell } from "@/components/home/HomePageShell";
import { DealerHero } from "@/components/home/DealerHero";
import { PopularModels } from "@/components/home/PopularModels";
import { QuickTriage } from "@/components/home/QuickTriage";
import {
  CatalogCta,
  ComplaintSection,
  HomeTicker,
  StepsSection,
} from "@/components/home/BerandaSections";

export const metadata: Metadata = {
  title: { absolute: "GARAGE77 — Solusi Masalah Motor Tanpa Boncos" },
  description:
    "Pilih merek motormu, ceritakan keluhannya, lalu baca kartu hasil. Diagnosa awal gratis untuk Honda, Yamaha, Suzuki, dan Kawasaki.",
};

export default function Beranda() {
  return (
    <HomePageShell>
      <DealerHero />
      <HomeTicker />
      <QuickTriage />
      <PopularModels />
      <ComplaintSection />
      <StepsSection />
      <CatalogCta />
    </HomePageShell>
  );
}

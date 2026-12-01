import type { Metadata } from "next";
import DiagnosaApp from "@/components/DiagnosaApp";
import { HomePageShell } from "@/components/home/HomePageShell";

export const metadata: Metadata = {
  title: "Diagnosa Motor",
  description:
    "Ceritakan keluhan motor Anda dan dapatkan perkiraan penyebab, sparepart, serta biaya servis.",
};

export default function DiagnosaPage() {
  return (
    <HomePageShell>
      <DiagnosaApp />
    </HomePageShell>
  );
}

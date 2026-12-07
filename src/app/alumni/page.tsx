import type { Metadata } from "next";
import React from "react";
import { Navbar } from "@/components/Navbar";
import { AlumniDirectory } from "@/components/AlumniDirectory";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Alumni Mudapedia | PT Mudapedia Digital Indonesia",
  description:
    "Direktori alumni tim dan program magang PT Mudapedia Digital Indonesia angkatan 2025 dan 2026.",
};

export default function AlumniPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070B11] text-[#F3F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <AlumniDirectory />
      </main>
      <Footer />
    </div>
  );
}

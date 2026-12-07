import React from "react";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { PricingExplorer } from "@/components/PricingExplorer";
import { TeamSection } from "@/components/TeamSection";
import { GallerySection } from "@/components/GallerySection";
import { Footer } from "@/components/Footer";
import {
  ABOUT_VISION_MISSION,
  HERO_STATS,
  PARTNERS,
  WHATSAPP_URL,
  WHY_CHOOSE_US,
} from "@/data/mudapedia";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070B11] text-[#F3F6FA]">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero Section: Asymmetric 7/5 Editorial Split */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                PT Mudapedia Digital Indonesia / Banyuwangi
              </p>

              <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.12] text-[#F3F6FA] sm:text-5xl lg:text-[3.25rem]">
                Kecepatan dalam Industri Web3, Blockchain, dan Kripto.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B4C0D0] sm:text-lg">
                Solusi terukur untuk peluncuran token, pengembangan smart contract, penyusunan
                tokenomics, hingga kesiapan ekosistem digital di lima jaringan blockchain utama.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#paket"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#22D3EE] px-6 py-3 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9] active:bg-[#06B6D4]"
                >
                  Pilih Paket Jaringan
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#0D141F] px-6 py-3 text-sm font-semibold text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:bg-[#131D2B]"
                >
                  Konsultasi WhatsApp
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#1F2D40] pt-6 sm:gap-6">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#8B9BB0] sm:text-xs">
                      {stat.label}
                    </dt>
                    <dd className="font-display mt-1 text-2xl font-extrabold text-[#F3F6FA] sm:text-3xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#1F2D40] bg-[#0D141F] p-2">
                <img
                  src="/hero-architecture.svg"
                  width={540}
                  height={460}
                  fetchPriority="high"
                  alt="Skema arsitektur peluncuran Web3 Mudapedia meliputi smart contract, likuiditas, situs web proyek, dan lima jaringan blockchain"
                  className="h-auto w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Partner Strip */}
        <section
          aria-label="Mitra Ekosistem"
          className="border-y border-[#1F2D40] bg-[#0D141F]"
        >
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#8B9BB0]">
                Mitra Ekosistem
              </p>
              <ul className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-4xl">
                {PARTNERS.map((partner) => (
                  <li
                    key={partner.id}
                    className="flex items-center gap-3 rounded-lg border border-[#1F2D40] bg-[#070B11] px-3.5 py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#557091] bg-[#131D2B] font-mono-tech text-[10px] font-bold text-[#22D3EE]"
                    >
                      {partner.code}
                    </span>
                    <span className="text-xs font-semibold leading-snug text-[#F3F6FA]">
                      {partner.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Tentang Kami & Keunggulan */}
        <section id="tentang" className="bg-[#070B11]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                  01 // Tentang Kami
                </p>
                <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
                  Tentang PT Mudapedia Digital Indonesia
                </h2>

                <div className="mt-8 space-y-6">
                  <div className="border-l-2 border-[#22D3EE] pl-4">
                    <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      Visi Utama
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#F3F6FA]">
                      {ABOUT_VISION_MISSION.vision}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#557091] pl-4">
                    <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#8B9BB0]">
                      Misi Strategis
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B4C0D0]">
                      {ABOUT_VISION_MISSION.mission}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-[#1F2D40] bg-[#0D141F] p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#F3F6FA]">
                    Kenapa Memilih Mudapedia?
                  </h3>
                  <p className="mt-2 text-sm text-[#B4C0D0]">
                    Empat fondasi pengerjaan untuk menjaga kesiapan teknologi, keamanan kontrak,
                    dan kecepatan rilis proyek Anda.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {WHY_CHOOSE_US.map((item) => (
                      <div
                        key={item.index}
                        className="rounded-lg border border-[#1F2D40] bg-[#070B11] p-5"
                      >
                        <span className="font-mono-tech text-xs font-semibold text-[#22D3EE]">
                          {item.index}
                        </span>
                        <h4 className="mt-2 text-base font-bold text-[#F3F6FA]">{item.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#B4C0D0]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection />
        <PricingExplorer />
        <TeamSection />
        <GallerySection />
      </main>

      <Footer />
    </div>
  );
}

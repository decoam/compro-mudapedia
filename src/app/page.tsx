import React from "react";
import { Navbar } from "@/components/Navbar";
import { PricingExplorer } from "@/components/PricingExplorer";
import { TeamSection } from "@/components/TeamSection";
import { FaqSection } from "@/components/FaqSection";
import { GallerySection } from "@/components/GallerySection";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import {
  ABOUT_VISION_MISSION,
  COMPANY_INFO,
  HERO,
  NETWORK_PRICING,
  PARTNERS,
  WHATSAPP_URL,
} from "@/data/mudapedia";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070B11] text-[#F3F6FA]">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-[#1F2D40]">
          <HeroBackdrop src={HERO.image} />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#070B11] via-[#070B11]/70 to-[#070B11]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070B11] via-transparent to-transparent"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 lg:pb-24 lg:pt-24">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                    {HERO.eyebrow}
                  </p>

                  <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.12] text-[#F3F6FA] sm:text-5xl lg:text-[3.25rem]">
                    {HERO.title}
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B4C0D0] sm:text-lg">
                    {HERO.description}
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href="#harga"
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

                  <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono-tech text-[#B4C0D0] underline-offset-4 hover:text-[#22D3EE] hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="break-all font-mono-tech text-[#B4C0D0] underline-offset-4 hover:text-[#22D3EE] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5">
                <Reveal delay={0.1}>
                  <div className="rounded-xl border border-[#1F2D40] bg-[#0D141F]/85 p-5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 border-b border-[#1F2D40] pb-4">
                      <img
                        src="/site/logo.png"
                        alt="Logo Mudapedia Digital Indonesia"
                        width={40}
                        height={40}
                        className="h-10 w-10 object-contain"
                      />
                      <div>
                        <p className="font-display text-sm font-extrabold text-[#F3F6FA]">
                          {COMPANY_INFO.legalName}
                        </p>
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8B9BB0]">
                          Banyuwangi, Jawa Timur
                        </p>
                      </div>
                    </div>

                    <p className="font-mono-tech mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#8B9BB0]">
                      Jaringan Layanan
                    </p>
                    <ul className="mt-3 divide-y divide-[#1F2D40]">
                      {NETWORK_PRICING.map((network, index) => (
                        <li
                          key={network.id}
                          className="flex items-center justify-between gap-3 py-2.5"
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono-tech text-[10px] text-[#8B9BB0]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="font-mono-tech text-sm font-semibold text-[#F3F6FA]">
                              {network.label}
                            </span>
                          </span>
                          <span className="font-mono-tech text-xs text-[#22D3EE]">Token Launch</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Mitra Ekosistem" className="border-b border-[#1F2D40] bg-[#0D141F]">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#8B9BB0]">
                Mitra Ekosistem
              </p>
              <ul className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-4xl">
                {PARTNERS.map((partner) => (
                  <li
                    key={partner.id}
                    className="flex items-center gap-3 rounded-lg border border-[#1F2D40] bg-[#070B11] px-3.5 py-3"
                  >
                    <img
                      src={partner.logo}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 shrink-0 rounded-md object-contain"
                    />
                    <span className="text-xs font-semibold leading-snug text-[#F3F6FA]">
                      {partner.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <PricingExplorer />

        <section id="tentang" className="border-t border-[#1F2D40] bg-[#070B11]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <Reveal className="lg:col-span-5">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                  02 // Tentang Kami
                </p>
                <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
                  Tentang PT Mudapedia Digital Indonesia
                </h2>

                <div className="mt-8 space-y-6">
                  <div className="border-l-2 border-[#22D3EE] pl-4">
                    <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      Visi
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#F3F6FA]">
                      {ABOUT_VISION_MISSION.vision}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#557091] pl-4">
                    <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#8B9BB0]">
                      Misi
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B4C0D0]">
                      {ABOUT_VISION_MISSION.mission}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-7" delay={0.1}>
                <div className="rounded-xl border border-[#1F2D40] bg-[#0D141F] p-2">
                  <img
                    src={ABOUT_VISION_MISSION.image}
                    alt="Gedung dan tim PT Mudapedia Digital Indonesia"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <TeamSection />
        <FaqSection />
        <GallerySection />
      </main>

      <Footer />
    </div>
  );
}

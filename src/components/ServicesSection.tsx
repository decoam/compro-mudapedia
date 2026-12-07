"use client";

import React, { useState } from "react";
import {
  ECOSYSTEM_PACKAGES,
  ENGINEERING_FOUNDATIONS,
  SERVICES_ASSISTANCE,
} from "@/data/mudapedia";
import { CheckIcon } from "@/components/Icons";

export function ServicesSection() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  return (
    <section id="layanan" className="border-t border-[#1F2D40] bg-[#0A192F]/25">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        {/* Part 1: Paket Ekosistem & Token Launch (Asymmetric 2-tier editorial comparison) */}
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            02 // Ekosistem &amp; Token Launch
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
            Paket Ekosistem &amp; Token Launch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B4C0D0]">
            Solusi terstruktur untuk peluncuran token, penyusunan tokenomics, persiapan
            likuiditas awal, serta pengembangan ekosistem proyek Web3.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {ECOSYSTEM_PACKAGES.map((pkg, idx) => {
            const isEnterprise = pkg.accent === "indigo";
            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-xl border bg-[#0D141F] p-6 sm:p-8 ${
                  isEnterprise
                    ? "border-[#A78BFA]/60 lg:col-span-7"
                    : "border-[#1F2D40] lg:col-span-5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono-tech text-xs font-semibold uppercase tracking-wider ${
                        isEnterprise ? "text-[#A78BFA]" : "text-[#22D3EE]"
                      }`}
                    >
                      {idx === 0 ? "TAHAP MVP & PELUNCURAN" : "SKALA PENUH & EKSPANSI"}
                    </span>
                    <span className="font-mono-tech text-xs text-[#8B9BB0]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#F3F6FA]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B4C0D0]">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#1F2D40] pt-5">
                    {pkg.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-[#F3F6FA]">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                            isEnterprise
                              ? "bg-[#A78BFA]/15 text-[#A78BFA]"
                              : "bg-[#22D3EE]/15 text-[#22D3EE]"
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-relaxed text-[#B4C0D0]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#1F2D40] pt-4 font-mono-tech text-xs text-[#8B9BB0]">
                  PT Mudapedia Digital Indonesia Web3 Solutions
                </div>
              </article>
            );
          })}
        </div>

        {/* Part 2: Fondasi Teknologi & Keamanan (Horizontal specification rows) */}
        <div className="mt-16 border-t border-[#1F2D40] pt-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#8B9BB0]">
                03 // Core Standards
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#F3F6FA] sm:text-3xl">
                Fondasi Teknologi &amp; Keamanan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B4C0D0]">
                Standar rekayasa inti yang menjadi pijakan PT Mudapedia Digital Indonesia dalam
                menjaga keandalan, integritas data, dan kesiapan skala sistem.
              </p>
            </div>

            <div className="divide-y divide-[#1F2D40] rounded-xl border border-[#1F2D40] bg-[#0D141F] lg:col-span-8">
              {ENGINEERING_FOUNDATIONS.map((item) => (
                <div
                  key={item.index}
                  className="grid gap-2 p-5 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-6"
                >
                  <span className="font-mono-tech text-xs font-semibold text-[#22D3EE] sm:col-span-2">
                    {item.index}
                  </span>
                  <h4 className="text-base font-bold text-[#F3F6FA] sm:col-span-4">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#B4C0D0] sm:col-span-6">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 3: Layanan & Pendampingan (Interactive Tabbed Detail) */}
        <div className="mt-16 border-t border-[#1F2D40] pt-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                04 // Layanan &amp; Pendampingan
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#F3F6FA] sm:text-3xl">
                Pendampingan Teknis dari Perancangan hingga Rilis
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B4C0D0]">
                PT Mudapedia Digital Indonesia menyediakan layanan pengembangan, integrasi, dan
                pendampingan teknis yang disesuaikan dengan tahap proyek Anda.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Pilih cakupan layanan"
                className="flex flex-col gap-2 sm:flex-row"
              >
                {SERVICES_ASSISTANCE.map((srv, idx) => {
                  const selected = idx === activeServiceIdx;
                  return (
                    <button
                      key={srv.index}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`min-h-[44px] flex-1 rounded-lg border px-4 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-[#22D3EE] bg-[#131D2B] text-[#F3F6FA]"
                          : "border-[#557091] bg-[#0D141F] text-[#B4C0D0] hover:bg-[#131D2B] hover:text-[#F3F6FA]"
                      }`}
                    >
                      <span className="font-mono-tech block text-[11px] font-semibold text-[#22D3EE]">
                        {srv.index}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold">{srv.title}</span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="mt-4 rounded-xl border border-[#1F2D40] bg-[#0D141F] p-6 sm:p-8"
              >
                <span className="font-mono-tech text-xs font-semibold text-[#22D3EE]">
                  LAYANAN {SERVICES_ASSISTANCE[activeServiceIdx].index}
                </span>
                <h4 className="font-display mt-2 text-xl font-bold text-[#F3F6FA] sm:text-2xl">
                  {SERVICES_ASSISTANCE[activeServiceIdx].title}
                </h4>
                <p className="mt-3 text-base leading-relaxed text-[#B4C0D0]">
                  {SERVICES_ASSISTANCE[activeServiceIdx].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

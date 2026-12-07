"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TEAM_MEMBERS } from "@/data/mudapedia";
import { InstagramGlyph, LinkedInGlyph } from "@/components/Icons";

type TeamFilter = "SEMUA" | "TEAM" | "MAGANG";

export function TeamSection() {
  const [filter, setFilter] = useState<TeamFilter>("SEMUA");

  const visibleMembers =
    filter === "SEMUA"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.category === filter);

  const counts = {
    SEMUA: TEAM_MEMBERS.length,
    TEAM: TEAM_MEMBERS.filter((m) => m.category === "TEAM").length,
    MAGANG: TEAM_MEMBERS.filter((m) => m.category === "MAGANG").length,
  };

  return (
    <section id="tim" className="border-t border-[#1F2D40] bg-[#0A192F]/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
              06 // Meet Our Team
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
              Tim &amp; Talenta Mudapedia
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B4C0D0]">
              Tim pengembang inti dan peserta program magang yang menggerakkan proyek digital di
              PT Mudapedia Digital Indonesia.
            </p>
          </div>

          <Link
            href="/alumni"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#0D141F] px-5 py-2.5 text-sm font-semibold text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:bg-[#131D2B] hover:text-[#22D3EE]"
          >
            Buka Halaman Alumni
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Filter anggota tim"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(["SEMUA", "TEAM", "MAGANG"] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`min-h-[44px] rounded-lg border px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[#22D3EE] bg-[#22D3EE] text-[#041018]"
                    : "border-[#557091] bg-[#0D141F] text-[#B4C0D0] hover:bg-[#131D2B] hover:text-[#F3F6FA]"
                }`}
              >
                {tab} ({counts[tab]})
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between rounded-xl border border-[#1F2D40] bg-[#0D141F] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] font-display text-xl font-extrabold text-[#22D3EE]"
                  >
                    {member.initial}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F3F6FA]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#B4C0D0]">{member.role}</p>
                  </div>
                </div>

                <span className="rounded-md border border-[#1F2D40] bg-[#131D2B] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#8B9BB0]">
                  {member.category}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#1F2D40] pt-4">
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${member.name}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] px-3 text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                >
                  <InstagramGlyph className="h-4 w-4" />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn ${member.name}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] px-3 text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                >
                  <LinkedInGlyph className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

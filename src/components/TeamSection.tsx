"use client";

import React, { useState } from "react";
import { TEAM_MEMBERS } from "@/data/mudapedia";
import { Reveal } from "@/components/Reveal";
import { InstagramGlyph, LinkedInGlyph } from "@/components/Icons";

type TeamFilter = "SEMUA" | "TEAM" | "MAGANG";

export function TeamSection() {
  const [filter, setFilter] = useState<TeamFilter>("SEMUA");

  const visibleMembers =
    filter === "SEMUA"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((member) => member.category === filter);

  const counts = {
    SEMUA: TEAM_MEMBERS.length,
    TEAM: TEAM_MEMBERS.filter((member) => member.category === "TEAM").length,
    MAGANG: TEAM_MEMBERS.filter((member) => member.category === "MAGANG").length,
  };

  return (
    <section id="tim" className="border-t border-[#1F2D40] bg-[#0A192F]/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            06 // Meet Our Team
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
            Meet Our Team
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#B4C0D0]">
            Bersatu dalam visi, beragam dalam karya. Tim Mudapedia hadir untuk menghadirkan
            pengetahuan, kreativitas, dan solusi digital bagi generasi muda Indonesia.
          </p>
        </Reveal>

        <div role="tablist" aria-label="Filter anggota tim" className="mt-8 flex flex-wrap gap-2">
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
          {visibleMembers.map((member, index) => (
            <Reveal key={member.id} delay={Math.min(index, 5) * 0.04}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#1F2D40] bg-[#0D141F] p-4">
                <div>
                  <div className="overflow-hidden rounded-lg border border-[#1F2D40] bg-[#131D2B]">
                    <img
                      src={member.image}
                      alt={`Foto ${member.name}`}
                      width={480}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F3F6FA]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#B4C0D0]">{member.role}</p>
                    </div>
                    <span className="rounded-md border border-[#1F2D40] bg-[#131D2B] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#8B9BB0]">
                      {member.category}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#1F2D40] pt-4">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

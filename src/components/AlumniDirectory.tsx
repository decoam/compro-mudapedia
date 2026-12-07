"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ALUMNI_MEMBERS } from "@/data/mudapedia";
import { InstagramGlyph, LinkedInGlyph } from "@/components/Icons";

type CohortFilter = "SEMUA" | "Angkatan 2025" | "Angkatan 2026";

export function AlumniDirectory() {
  const [cohort, setCohort] = useState<CohortFilter>("SEMUA");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALUMNI_MEMBERS.filter((item) => {
      const matchesCohort = cohort === "SEMUA" || item.cohort === cohort;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.formerRole.toLowerCase().includes(q) ||
        item.currentRole.toLowerCase().includes(q) ||
        item.cohort.toLowerCase().includes(q);
      return matchesCohort && matchesQuery;
    });
  }, [cohort, query]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
      <div className="flex flex-col justify-between gap-6 border-b border-[#1F2D40] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            Direktori Talenta / PT Mudapedia Digital Indonesia
          </p>
          <h1 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-5xl">
            Alumni Mudapedia
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B4C0D0]">
            Jejak alumni tim dan peserta magang Mudapedia dari Angkatan 2025 hingga Angkatan 2026
            yang kini berkarya di industri teknologi dan Web3.
          </p>
        </div>

        <Link
          href="/#tim"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9] active:bg-[#06B6D4]"
        >
          Kembali ke Halaman Tim
        </Link>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div
          role="tablist"
          aria-label="Filter angkatan alumni"
          className="flex flex-wrap gap-2"
        >
          {(["SEMUA", "Angkatan 2025", "Angkatan 2026"] as const).map((tab) => {
            const active = cohort === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCohort(tab)}
                className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#22D3EE] bg-[#22D3EE] text-[#041018]"
                    : "border-[#557091] bg-[#0D141F] text-[#B4C0D0] hover:bg-[#131D2B] hover:text-[#F3F6FA]"
                }`}
              >
                {tab === "SEMUA" ? "Semua" : tab}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:max-w-sm">
          <label
            htmlFor="alumni-search"
            className="block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#8B9BB0]"
          >
            Cari Alumni
          </label>
          <input
            id="alumni-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, peran, atau angkatan..."
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#557091] bg-[#0D141F] px-4 py-2.5 text-sm text-[#F3F6FA] placeholder:text-[#8B9BB0] focus:border-[#22D3EE]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#1F2D40] bg-[#0D141F] p-10 text-center">
          <p className="font-display text-xl font-bold text-[#F3F6FA]">
            Tidak ada data alumni yang cocok
          </p>
          <p className="mt-2 text-sm text-[#B4C0D0]">
            Pencarian untuk &ldquo;{query}&rdquo; pada kategori{" "}
            {cohort === "SEMUA" ? "semua angkatan" : cohort} tidak ditemukan.
          </p>
          <button
            type="button"
            onClick={() => {
              setCohort("SEMUA");
              setQuery("");
            }}
            className="mt-5 min-h-[44px] rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9]"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {filtered.map((person) => (
            <article
              key={person.id}
              className="flex flex-col justify-between rounded-xl border border-[#1F2D40] bg-[#0D141F] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md border border-[#557091] bg-[#131D2B] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#22D3EE]">
                    {person.cohort.toUpperCase()}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] font-display text-xl font-extrabold text-[#22D3EE]"
                  >
                    {person.initials}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#F3F6FA]">
                      {person.name}
                    </h2>
                    <p className="mt-1 text-sm text-[#B4C0D0]">{person.formerRole}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#22D3EE]">
                      Sekarang: {person.currentRole}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#1F2D40] pt-4">
                <a
                  href={person.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${person.name}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] px-3 text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                >
                  <InstagramGlyph className="h-4 w-4" />
                </a>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn ${person.name}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] px-3 text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                >
                  <LinkedInGlyph className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

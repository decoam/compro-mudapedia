import React from "react";
import Link from "next/link";
import { COMPANY_INFO, WHATSAPP_URL } from "@/data/mudapedia";

export function Footer() {
  return (
    <footer id="kontak" className="border-t border-[#1F2D40] bg-[#070B11]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/site/logo.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-lg font-extrabold text-[#F3F6FA]">
                {COMPANY_INFO.legalName}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B4C0D0]">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-6 inline-flex flex-col rounded-lg border border-[#1F2D40] bg-[#0D141F] px-4 py-3">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Jam Operasional
              </span>
              <span className="mt-1 text-sm font-semibold text-[#F3F6FA]">
                {COMPANY_INFO.hoursDays}
              </span>
              <span className="font-mono-tech text-xs text-[#8B9BB0]">
                {COMPANY_INFO.hoursTime}
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#8B9BB0]">
              Kontak &amp; Kantor Banyuwangi
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#8B9BB0]">Telepon / WhatsApp</dt>
                <dd className="mt-0.5">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono-tech font-medium text-[#22D3EE] underline-offset-4 hover:underline"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#8B9BB0]">Email Resmi</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all font-mono-tech font-medium text-[#22D3EE] underline-offset-4 hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#8B9BB0]">Alamat</dt>
                <dd className="mt-0.5 leading-relaxed text-[#B4C0D0]">
                  {COMPANY_INFO.addressLines[0]}
                  <br />
                  {COMPANY_INFO.addressLines[1]}
                </dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#8B9BB0]">
              Perusahaan
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#tentang"
                  className="inline-flex min-h-[36px] items-center text-[#B4C0D0] transition-colors hover:text-[#22D3EE]"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/#harga"
                  className="inline-flex min-h-[36px] items-center text-[#B4C0D0] transition-colors hover:text-[#22D3EE]"
                >
                  Harga
                </Link>
              </li>
              <li>
                <Link
                  href="/#tim"
                  className="inline-flex min-h-[36px] items-center text-[#B4C0D0] transition-colors hover:text-[#22D3EE]"
                >
                  Tim Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/#galeri"
                  className="inline-flex min-h-[36px] items-center text-[#B4C0D0] transition-colors hover:text-[#22D3EE]"
                >
                  Galeri
                </Link>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center font-semibold text-[#22D3EE] underline-offset-4 hover:underline"
                >
                  Konsultasi WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1F2D40] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#8B9BB0]">
            &copy; 2026 {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Mudapedia"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#557091] bg-[#0D141F] px-3 py-2 font-mono-tech text-xs font-semibold text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#F3F6FA]"
            >
              IG {COMPANY_INFO.instagramHandle}
            </a>
            <a
              href={COMPANY_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Mudapedia"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#557091] bg-[#0D141F] px-3 py-2 font-mono-tech text-xs font-semibold text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#F3F6FA]"
            >
              LinkedIn
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Mudapedia"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#557091] bg-[#0D141F] px-3 py-2 font-mono-tech text-xs font-semibold text-[#B4C0D0] transition-colors hover:border-[#22D3EE] hover:text-[#F3F6FA]"
            >
              WA Bisnis
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

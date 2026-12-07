"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { COMPANY_INFO, WHATSAPP_URL } from "@/data/mudapedia";
import { CloseIcon, MenuIcon, MudapediaMark } from "@/components/Icons";

const NAV_LINKS = [
  { label: "Tentang Kami", href: "/#tentang" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Paket Jaringan", href: "/#paket" },
  { label: "Tim Kami", href: "/#tim" },
  { label: "Galeri", href: "/#galeri" },
  { label: "Kontak", href: "/#kontak" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2D40] bg-[#070B11]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 rounded-lg px-1 text-[#F3F6FA] transition-colors hover:text-[#22D3EE]"
        >
          <MudapediaMark className="h-7 w-9 shrink-0" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight">
              {COMPANY_INFO.brand}
            </span>
            <span className="font-mono-tech text-[10px] tracking-wider text-[#8B9BB0]">
              DIGITAL INDONESIA
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#B4C0D0] transition-colors hover:bg-[#131D2B] hover:text-[#F3F6FA] active:bg-[#1F2D40]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center justify-center rounded-lg bg-[#22D3EE] px-4 py-2 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9] active:bg-[#06B6D4] sm:inline-flex"
          >
            Hubungi Kami
          </a>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-lg border border-[#557091] bg-[#0D141F] px-3 py-2 text-sm font-semibold text-[#F3F6FA] transition-colors hover:bg-[#131D2B] active:bg-[#1F2D40] lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#04070B]/80 lg:hidden"
          onClick={() => {
            setMobileOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="ml-auto flex h-full w-full max-w-xs flex-col justify-between border-l border-[#1F2D40] bg-[#0D141F] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1F2D40] pb-4">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#8B9BB0]">
                  Navigasi Mudapedia
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Tutup menu navigasi"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] text-[#F3F6FA] transition-colors hover:bg-[#1F2D40]"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Menu mobile" className="mt-5 flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[#F3F6FA] transition-colors hover:bg-[#131D2B] hover:text-[#22D3EE]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/alumni"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[#22D3EE] transition-colors hover:bg-[#131D2B]"
                >
                  Halaman Alumni
                </Link>
              </nav>
            </div>

            <div className="border-t border-[#1F2D40] pt-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#22D3EE] px-4 py-3 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9] active:bg-[#06B6D4]"
              >
                Konsultasi WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

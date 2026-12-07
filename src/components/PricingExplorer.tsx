"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  buildPackageWhatsAppUrl,
  NETWORK_PRICING,
  NetworkId,
  NetworkPricing,
  PackageTier,
} from "@/data/mudapedia";
import { useHorizontalPin } from "@/hooks/useHorizontalPin";
import { Reveal } from "@/components/Reveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
} from "@/components/Icons";

type ActivePackage = {
  network: NetworkPricing;
  tier: PackageTier;
};

function TierCard({
  tier,
  networkLabel,
  onOpen,
}: {
  tier: PackageTier;
  networkLabel: string;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-[#1F2D40] bg-[#070B11] p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-[#F3F6FA]">{tier.tierName}</h3>
          <span className="font-mono-tech text-xs text-[#8B9BB0]">{networkLabel}</span>
        </div>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-mono-tech text-2xl font-bold text-[#22D3EE]">{tier.price}</span>
          <span className="text-xs text-[#8B9BB0]">{tier.period}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#B4C0D0]">{tier.summary}</p>

        <ul className="mt-5 space-y-2 border-t border-[#1F2D40] pt-4 text-sm text-[#B4C0D0]">
          {tier.features.slice(0, 4).map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-col gap-2 pt-2">
        <button
          type="button"
          onClick={(e) => onOpen(e.currentTarget)}
          className="min-h-[44px] w-full rounded-lg bg-[#22D3EE] px-4 py-2.5 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9] active:bg-[#06B6D4]"
        >
          Beli Paket
        </button>
      </div>
    </article>
  );
}

export function PricingExplorer() {
  const [mobileNetwork, setMobileNetwork] = useState<NetworkId>("SOLANA");
  const [activePackage, setActivePackage] = useState<ActivePackage | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const {
    sectionRef,
    viewportRef,
    trackRef,
    x,
    scrollProgress,
    pinned,
    travel,
    activeIndex,
    goTo,
    total,
  } = useHorizontalPin(NETWORK_PRICING.length);

  const mobileCurrent =
    NETWORK_PRICING.find((network) => network.id === mobileNetwork) ?? NETWORK_PRICING[0];

  useEffect(() => {
    if (!activePackage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePackage(null);
        lastTriggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePackage]);

  const handleCloseModal = () => {
    setActivePackage(null);
    lastTriggerRef.current?.focus();
  };

  const openPackage = (network: NetworkPricing, tier: PackageTier, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActivePackage({ network, tier });
  };

  return (
    <section id="harga" className="border-t border-[#1F2D40] bg-[#070B11]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
              05 // Harga
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
              Buat Token Baru
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B4C0D0]">
              Pilih jaringan blockchain untuk melihat spesifikasi paket dan membuka rincian fitur
              lengkap sebelum memesan.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih jaringan blockchain"
            className="flex flex-wrap gap-2 lg:hidden"
          >
            {NETWORK_PRICING.map((network) => {
              const isSelected = network.id === mobileNetwork;
              return (
                <button
                  key={network.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMobileNetwork(network.id)}
                  className={`min-h-[44px] rounded-lg border px-4 py-2 font-mono-tech text-sm font-semibold transition-colors ${
                    isSelected
                      ? "border-[#22D3EE] bg-[#22D3EE] text-[#041018]"
                      : "border-[#557091] bg-[#0D141F] text-[#F3F6FA] hover:bg-[#131D2B]"
                  }`}
                >
                  {network.label}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:hidden">
        <div className="rounded-xl border border-[#1F2D40] bg-[#0D141F] p-5 sm:p-6">
          <div className="border-b border-[#1F2D40] pb-5">
            <span className="font-display text-xl font-extrabold text-[#F3F6FA]">
              Jaringan {mobileCurrent.label}
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {mobileCurrent.tiers.map((tier) => (
              <TierCard
                key={tier.id}
                tier={tier}
                networkLabel={mobileCurrent.label}
                onOpen={(trigger) => openPackage(mobileCurrent, tier, trigger)}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        ref={sectionRef}
        style={pinned ? { height: `calc(100dvh + ${travel}px)` } : undefined}
        className="relative hidden lg:block"
      >
        <div
          ref={viewportRef}
          className={
            pinned
              ? "sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden"
              : "overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          <motion.div
            ref={trackRef}
            style={{ x: pinned ? x : 0 }}
            className="flex w-max gap-6 px-8"
          >
            {NETWORK_PRICING.map((network, index) => (
              <div
                key={network.id}
                onFocus={() => goTo(index)}
                className="w-[76vw] max-w-[900px] shrink-0 snap-center"
              >
                <div className="rounded-xl border border-[#1F2D40] bg-[#0D141F] p-6">
                  <div className="flex items-center gap-3 border-b border-[#1F2D40] pb-5">
                    <span className="font-mono-tech text-xs font-semibold text-[#22D3EE]">
                      {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#F3F6FA]">
                      Jaringan {network.label}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {network.tiers.map((tier) => (
                      <TierCard
                        key={tier.id}
                        tier={tier}
                        networkLabel={network.label}
                        onOpen={(trigger) => openPackage(network, tier, trigger)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {pinned && (
            <div className="mx-auto mt-8 w-full max-w-6xl px-6">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-[#1F2D40]">
                  <motion.div
                    style={{ scaleX: scrollProgress }}
                    className="h-px origin-left bg-[#22D3EE]"
                  />
                </div>
                <span className="font-mono-tech text-xs font-semibold text-[#8B9BB0]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1)}
                    disabled={activeIndex <= 0}
                    aria-label="Paket jaringan sebelumnya"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#0D141F] text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1)}
                    disabled={activeIndex >= total - 1}
                    aria-label="Paket jaringan berikutnya"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#0D141F] text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {activePackage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070B]/85 p-4"
          onClick={handleCloseModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-package-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#557091] bg-[#0D141F] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1F2D40] pb-4">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Jaringan {activePackage.network.label}
                </span>
                <h3
                  id="modal-package-title"
                  className="font-display mt-1 text-2xl font-extrabold text-[#F3F6FA]"
                >
                  {activePackage.tier.tierName}
                </h3>
                <p className="mt-1 font-mono-tech text-lg font-bold text-[#22D3EE]">
                  {activePackage.tier.price}{" "}
                  <span className="text-xs font-normal text-[#8B9BB0]">
                    {activePackage.tier.period}
                  </span>
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Tutup detail paket"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] text-[#F3F6FA] transition-colors hover:bg-[#1F2D40]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#B4C0D0]">
              {activePackage.tier.summary}
            </p>

            <h4 className="mt-6 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#8B9BB0]">
              Rincian Fitur Paket
            </h4>
            <ul className="mt-3 space-y-2.5">
              {activePackage.tier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F3F6FA]">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#1F2D40] pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCloseModal}
                className="min-h-[44px] rounded-lg border border-[#557091] bg-[#131D2B] px-5 py-2.5 text-sm font-semibold text-[#F3F6FA] transition-colors hover:bg-[#1F2D40]"
              >
                Tutup
              </button>
              <a
                href={buildPackageWhatsAppUrl(activePackage.network.id, activePackage.tier)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9] active:bg-[#06B6D4]"
              >
                Lanjut Beli via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/mudapedia";
import { useHorizontalPin } from "@/hooks/useHorizontalPin";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/Icons";

type GalleryFilter = "SEMUA" | "KEGIATAN" | "INSTAGRAM";

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>("SEMUA");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const items = useMemo(
    () =>
      filter === "SEMUA"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter],
  );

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
  } = useHorizontalPin(items.length);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  const handleClose = () => {
    setSelectedItem(null);
    triggerRef.current?.focus();
  };

  return (
    <section id="galeri" className="border-t border-[#1F2D40] bg-[#070B11]">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
              07 // Galeri &amp; Aktivitas
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
              Galeri Kegiatan Mudapedia
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#B4C0D0]">
              Dokumentasi kegiatan internal, kolaborasi proyek, serta sorotan publikasi resmi
              Instagram Mudapedia.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter galeri kegiatan"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: "SEMUA", label: "Semua" },
                { id: "KEGIATAN", label: "Kegiatan" },
                { id: "INSTAGRAM", label: "Instagram" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#22D3EE] bg-[#22D3EE] text-[#041018]"
                      : "border-[#557091] bg-[#0D141F] text-[#B4C0D0] hover:bg-[#131D2B] hover:text-[#F3F6FA]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={sectionRef}
        style={pinned ? { height: `calc(100dvh + ${travel}px)` } : undefined}
        className="relative mt-10"
      >
        <div
          ref={viewportRef}
          className={
            pinned
              ? "sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden"
              : "snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          <motion.div
            ref={trackRef}
            style={{ x: pinned ? x : 0 }}
            className="flex w-max gap-6 px-4 sm:px-6 lg:px-8"
          >
            {items.map((item, index) => (
              <article
                key={item.id}
                onFocus={() => goTo(index)}
                className="flex w-[82vw] max-w-[560px] shrink-0 snap-center flex-col justify-between rounded-xl border border-[#1F2D40] bg-[#0D141F] p-6 sm:w-[62vw] lg:w-[520px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      {String(index + 1).padStart(2, "0")} / {item.category}
                    </span>
                    <span className="font-mono-tech text-xs text-[#8B9BB0]">{item.tag}</span>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-dashed border-[#557091] bg-[#131D2B] px-4 py-10">
                    <div>
                      <p className="font-mono-tech text-xs text-[#8B9BB0]">{item.mediaLabel}</p>
                    </div>
                    <span className="font-mono-tech text-xs text-[#B4C0D0]">{item.tag}</span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-[#F3F6FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B4C0D0]">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1F2D40] pt-4">
                  <span className="font-mono-tech text-xs text-[#22D3EE]">{item.tag}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setSelectedItem(item);
                    }}
                    className="min-h-[44px] rounded-lg border border-[#557091] bg-[#131D2B] px-4 py-2 text-xs font-semibold text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                  >
                    Baca Ringkasan
                  </button>
                </div>
              </article>
            ))}
          </motion.div>

          {pinned && (
            <div className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6">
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
                    aria-label="Galeri sebelumnya"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#0D141F] text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1)}
                    disabled={activeIndex >= total - 1}
                    aria-label="Galeri berikutnya"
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

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070B]/85 p-4"
          onClick={handleClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            className="w-full max-w-lg rounded-xl border border-[#557091] bg-[#0D141F] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1F2D40] pb-4">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  {selectedItem.category} / {selectedItem.tag}
                </span>
                <h3
                  id="gallery-modal-title"
                  className="font-display mt-1 text-2xl font-extrabold text-[#F3F6FA]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail kegiatan"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#557091] bg-[#131D2B] text-[#F3F6FA] transition-colors hover:bg-[#1F2D40]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-lg border border-dashed border-[#557091] bg-[#131D2B] p-6 text-center font-mono-tech text-xs text-[#8B9BB0]">
              {selectedItem.mediaLabel}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#B4C0D0]">{selectedItem.detail}</p>

            <div className="mt-6 flex justify-end border-t border-[#1F2D40] pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[44px] rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#041018] transition-colors hover:bg-[#67E8F9]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

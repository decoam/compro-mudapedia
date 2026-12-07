"use client";

import React from "react";
import { motion } from "motion/react";
import { GALLERY_ITEMS } from "@/data/mudapedia";
import { useHorizontalPin } from "@/hooks/useHorizontalPin";
import { Reveal } from "@/components/Reveal";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";

export function GallerySection() {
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
  } = useHorizontalPin(GALLERY_ITEMS.length);

  return (
    <section id="galeri" className="border-t border-[#1F2D40] bg-[#070B11]">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <Reveal>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            08 // Galeri
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
            Galeri Instagram
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#B4C0D0]">
            Dokumentasi kegiatan, edukasi, dan publikasi resmi Mudapedia di Instagram.
          </p>
        </Reveal>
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
            className="flex w-max gap-5 px-4 sm:px-6 lg:px-8"
          >
            {GALLERY_ITEMS.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={() => goTo(index)}
                className="group flex w-[72vw] max-w-[320px] shrink-0 snap-center flex-col rounded-xl border border-[#1F2D40] bg-[#0D141F] p-3 transition-colors hover:border-[#22D3EE]"
              >
                <div className="flex items-center justify-between gap-2 px-1 pb-3">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {String(index + 1).padStart(2, "0")} / Instagram
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#8B9BB0]">@mudapedia_id</span>
                </div>

                <div className="overflow-hidden rounded-lg border border-[#1F2D40] bg-[#131D2B]">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={750}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-1 pt-4">
                  <h3 className="font-display text-lg font-bold leading-snug text-[#F3F6FA]">
                    {item.title}
                  </h3>
                  <span className="mt-4 inline-flex min-h-[40px] items-center font-mono-tech text-xs font-semibold text-[#22D3EE]">
                    Lihat Postingan
                    <ArrowRightIcon className="ml-1.5 h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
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
    </section>
  );
}

import React from "react";
import { FAQ_ITEMS } from "@/data/mudapedia";
import { Reveal } from "@/components/Reveal";

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-[#1F2D40] bg-[#0A192F]/25">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            07 // FAQ
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-[#F3F6FA] sm:text-4xl">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B4C0D0]">
            Jika pertanyaan Anda belum terjawab, hubungi tim Mudapedia melalui telepon atau email.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index, 5) * 0.04}>
              <details className="group rounded-xl border border-[#1F2D40] bg-[#0D141F]">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-base font-bold text-[#F3F6FA]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono-tech text-xl leading-none text-[#22D3EE] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t border-[#1F2D40] px-5 py-4 text-sm leading-relaxed text-[#B4C0D0]">
                  {item.answer && <p>{item.answer}</p>}
                  {item.points && (
                    <ul className="list-disc space-y-1.5 pl-5">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

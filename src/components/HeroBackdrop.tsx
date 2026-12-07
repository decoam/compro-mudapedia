"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function HeroBackdrop({ src }: { src: string }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 110]);
  const scale = useTransform(scrollY, [0, 900], [1, 1.06]);
  const opacity = useTransform(scrollY, [0, 800], [1, 0.35]);

  if (shouldReduceMotion) {
    return (
      <img
        src={src}
        alt=""
        width={1600}
        height={1000}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ y, scale, opacity }}
      className="pointer-events-none absolute inset-0 will-change-transform"
    >
      <img
        src={src}
        alt=""
        width={1600}
        height={1000}
        fetchPriority="high"
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

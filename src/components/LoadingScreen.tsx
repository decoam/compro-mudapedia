"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const started = Date.now();
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      const waited = Date.now() - started;
      const minimum = shouldReduceMotion ? 0 : 650;
      hideTimer = setTimeout(() => setVisible(false), Math.max(0, minimum - waited));
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    const fallback = setTimeout(() => setVisible(false), 2200);

    return () => {
      window.removeEventListener("load", finish);
      if (hideTimer) clearTimeout(hideTimer);
      clearTimeout(fallback);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!visible) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070B11]"
        >
          <img
            src="/site/logo.png"
            alt="Mudapedia Digital Indonesia"
            width={72}
            height={72}
            className="h-16 w-16 object-contain"
          />
          <p className="font-mono-tech mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#8B9BB0]">
            Memuat Ekosistem
          </p>
          <div className="mt-4 h-px w-40 overflow-hidden bg-[#1F2D40]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8, ease: "easeOut" }}
              className="h-px origin-left bg-[#22D3EE]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

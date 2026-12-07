"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

export function useHorizontalPin(itemCount: number) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, travel ? -travel : 0]);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const measure = () => {
      setTravel(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [itemCount]);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    );

    const update = () => {
      setPinned(!shouldReduceMotion && query.matches && travel > 0);
    };

    update();
    query.addEventListener("change", update);

    return () => {
      query.removeEventListener("change", update);
    };
  }, [shouldReduceMotion, travel]);

  useEffect(() => {
    if (!pinned) return;

    return scrollYProgress.on("change", (value) => {
      const nextIndex = Math.max(
        0,
        Math.min(itemCount - 1, Math.round(value * Math.max(0, itemCount - 1))),
      );
      setActiveIndex(nextIndex);
    });
  }, [pinned, itemCount, scrollYProgress]);

  const goTo = useCallback(
    (index: number) => {
      if (!pinned) return;
      const section = sectionRef.current;
      if (!section) return;

      const clamped = Math.max(0, Math.min(itemCount - 1, index));
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetTop =
        sectionTop + (clamped / Math.max(1, itemCount - 1)) * travel;

      window.scrollTo({
        top: targetTop,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    },
    [pinned, itemCount, travel, shouldReduceMotion],
  );

  return {
    sectionRef,
    viewportRef,
    trackRef,
    x,
    scrollProgress: scrollYProgress,
    pinned,
    travel,
    activeIndex,
    goTo,
    total: itemCount,
  };
}

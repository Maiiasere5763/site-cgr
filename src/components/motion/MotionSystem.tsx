"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { type ReactNode, useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

export function MotionSystem({ children }: { children: ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    const updateScrollProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", () => {
        ScrollTrigger.update();
        updateScrollProgress();
      });

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener("scroll", updateScrollProgress, {
        passive: true,
      });
    }

    updateScrollProgress();

    return () => {
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
      window.removeEventListener("scroll", updateScrollProgress);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-[#E2E8F0]/40 dark:bg-[#1E242C]/50"
      >
        <div
          data-testid="scroll-progress-bar"
          className="h-full origin-left bg-[#B97A14] transition-transform duration-100 ease-out dark:bg-[#E5A93C]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {children}
    </>
  );
}

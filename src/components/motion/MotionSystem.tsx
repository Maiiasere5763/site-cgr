"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { initClientObservability } from "@/lib/observability";

gsap.registerPlugin(ScrollTrigger);

export function MotionSystem({ children }: { children: ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initClientObservability();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    const updateScrollProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;
      setScrollProgress(ratio);
    };

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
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

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const handleMouseMove = (e: MouseEvent) => {
      if (!cursorRef.current || !isFinePointer || reduceMotion) return;
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.25,
        ease: "power3.out",
      });
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor-label]",
      );
      setCursorLabel(target ? target.getAttribute("data-cursor-label") : null);
    };

    if (isFinePointer && !reduceMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    return () => {
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const progressPct = Math.round(scrollProgress * 100);
  const floorsBuilt = Math.min(5, Math.ceil(scrollProgress * 5));

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-[#E2E8F0]/40 dark:bg-[#1E242C]/50"
      >
        <div
          data-testid="scroll-progress-bar"
          className="h-full origin-left bg-gradient-to-r from-[#000204] via-[#B97A14] to-[#E5A93C] transition-transform duration-100 ease-out dark:from-[#E5A93C] dark:via-[#F5B94B] dark:to-[#B97A14]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Indicador lateral de construção substituindo a scrollbar nativa */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-2.5 z-40 hidden -translate-y-1/2 flex-col items-center gap-1.5 sm:flex"
      >
        <span className="font-mono text-[9px] font-bold tracking-wider text-[#B97A14] dark:text-[#E5A93C]">
          {progressPct}%
        </span>

        <div className="relative flex h-32 w-2.5 flex-col justify-end overflow-hidden rounded-full border border-[#E2E8F0] bg-white/80 p-[1px] shadow-sm backdrop-blur-sm dark:border-[#1E242C] dark:bg-[#0B0E13]/80">
          <div
            className="w-full rounded-full bg-gradient-to-t from-[#B97A14] to-[#E5A93C] transition-[height] duration-150 ease-out"
            style={{ height: `${Math.max(6, progressPct)}%` }}
          />
        </div>

        <div
          className="flex flex-col-reverse gap-[3px]"
          title="Progresso da obra"
        >
          {[1, 2, 3, 4, 5].map((floor) => (
            <span
              key={floor}
              className={`h-1.5 w-3 rounded-[1px] transition-colors duration-200 ${
                floor <= floorsBuilt
                  ? "bg-[#B97A14] dark:bg-[#E5A93C]"
                  : "bg-[#E2E8F0] dark:bg-[#1E242C]"
              }`}
            />
          ))}
        </div>
      </aside>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5A93C] px-3 py-1 text-xs font-semibold tracking-wide text-[#000204] shadow-lg transition-opacity duration-200 md:block ${
          cursorLabel ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        {cursorLabel}
      </div>

      {children}
    </>
  );
}

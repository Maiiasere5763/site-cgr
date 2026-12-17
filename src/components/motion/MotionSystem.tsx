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

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-cgr-slate/30"
      >
        <div
          data-testid="scroll-progress-bar"
          className="h-full origin-left bg-gradient-to-r from-cgr-cobalt via-[#E5A93C] to-cgr-cobalt transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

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

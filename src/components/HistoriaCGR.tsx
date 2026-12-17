"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { HISTORY_MILESTONES } from "@/lib/cgr-data";

gsap.registerPlugin(ScrollTrigger);

export function HistoriaCGR() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-history-item]", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 text-[#000204] lg:py-28 dark:border-[#1E242C] dark:bg-[#0B0E13] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 border-b border-[#E2E8F0] pb-10 lg:grid-cols-12 lg:items-end dark:border-[#1E242C]">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
              Nossa História
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-5xl">
              Quase 10 anos assinando obras no Oeste do Paraná.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:col-span-5">
            <div className="border-l border-[#B97A14] pl-4 dark:border-[#E5A93C]">
              <p className="font-display text-3xl font-bold">2017</p>
              <p className="mt-1 text-xs text-[#4B5563] dark:text-[#8F98A3]">
                Ano de fundação (10 anos em 2027)
              </p>
            </div>
            <div className="border-l border-[#B97A14] pl-4 dark:border-[#E5A93C]">
              <p className="font-display text-3xl font-bold">5 casas</p>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#8F98A3]">
                Projetos de alto padrão exibidos abaixo
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {HISTORY_MILESTONES.map((item) => (
            <article
              key={item.year}
              data-history-item
              className="border-t border-[#E2E8F0] pt-6 dark:border-[#1E242C]"
            >
              <span className="font-mono text-sm font-bold text-[#B97A14] dark:text-[#E5A93C]">
                {item.year}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

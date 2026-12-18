"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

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
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
              SOBRE A CGR
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Uma trajetória construída sobre{" "}
              <span className="text-[#B97A14] dark:text-[#E5A93C]">
                bases sólidas.
              </span>
            </h2>
          </div>

          <div
            data-history-item
            className="space-y-4 text-base leading-relaxed text-[#4B5563] lg:col-span-7 dark:text-[#8F98A3]"
          >
            <p>
              Desde 2017, a CGR atua no Oeste do Paraná, reunindo experiência
              empresarial, conhecimento construtivo e gestão profissional para
              transformar projetos em realidade.
            </p>
            <p>
              Nossa atuação vai além da execução de obras. Trabalhamos para
              orientar decisões, organizar investimentos e entregar soluções
              construtivas alinhadas aos objetivos de cada cliente.
            </p>
            <p>
              Seja para morar, investir ou desenvolver um empreendimento,
              acreditamos que grandes resultados começam com boas decisões.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

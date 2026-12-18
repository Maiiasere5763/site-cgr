"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Calendar, HardHat, Home, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { assetPath } from "@/lib/asset-path";
import { SOBRE_HIGHLIGHTS } from "@/lib/cgr-data";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_ICONS = [HardHat, Calendar, MapPin, Home];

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
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
              SOBRE A CGR
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Uma trajetória construída sobre{" "}
              <span className="text-[#B97A14] dark:text-[#E5A93C]">
                bases sólidas.
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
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

            <div className="mt-8">
              <a
                href="#metodo-cgr"
                className="inline-flex items-center gap-2 rounded-full bg-[#000204] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#1E242C] dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
              >
                <span>Conheça nossa história</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm dark:border-[#1E242C] dark:bg-[#000204]">
              <Image
                src={assetPath("/images/obras-prontas/casa-01.webp")}
                alt="Residência contemporânea executada pela CGR Construtora"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-[#E2E8F0] pt-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1E242C]">
          {SOBRE_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx] ?? HardHat;
            return (
              <div
                key={item.value}
                data-history-item
                className="flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B97A14]/30 bg-white text-[#B97A14] dark:border-[#E5A93C]/30 dark:bg-[#000204] dark:text-[#E5A93C]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold leading-snug text-[#000204] dark:text-white">
                    {item.value}
                  </p>
                  {item.label && (
                    <p className="mt-0.5 text-xs text-[#4B5563] dark:text-[#8F98A3]">
                      {item.label}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { buildWhatsAppUrl, SERVICES } from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

gsap.registerPlugin(ScrollTrigger);

export function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-service-band]", {
        y: 24,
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
      id="especialidades"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-white py-20 text-[#000204] lg:py-28 dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="border-b border-[#E2E8F0] pb-8 dark:border-[#1E242C]">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
            Especialização
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-[-0.02em] sm:text-5xl">
            Casas de alto padrão, prédios e Minha Casa Minha Vida em Cascavel e
            Toledo.
          </h2>
        </div>

        <div className="divide-y divide-[#E2E8F0] border-b border-[#E2E8F0] dark:divide-[#1E242C] dark:border-[#1E242C]">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              data-service-band
              className="group relative grid gap-6 overflow-hidden py-9 transition-colors hover:bg-[#F8FAFC]/60 lg:grid-cols-12 lg:items-center lg:px-4 dark:hover:bg-[#0B0E13]/60"
            >
              {/* Textura arquitetônica sutil com opacidade 50% */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, rgba(148,163,184,0.12) 0px, rgba(148,163,184,0.12) 1px, transparent 1px, transparent 14px)",
                }}
              />

              <div className="relative z-10 lg:col-span-4">
                <h3 className="font-display text-2xl font-bold transition-transform duration-300 group-hover:translate-x-1">
                  {service.title}
                </h3>
              </div>

              <div className="relative z-10 lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className="border-l border-[#B97A14] pl-2.5 dark:border-[#E5A93C]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex lg:col-span-3 lg:justify-end">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_service_whatsapp", { service: service.id })
                  }
                  data-cursor-label="Orçamento"
                  className="inline-flex items-center gap-2 rounded-full border border-[#000204]/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#000204] transition-colors hover:bg-[#000204] hover:text-white dark:border-[#1E242C] dark:bg-[#0B0E13] dark:text-[#F4F5F6] dark:hover:border-[#E5A93C] dark:hover:bg-[#E5A93C] dark:hover:text-[#000204]"
                >
                  <span>Orçar Projeto</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

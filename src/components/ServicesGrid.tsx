"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Building2,
  Home,
  Layers,
  MapPin,
  Target,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { MagneticLink } from "@/components/motion/MagneticButton";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { assetPath } from "@/lib/asset-path";
import { buildWhatsAppUrl, SERVICES } from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Home, Layers, Building2, MapPin];

export function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-service-card]", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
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
        <div className="space-y-8">
          <div className="mx-auto w-full text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
              SOLUÇÕES
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] sm:text-5xl">
              <span className="block">Cada projeto tem um propósito.</span>
              <span className="mt-1.5 block text-[#B97A14] dark:text-[#E5A93C]">
                Nós ajudamos a construir o seu.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
              Soluções completas em construção civil, com gestão profissional,
              planejamento e qualidade em cada etapa.
            </p>
          </div>

          <div className="mx-auto w-full max-w-5xl">
            <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-xl shadow-black/15 dark:border-[#1E242C] dark:bg-[#0B0E13] dark:shadow-black/50">
              <Image
                src={assetPath("/images/obras-prontas/casa-05.webp")}
                alt="Residência de alto padrão com área de lazer e piscina executada pela CGR"
                fill
                sizes="(max-width: 1280px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx] ?? Home;
            return (
              <article
                key={service.id}
                data-service-card
                className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#B97A14]/50 dark:border-[#1E242C] dark:bg-[#0B0E13] dark:hover:border-[#E5A93C]/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC] dark:bg-[#000204]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <Icon className="h-6 w-6 text-[#B97A14] dark:text-[#E5A93C]" />
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-2">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("cta_service_card_click", {
                          service: service.id,
                        })
                      }
                      className="inline-flex items-center gap-1.5 border-b border-[#B97A14]/40 pb-0.5 text-sm font-semibold text-[#B97A14] transition-colors hover:border-[#B97A14] dark:border-[#E5A93C]/40 dark:text-[#E5A93C] dark:hover:border-[#E5A93C]"
                    >
                      <span>Saiba mais</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-center sm:flex-row sm:p-8 sm:text-left dark:border-[#1E242C] dark:bg-[#0B0E13]">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B97A14]/30 bg-white text-[#B97A14] dark:border-[#E5A93C]/30 dark:bg-[#000204] dark:text-[#E5A93C]">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">
                Vamos conversar sobre o seu projeto?
              </h3>
              <p className="mt-1 text-sm text-[#4B5563] dark:text-[#8F98A3]">
                Nossa equipe está pronta para entender seus objetivos e indicar
                a melhor solução.
              </p>
            </div>
          </div>

          <MagneticLink
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_whatsapp_solucoes_click")}
            data-cursor-label="WhatsApp"
            className="shrink-0 rounded-full bg-[#000204] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1E242C] dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366] dark:text-[#000204]" />
            <span>Falar com um especialista</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}

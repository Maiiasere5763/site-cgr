"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileText,
  HardHat,
  KeyRound,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { MagneticLink } from "@/components/motion/MagneticButton";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { assetPath } from "@/lib/asset-path";
import {
  buildWhatsAppUrl,
  METODO_CGR_ETAPAS,
  METODO_CGR_PILARES,
} from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

gsap.registerPlugin(ScrollTrigger);

const PILAR_ICONS = [ShieldCheck, Layers, TrendingUp];
const ETAPA_ICONS = [ClipboardCheck, FileText, HardHat, KeyRound];

export function MetodoCGR() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-metodo-item]", {
        y: 22,
        opacity: 0,
        duration: 0.65,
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
      id="metodo-cgr"
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 text-[#000204] lg:py-28 dark:border-[#1E242C] dark:bg-[#0B0E13] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
              MÉTODO CGR
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              <span className="block">Grandes resultados começam com</span>
              <span className="mt-1 block text-[#B97A14] dark:text-[#E5A93C]">
                boas decisões.
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
              Um método de trabalho que une experiência, gestão e visão
              patrimonial para transformar projetos em construções seguras,
              eficientes e de alto valor.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm dark:border-[#1E242C] dark:bg-[#000204]">
              <Image
                src={assetPath("/images/obras-prontas/casa-10.webp")}
                alt="Projeto arquitetônico executado com o Método CGR"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#1E242C]" />
          <span className="text-center font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
            OS 3 PILARES DO MÉTODO CGR
          </span>
          <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#1E242C]" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {METODO_CGR_PILARES.map((pilar, idx) => {
            const Icon = PILAR_ICONS[idx] ?? ShieldCheck;
            return (
              <article
                key={pilar.id}
                data-metodo-item
                className="flex flex-col items-center rounded-xl border border-[#E2E8F0] bg-white p-6 text-center md:p-7 dark:border-[#1E242C] dark:bg-[#000204]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B97A14]/10 text-[#B97A14] dark:bg-[#E5A93C]/10 dark:text-[#E5A93C]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">
                  {pilar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                  {pilar.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 dark:border-[#1E242C] dark:bg-[#000204]">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="text-center lg:col-span-3 lg:border-r lg:border-[#E2E8F0] lg:pr-6 lg:text-left dark:lg:border-[#1E242C]">
              <h3 className="font-display text-lg font-bold leading-snug">
                Na prática,
                <span className="block">como funciona?</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
              {METODO_CGR_ETAPAS.map((etapa, idx) => {
                const Icon = ETAPA_ICONS[idx] ?? ClipboardCheck;
                return (
                  <div
                    key={etapa.id}
                    className="relative flex flex-col items-center text-center"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B97A14]/30 bg-[#F8FAFC] text-[#B97A14] dark:border-[#E5A93C]/30 dark:bg-[#0B0E13] dark:text-[#E5A93C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold leading-snug text-[#000204] dark:text-[#F4F5F6]">
                      {etapa.label}
                    </p>
                    {idx < METODO_CGR_ETAPAS.length - 1 && (
                      <>
                        <ChevronDown
                          className="mt-2 h-4 w-4 text-[#B97A14]/60 sm:hidden dark:text-[#E5A93C]/60"
                          aria-hidden="true"
                        />
                        <ChevronRight
                          className="hidden h-4 w-4 text-[#B97A14]/60 lg:absolute lg:top-3 lg:-right-3 lg:block dark:text-[#E5A93C]/60"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#0B0E13] p-6 text-center text-white md:flex-row md:p-8 md:text-left dark:border dark:border-[#1E242C]">
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5A93C]/30 bg-[#000204] text-[#E5A93C]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">
                Vamos aplicar o Método CGR no seu projeto?
              </h3>
              <p className="mt-1 text-sm text-[#94A3B8]">
                Converse com nossos especialistas e descubra a melhor solução
                para o seu objetivo.
              </p>
            </div>
          </div>

          <MagneticLink
            href={buildWhatsAppUrl(
              "Olá! Quero aplicar o Método CGR no meu projeto.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_whatsapp_metodo_click")}
            data-cursor-label="WhatsApp"
            className="w-full justify-center rounded-full bg-[#B97A14] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#9C650F] md:w-auto md:shrink-0 dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Falar com um especialista</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}

"use client";

import { gsap } from "gsap";
import { ArrowDownRight, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ArchitecturalShaderCanvas } from "@/components/motion/ArchitecturalShaderCanvas";
import { MagneticLink } from "@/components/motion/MagneticButton";
import { Skeleton } from "@/components/ui/Skeleton";
import { assetPath } from "@/lib/asset-path";
import { buildWhatsAppUrl, CGR_BRAND } from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.from("[data-hero-video]", {
        clipPath: "inset(8% 0% 0% 0%)",
        opacity: 0,
        duration: 0.95,
        ease: "power4.out",
        delay: 0.25,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const toggleAudio = () => {
    if (!videoRef.current) return;
    const nextMuted = !muted;
    videoRef.current.muted = nextMuted;
    setMuted(nextMuted);
    trackEvent("hero_video_audio_toggle", { muted: nextMuted });
  };

  return (
    <section
      id="topo"
      ref={rootRef}
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-10 pb-16 text-[#000204] lg:pt-16 lg:pb-24 dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F8FAFC]"
    >
      <ArchitecturalShaderCanvas palette="petrol" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              data-hero-line
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563] dark:text-[#94A3B8]"
            >
              A CGR é a construtora do investidor imobiliário.
            </p>

            <h1
              data-hero-line
              className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]"
            >
              É proibido errar{" "}
              <span className="text-[#B97A14] dark:text-[#E5A93C]">
                no investimento.
              </span>
            </h1>

            <div data-hero-line className="mt-6 max-w-xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A14] dark:text-[#E5A93C]">
                A CGR é a construtora do investidor imobiliário.
              </p>
              <p className="font-display text-base font-semibold text-[#000204] sm:text-lg dark:text-white">
                Mais do que construir imóveis.{" "}
                <span className="text-[#B97A14] dark:text-[#E5A93C]">
                  Construímos patrimônio.
                </span>
              </p>
              <p className="text-base leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                {CGR_BRAND.tagline}
              </p>
              <p className="text-base leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                {CGR_BRAND.subtagline}
              </p>
            </div>

            <div
              data-hero-line
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <MagneticLink
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_whatsapp_hero_click")}
                data-cursor-label="WhatsApp"
                className="rounded-full bg-[#000204] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#0B0E13] dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
              >
                <span>Converse com nossos especialistas</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticLink>

              <a
                href="#obras"
                className="inline-flex items-center gap-1.5 border-b border-[#000204]/25 pb-1 text-sm font-medium hover:border-[#B97A14] hover:text-[#B97A14] dark:border-[#1E242C] dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C]"
              >
                <span>Conheça nossas obras</span>
                <ArrowDownRight className="h-4 w-4 text-[#B97A14] dark:text-[#E5A93C]" />
              </a>
            </div>
          </div>

          {/* Vídeo Institucional otimizado para desktop e celular */}
          <div data-hero-video className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 dark:border-[#1E242C] dark:bg-[#0B0E13]">
              <div className="relative aspect-[9/14] max-h-[65vh] w-full overflow-hidden rounded-xl bg-[#000204] lg:max-h-none">
                {!videoReady && (
                  <Skeleton className="absolute inset-0 z-10 h-full w-full rounded-xl" />
                )}
                <video
                  ref={videoRef}
                  src={assetPath("/videos/institucional.mp4")}
                  poster={assetPath("/images/video-poster.webp")}
                  autoPlay
                  muted={muted}
                  loop
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setVideoReady(true)}
                  className="h-full w-full object-cover"
                >
                  <track kind="captions" label="Português" />
                </video>

                <button
                  type="button"
                  onClick={toggleAudio}
                  aria-label={muted ? "Ativar som do vídeo" : "Silenciar vídeo"}
                  className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#000204]/80 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
                >
                  {muted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      <span>Som</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#E5A93C]" />
                      <span>Mudo</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-[11px] text-[#4B5563] dark:text-[#8F98A3]">
                <span>Vídeo Institucional CGR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

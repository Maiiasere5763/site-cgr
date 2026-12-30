"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProgressiveImage } from "@/components/ui/Skeleton";
import { OBRAS_PRONTAS_PHOTOS, type ObraPhoto } from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

gsap.registerPlugin(ScrollTrigger);

type CategoryFilter = "todas" | ObraPhoto["category"];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "fachadas", label: "Fachadas" },
  { id: "interiores", label: "Interiores" },
  { id: "lazer", label: "Lazer e Piscina" },
];

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<CategoryFilter>("todas");
  const [transitioning, setTransitioning] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [modalClosing, setModalClosing] = useState(false);
  const [galleryProgress, setGalleryProgress] = useState(0);

  const pinSectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const filteredPhotos = useMemo(() => {
    if (filter === "todas") return OBRAS_PRONTAS_PHOTOS;
    return OBRAS_PRONTAS_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  // Trilho horizontal pinado (carrossel da Opção A)
  useEffect(() => {
    if (filter !== "todas") {
      return;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (
      !reduceMotion &&
      isDesktop &&
      pinSectionRef.current &&
      trackRef.current
    ) {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        if (!track) return;
        const scrollDistance = () =>
          Math.max(
            0,
            track.scrollWidth - (track.parentElement?.clientWidth ?? 0),
          );

        const tween = gsap.to(track, {
          x: () => -scrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinSectionRef.current,
            pin: true,
            scrub: 1.6,
            anticipatePin: 1,
            start: "center 52%",
            end: () => `+=${Math.max(600, scrollDistance())}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => setGalleryProgress(self.progress * 100),
          },
        });
        scrollTriggerRef.current = tween.scrollTrigger ?? null;
      }, pinSectionRef);

      return () => {
        scrollTriggerRef.current = null;
        ctx.revert();
      };
    }
    setGalleryProgress(0);
  }, [filter]);

  const handleScrubGallery = (pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    setGalleryProgress(clamped);
    const st = scrollTriggerRef.current;
    if (st && filter === "todas") {
      const targetY = st.start + (st.end - st.start) * (clamped / 100);
      window.scrollTo({ top: targetY, behavior: "auto" });
      return;
    }
    const container = scrollContainerRef.current;
    if (container) {
      const maxScroll = Math.max(
        0,
        container.scrollWidth - container.clientWidth,
      );
      container.scrollTo({
        left: maxScroll * (clamped / 100),
        behavior: "smooth",
      });
    }
  };

  const handleContainerScroll = () => {
    if (scrollTriggerRef.current && filter === "todas") return;
    const container = scrollContainerRef.current;
    if (!container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll > 0) {
      setGalleryProgress((container.scrollLeft / maxScroll) * 100);
    }
  };

  const handleFilterChange = (next: CategoryFilter) => {
    if (next === filter) return;
    setFilter(next);
    setTransitioning(true);
    trackEvent("portfolio_filter_change", { filter: next });
    window.setTimeout(() => setTransitioning(false), 140);
  };

  const openPhoto = (index: number, photoId: string) => {
    trackEvent("portfolio_photo_open", { photoId });
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => setSelectedIdx(index));
    } else {
      setSelectedIdx(index);
    }
  };

  const closeModal = useCallback(() => {
    setModalClosing(true);
    window.setTimeout(() => {
      setSelectedIdx(null);
      setModalClosing(false);
    }, 220);
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") {
        setSelectedIdx((i) =>
          i === null ? null : (i + 1) % filteredPhotos.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIdx((i) =>
          i === null
            ? null
            : (i - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, filteredPhotos.length, closeModal]);

  const activePhoto = selectedIdx !== null ? filteredPhotos[selectedIdx] : null;

  return (
    <section
      id="obras"
      ref={pinSectionRef}
      className="overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 text-[#000204] lg:py-20 dark:border-[#1E242C] dark:bg-[#0B0E13] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="space-y-5">
          <div className="w-full border-b border-[#E2E8F0] pb-6 dark:border-[#1E242C]">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#B97A14] dark:text-[#E5A93C]">
              NOSSAS OBRAS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-balance sm:text-5xl">
              Nossa qualidade está presente{" "}
              <span className="text-[#B97A14] dark:text-[#E5A93C]">
                em cada detalhe.
              </span>
            </h2>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
              Conheça projetos que traduzem nossa experiência, capacidade de
              execução e compromisso com a qualidade construtiva.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar fotos por ambiente"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold shadow-sm shadow-black/10 transition-all duration-200 hover:shadow-md dark:shadow-black/40 ${
                    active
                      ? "bg-[#000204] text-white dark:bg-[#E5A93C] dark:text-[#000204]"
                      : "border border-[#000204]/20 bg-white text-[#4B5563] hover:border-[#000204] hover:text-[#000204] dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#8F98A3] dark:hover:border-[#E5A93C] dark:hover:text-[#F4F5F6]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trilho horizontal pinado / grid filtrado */}
        <div
          ref={scrollContainerRef}
          onScroll={handleContainerScroll}
          className="no-scrollbar mt-8 overflow-x-auto lg:overflow-hidden"
        >
          <div
            ref={trackRef}
            className={`transition-all duration-500 ease-out ${
              transitioning
                ? "opacity-0 translate-y-2"
                : "opacity-100 translate-y-0"
            } ${
              filter === "todas"
                ? "flex gap-5 snap-x snap-mandatory lg:snap-none lg:w-max"
                : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhoto(index, photo.id)}
                data-cursor-label="Ver Obra"
                className={`group relative shrink-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#000204] text-left focus:outline-none focus:ring-2 focus:ring-[#E5A93C] dark:border-[#1E242C] ${
                  filter === "todas"
                    ? "w-[82vw] snap-start sm:w-[46vw] lg:w-[29vw] aspect-[4/5]"
                    : "w-full aspect-[4/5]"
                }`}
              >
                <ProgressiveImage
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={900}
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000204]/90 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#000204]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-4">
                  <p className="text-xs font-medium leading-snug text-white">
                    {photo.caption}
                  </p>
                  <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E5A93C]">
                    {photo.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Scrolling bar animada para rodar as fotos */}
        {filter === "todas" && (
          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              aria-label="Voltar fotos"
              onClick={() => handleScrubGallery(galleryProgress - 15)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#000204] shadow-sm transition-colors hover:border-[#B97A14] hover:text-[#B97A14] dark:border-[#1E242C] dark:bg-[#000204] dark:text-white dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="relative flex flex-1 items-center">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E242C]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#B97A14] to-[#E5A93C] transition-[width] duration-150 ease-out"
                  style={{ width: `${Math.max(5, galleryProgress)}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={galleryProgress}
                onChange={(e) => handleScrubGallery(Number(e.target.value))}
                aria-label="Rolar galeria de obras"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>

            <button
              type="button"
              aria-label="Avançar fotos"
              onClick={() => handleScrubGallery(galleryProgress + 15)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#000204] shadow-sm transition-colors hover:border-[#B97A14] hover:text-[#B97A14] dark:border-[#1E242C] dark:bg-[#000204] dark:text-white dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
            modalClosing ? "opacity-0" : "opacity-100"
          }`}
        >
          <button
            type="button"
            aria-label="Fechar visualização"
            onClick={closeModal}
            className="absolute inset-0 bg-[#000204]/92 backdrop-blur-md"
          />
          <div
            className={`relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-[#1E242C] bg-[#0B0E13] shadow-2xl transition-all duration-200 ${
              modalClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <div className="flex items-center justify-between rounded-t-2xl border-b border-[#1E242C] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#E5A93C]">
                  {String((selectedIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(filteredPhotos.length).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium text-white">
                  {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar visualização"
                className="p-1.5 text-[#8F98A3] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-b-2xl bg-[#000204] p-2 sm:p-3">
              <div
                key={activePhoto.id}
                className="overflow-hidden rounded-xl animate-[cgr-photo-in_0.5s_cubic-bezier(0.22,1,0.36,1)]"
              >
                <ProgressiveImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={1600}
                  height={1067}
                  wrapperClassName="max-h-[72vh] w-full flex items-center justify-center"
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
              </div>

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setSelectedIdx((i) =>
                        i === null
                          ? 0
                          : (i - 1 + filteredPhotos.length) %
                            filteredPhotos.length,
                      )
                    }
                    className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full border border-[#1E242C] bg-[#000204]/85 p-2.5 text-white shadow-md transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Próxima foto"
                    onClick={() =>
                      setSelectedIdx((i) =>
                        i === null ? 0 : (i + 1) % filteredPhotos.length,
                      )
                    }
                    className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full border border-[#1E242C] bg-[#000204]/85 p-2.5 text-white shadow-md transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { MagneticLink } from "@/components/motion/MagneticButton";
import {
  type ThemePreference,
  useTheme,
} from "@/components/motion/ThemeProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { assetPath } from "@/lib/asset-path";
import { buildWhatsAppUrl } from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

const NAV_LINKS = [
  { href: "#historia", label: "Sobre a CGR" },
  { href: "#especialidades", label: "Soluções" },
  { href: "#obras", label: "Nossas Obras" },
  { href: "#metodo-cgr", label: "Método CGR" },
];

const NEXT_THEME: Record<ThemePreference, ThemePreference> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const THEME_LABEL: Record<ThemePreference, string> = {
  system: "Tema: Sistema",
  light: "Tema: Claro",
  dark: "Tema: Escuro",
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { preference, resolved, setPreference } = useTheme();

  const ThemeIcon =
    preference === "system" ? Monitor : resolved === "dark" ? Moon : Sun;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md dark:border-[#1E242C] dark:bg-[#000204]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5">
        <a
          href="#topo"
          className="group flex items-center gap-3"
          aria-label="CGR Construtora - Início"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#E2E8F0] bg-white dark:border-[#1E242C]">
            <Image
              src={assetPath("/images/logo-cgr.webp")}
              alt="Logo CGR Construtora"
              fill
              sizes="40px"
              className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-[0.14em] text-[#000204] dark:text-white">
              CGR
            </span>
            <span className="text-[10px] font-medium tracking-[0.26em] text-[#4B5563] dark:text-[#8F98A3]">
              CONSTRUTORA
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#374151] transition-colors hover:text-[#B97A14] dark:text-[#8F98A3] dark:hover:text-[#E5A93C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setPreference(NEXT_THEME[preference])}
            aria-label={THEME_LABEL[preference]}
            title={THEME_LABEL[preference]}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] text-[#000204] transition-colors hover:border-[#000204] sm:h-9 sm:w-9 dark:border-[#1E242C] dark:text-white dark:hover:border-[#E5A93C]"
          >
            <ThemeIcon className="h-4 w-4" />
          </button>

          <MagneticLink
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_whatsapp_navbar_click")}
            aria-label="Falar no WhatsApp"
            title="Falar no WhatsApp"
            data-cursor-label="WhatsApp"
            data-testid="navbar-whatsapp-btn"
            className="h-11 w-11 rounded-full bg-[#25D366] text-white shadow-md transition-transform hover:scale-105 sm:h-10 sm:w-10"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </MagneticLink>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] text-[#000204] transition-colors hover:border-[#000204] md:hidden dark:border-[#1E242C] dark:text-white dark:hover:border-[#E5A93C]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <div
        className={`overflow-hidden border-t border-[#E2E8F0] bg-white transition-all duration-300 ease-out md:hidden dark:border-[#1E242C] dark:bg-[#000204] ${
          open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-[#000204] hover:text-[#B97A14] dark:text-white dark:hover:text-[#E5A93C]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

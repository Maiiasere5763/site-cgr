import { describe, expect, it } from "vitest";
import {
  buildLeadMessage,
  buildWhatsAppUrl,
  CGR_BRAND,
  FAQS,
  HISTORY_MILESTONES,
  OBRAS_PRONTAS_PHOTOS,
  SEO_KEYWORDS,
  SERVICES,
} from "./cgr-data";

describe("cgr-data", () => {
  it("keeps 100% CGR Construtora identity with zero ProMais mentions", () => {
    const serialized = JSON.stringify({
      CGR_BRAND,
      HISTORY_MILESTONES,
      SERVICES,
      OBRAS_PRONTAS_PHOTOS,
      FAQS,
      SEO_KEYWORDS,
    }).toLowerCase();

    expect(serialized).not.toContain("promais");
    expect(CGR_BRAND.name).toBe("CGR Construtora");
    expect(CGR_BRAND.domain).toBe("https://construtoracgr.com.br");
    expect(CGR_BRAND.positioning).toContain("investidor imobiliário");
    expect(CGR_BRAND.foundationYear).toBe(2017);
  });

  it("builds valid WhatsApp URL with default and custom messages", () => {
    const defaultUrl = buildWhatsAppUrl();
    expect(defaultUrl).toContain("https://wa.me/554522210109?text=");
    expect(decodeURIComponent(defaultUrl)).toContain("construtoracgr.com.br");

    const customUrl = buildWhatsAppUrl("  Orçamento Cascavel  ");
    expect(customUrl).toBe(
      "https://wa.me/554522210109?text=Or%C3%A7amento%20Cascavel",
    );
  });

  it("formats lead qualification message cleanly with fallbacks", () => {
    const msg = buildLeadMessage({
      nome: "Maria",
      cidade: "Toledo/PR",
      tipoObra: "Prédio",
      possuiTerreno: "Já tenho terreno",
    });
    expect(msg).toContain("Maria");
    expect(msg).toContain("Toledo/PR");
    expect(msg).toContain("Prédio");

    const fallback = buildLeadMessage({
      nome: "   ",
      cidade: "   ",
      tipoObra: "Casa de Alto Padrão",
      possuiTerreno: "Planejando",
    });
    expect(fallback).toContain("Cliente");
    expect(fallback).toContain("Cascavel/PR");
  });

  it("exposes history, 3 investor specialties, and finished houses photos", () => {
    expect(HISTORY_MILESTONES.map((m) => m.year)).toEqual([
      "2017",
      "2021",
      "2026",
    ]);
    expect(SERVICES.map((s) => s.id)).toEqual([
      "alto-padrao",
      "predios",
      "mcmv",
    ]);
    expect(OBRAS_PRONTAS_PHOTOS.length).toBe(10);
    for (const photo of OBRAS_PRONTAS_PHOTOS) {
      expect(photo.src).toMatch(/^\/images\/obras-prontas\/casa-\d{2}\.webp$/);
    }
  });
});

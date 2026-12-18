import { describe, expect, it } from "vitest";
import {
  buildLeadMessage,
  buildWhatsAppUrl,
  CGR_BRAND,
  FAQS,
  HERO_METRICS,
  METODO_CGR_ETAPAS,
  METODO_CGR_PILARES,
  OBRAS_PRONTAS_PHOTOS,
  QUALIFICATION_OPTIONS,
  SEO_KEYWORDS,
  SERVICES,
} from "./cgr-data";

describe("cgr-data", () => {
  it("keeps 100% CGR Construtora identity with zero ProMais mentions", () => {
    const serialized = JSON.stringify({
      CGR_BRAND,
      HERO_METRICS,
      METODO_CGR_PILARES,
      METODO_CGR_ETAPAS,
      QUALIFICATION_OPTIONS,
      SERVICES,
      OBRAS_PRONTAS_PHOTOS,
      FAQS,
      SEO_KEYWORDS,
    }).toLowerCase();

    expect(serialized).not.toContain("promais");
    expect(CGR_BRAND.name).toBe("CGR Construtora");
    expect(CGR_BRAND.domain).toBe("https://construtoracgr.com.br");
    expect(CGR_BRAND.positioning).toContain("INTELIGÊNCIA IMOBILIÁRIA");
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
      cidade: "Toledo",
      interesse: "Construir um edifício",
      etapa: "Já tenho terreno",
      viabilizacao: "Recursos próprios",
    });
    expect(msg).toContain("Maria");
    expect(msg).toContain("Toledo");
    expect(msg).toContain("Construir um edifício");
    expect(msg).toContain("Recursos próprios");

    const fallback = buildLeadMessage({
      nome: "   ",
      cidade: "   ",
      interesse: "Outros interesses",
      etapa: "Estou começando a planejar",
    });
    expect(fallback).toContain("Cliente");
    expect(fallback).toContain("Cascavel");
  });

  it("exposes 4 solutions, Método CGR, qualification options, and finished houses photos", () => {
    expect(SERVICES.map((s) => s.id)).toEqual([
      "residencias-personalizadas",
      "construcao-investimento",
      "empreendimentos-imobiliarios",
      "inteligencia-imobiliaria",
    ]);
    expect(METODO_CGR_PILARES).toHaveLength(3);
    expect(METODO_CGR_ETAPAS).toHaveLength(4);
    expect(QUALIFICATION_OPTIONS.interesses).toHaveLength(10);
    expect(QUALIFICATION_OPTIONS.etapas).toHaveLength(6);
    expect(QUALIFICATION_OPTIONS.viabilizacao).toHaveLength(5);
    expect(OBRAS_PRONTAS_PHOTOS.length).toBe(10);
    for (const photo of OBRAS_PRONTAS_PHOTOS) {
      expect(photo.src).toMatch(/^\/images\/obras-prontas\/casa-\d{2}\.webp$/);
    }
  });
});

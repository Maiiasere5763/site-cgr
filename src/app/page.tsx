import dynamic from "next/dynamic";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HistoriaCGR } from "@/components/HistoriaCGR";
import { MetodoCGR } from "@/components/MetodoCGR";
import { Navbar } from "@/components/Navbar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { SectionSkeleton } from "@/components/ui/Skeleton";
import { CGR_BRAND, FAQS } from "@/lib/cgr-data";

const PortfolioShowcase = dynamic(
  () =>
    import("@/components/PortfolioShowcase").then(
      (mod) => mod.PortfolioShowcase,
    ),
  {
    loading: () => <SectionSkeleton title="Obras Prontas" />,
  },
);

const FaqAndContact = dynamic(
  () => import("@/components/FaqAndContact").then((mod) => mod.FaqAndContact),
  {
    loading: () => <SectionSkeleton title="Dúvidas e Contato" />,
  },
);

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        name: CGR_BRAND.name,
        url: CGR_BRAND.domain,
        foundingDate: "2017",
        telephone: `+${CGR_BRAND.whatsappNumber}`,
        email: CGR_BRAND.email,
        areaServed: CGR_BRAND.regions,
        description: CGR_BRAND.tagline,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cascavel",
          addressRegion: "PR",
          addressCountry: "BR",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Schema.org JSON-LD estruturado com dados estáticos internos
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <HistoriaCGR />
        <ServicesGrid />
        <PortfolioShowcase />
        <MetodoCGR />
        <FaqAndContact />
      </main>
      <Footer />
    </>
  );
}

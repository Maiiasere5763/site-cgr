import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { MotionSystem } from "@/components/motion/MotionSystem";
import { ThemeProvider } from "@/components/motion/ThemeProvider";
import { assetPath } from "@/lib/asset-path";
import { CGR_BRAND, SEO_KEYWORDS } from "@/lib/cgr-data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || CGR_BRAND.domain;
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "CGR Construtora | Construção Residencial e Comercial em Cascavel e Toledo PR",
    template: "%s | CGR Construtora",
  },
  description:
    "CGR Construtora em Cascavel e Toledo/PR: obras residenciais de alto padrão, galpões comerciais e reformas com gestão técnica, prazo e orçamento transparente.",
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: assetPath("/images/favicon-cgr.png"), type: "image/png" }],
    apple: assetPath("/images/favicon-cgr.png"),
  },
  verification: googleVerification ? { google: googleVerification } : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: CGR_BRAND.name,
    title: "CGR Construtora | Confiança, Gestão e Resultado em Obras",
    description:
      "Construção residencial personalizada, galpões comerciais e reformas estruturais em Cascavel e Toledo/PR. Do projeto às chaves com acompanhamento próximo.",
    images: [
      {
        url: "/images/obras-prontas/casa-01.webp",
        width: 1280,
        height: 960,
        alt: "Casa de alto padrão entregue pela CGR Construtora em Cascavel/PR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CGR Construtora | Cascavel e Toledo PR",
    description:
      "Casas de alto padrão, prédios e Minha Casa Minha Vida para o investidor imobiliário.",
    images: ["/images/obras-prontas/casa-01.webp"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem("cgr-theme-preference");var d=p==="dark"||(p!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.dataset.theme=d?"dark":"light";}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Evita flash de tema antes da hidratação
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#000204] dark:bg-[#000204] dark:text-[#F8FAFC]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#000204] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white dark:focus:bg-[#E5A93C] dark:focus:text-[#000204]"
        >
          Pular para o conteúdo
        </a>
        <ThemeProvider>
          <MotionSystem>{children}</MotionSystem>
        </ThemeProvider>
      </body>
    </html>
  );
}

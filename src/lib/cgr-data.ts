import { assetPath } from "@/lib/asset-path";

export interface ObraPhoto {
  id: string;
  src: string;
  alt: string;
  category: "fachadas" | "interiores" | "lazer";
  caption: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CGR_BRAND = {
  name: "CGR Construtora",
  shortName: "CGR",
  positioning: "A CGR é a construtora do investidor imobiliário.",
  tagline:
    "Desde 2017 em Cascavel e Toledo, construímos casas de alto padrão, prédios e unidades Minha Casa Minha Vida com custo fechado antes de abrir a vala.",
  foundationYear: 2017,
  domain: "https://construtoracgr.com.br",
  whatsappNumber: "554522210109",
  whatsappDisplay: "(45) 2221-0109",
  instagramHandle: "@cgrconstrutora",
  regions: ["Cascavel/PR", "Toledo/PR", "Oeste do Paraná"],
  email: "contato@construtoracgr.com.br",
  address: "Cascavel, Paraná. Atendimento no Oeste do PR.",
} as const;

export const SEO_KEYWORDS = [
  "construtora para investidor imobiliário",
  "construtora em Cascavel PR",
  "CGR Construtora",
  "casas de alto padrão Cascavel",
  "construção de prédios Cascavel e Toledo",
  "construtora Minha Casa Minha Vida Cascavel",
  "incorporação imobiliária Oeste do Paraná",
  "execução de obra com preço fechado",
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Olá! Vim pelo site construtoracgr.com.br e quero conversar sobre um investimento ou obra com a CGR.";
  const encoded = encodeURIComponent(customMessage?.trim() || defaultMsg);
  return `https://wa.me/${CGR_BRAND.whatsappNumber}?text=${encoded}`;
}

export function buildLeadMessage(input: {
  nome: string;
  cidade: string;
  tipoObra: string;
  possuiTerreno: string;
}): string {
  const nome = input.nome.trim() || "Cliente";
  const cidade = input.cidade.trim() || "Cascavel/PR";
  return `Olá, equipe CGR Construtora! Meu nome é ${nome}. Tenho interesse em ${input.tipoObra} em ${cidade} (${input.possuiTerreno}). Quero agendar uma conversa técnica.`;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: "2017",
    title: "Assinatura direta no canteiro",
    text: "A CGR começou em Cascavel levando as iniciais do fundador no nome. Quem assina o contrato acompanha a fundação, o prumo e a entrega.",
  },
  {
    year: "2021",
    title: "Foco em retorno imobiliário",
    text: "Passamos a estruturar obras pensadas para liquidez: residências de alto padrão para revenda, edifícios compactos e unidades Minha Casa Minha Vida.",
  },
  {
    year: "2026",
    title: "Rumo aos 10 anos no Oeste do Paraná",
    text: "Entrando no décimo ano entre Cascavel e Toledo, mantendo controle de custo por etapa para proteger a margem de quem investe e o patrimônio de quem mora.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "alto-padrao",
    title: "Casas de Alto Padrão",
    description:
      "Você traz o projeto e nós executamos esquadrias amplas, pedra natural, pé-direito duplo e área de lazer sem improvisar no canteiro.",
    highlights: [
      "Planilha fechada antes da fundação",
      "Alinhamento semanal com seu arquiteto",
    ],
    whatsappMessage:
      "Olá! Quero orçamento para construir uma casa de alto padrão com a CGR Construtora.",
  },
  {
    id: "predios",
    title: "Prédios",
    description:
      "Obras multifamiliares e incorporações com compras programadas para não perder meses de rentabilidade por atraso de entrega.",
    highlights: [
      "Cronograma físico e financeiro por etapa",
      "Gestão simultânea de frentes de trabalho",
    ],
    whatsappMessage:
      "Olá! Tenho interesse em construir um prédio/empreendimento com a CGR Construtora.",
  },
  {
    id: "mcmv",
    title: "Minha Casa Minha Vida",
    description:
      "Unidades econômicas dentro do caderno técnico de financiamento, com canteiro padronizado para girar capital rápido.",
    highlights: [
      "Conformidade com vistorias e medições Caixa",
      "Redução de desperdício em escala",
    ],
    whatsappMessage:
      "Olá! Quero conversar sobre construção no padrão Minha Casa Minha Vida com a CGR.",
  },
];

export const OBRAS_PRONTAS_PHOTOS: ObraPhoto[] = [
  {
    id: "casa-01",
    src: assetPath("/images/obras-prontas/casa-01.webp"),
    alt: "Sobrado contemporâneo de alto padrão entregue pela CGR Construtora",
    category: "fachadas",
    caption: "Sobrado contemporâneo entregue em Cascavel",
  },
  {
    id: "casa-02",
    src: assetPath("/images/obras-prontas/casa-02.webp"),
    alt: "Sala com pé-direito duplo, escada em mármore e guarda-corpo em vidro",
    category: "interiores",
    caption: "Pé-direito duplo com escada e guarda-corpo em vidro",
  },
  {
    id: "casa-03",
    src: assetPath("/images/obras-prontas/casa-03.webp"),
    alt: "Cozinha gourmet planejada integrada em casa pronta da CGR",
    category: "interiores",
    caption: "Cozinha gourmet com iluminação embutida",
  },
  {
    id: "casa-04",
    src: assetPath("/images/obras-prontas/casa-04.webp"),
    alt: "Fachada térrea branca com pedra natural e porta pivotante em madeira",
    category: "fachadas",
    caption: "Fachada térrea com pedra natural e porta pivotante",
  },
  {
    id: "casa-05",
    src: assetPath("/images/obras-prontas/casa-05.webp"),
    alt: "Área de lazer com piscina iluminada e deck entregue pela CGR",
    category: "lazer",
    caption: "Piscina com impermeabilização e deck",
  },
  {
    id: "casa-06",
    src: assetPath("/images/obras-prontas/casa-06.webp"),
    alt: "Residência neoclássica branca finalizada pela CGR Construtora",
    category: "fachadas",
    caption: "Residência neoclássica entregue",
  },
  {
    id: "casa-07",
    src: assetPath("/images/obras-prontas/casa-07.webp"),
    alt: "Casa térrea com revestimento em pedra rústica e beiral em madeira",
    category: "fachadas",
    caption: "Pedra natural e beiral amadeirado",
  },
  {
    id: "casa-08",
    src: assetPath("/images/obras-prontas/casa-08.webp"),
    alt: "Piscina e área gourmet envidraçada em casa concluída",
    category: "lazer",
    caption: "Piscina e área gourmet envidraçada",
  },
  {
    id: "casa-09",
    src: assetPath("/images/obras-prontas/casa-09.webp"),
    alt: "Deck de madeira e paisagismo em residência entregue pela CGR",
    category: "lazer",
    caption: "Deck em madeira e paisagismo",
  },
  {
    id: "casa-10",
    src: assetPath("/images/obras-prontas/casa-10.webp"),
    alt: "Fachada moderna com pórtico alto envidraçado concluída pela CGR",
    category: "fachadas",
    caption: "Pórtico alto envidraçado e iluminação linear",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Como funciona o orçamento antes de fechar contrato?",
    answer:
      "Recebemos seu projeto (ou indicamos arquiteto parceiro), levantamos quantitativos com preços reais de Cascavel e Toledo e fechamos memorial descritivo e planilha por etapa antes de iniciar, com regras claras de prazo e reajuste.",
  },
  {
    question: "Vocês cuidam de aprovações, Habite-se e garantia pós-obra?",
    answer:
      "Sim. Acompanhamos a regularização junto à Prefeitura e condomínio até o Habite-se, com responsabilidade técnica assinada e garantia construtiva prevista em lei (NBR 15575).",
  },
  {
    question:
      "Vocês atendem apenas em Cascavel e executam Minha Casa Minha Vida?",
    answer:
      "Nossa base fica em Cascavel/PR, com obras frequentes em Toledo/PR e região. Executamos casas de alto padrão, prédios e unidades MCMV seguindo o caderno técnico e o cronograma de medições bancárias.",
  },
];

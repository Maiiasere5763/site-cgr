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
  image: string;
  imageAlt: string;
  interestValue: string;
  whatsappMessage: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}

export interface MetodoPilar {
  id: string;
  title: string;
  description: string;
}

export interface MetodoEtapa {
  id: string;
  label: string;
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
  positioning: "EXPERIÊNCIA EM CONSTRUÇÃO. INTELIGÊNCIA IMOBILIÁRIA.",
  tagline:
    "Unimos experiência, gestão profissional e inteligência imobiliária para transformar projetos em patrimônios de valor.",
  subtagline:
    "Residências de alto padrão, construções para investimento e empreendimentos imobiliários.",
  foundationYear: 2017,
  domain: "https://cgrconstrutora.com.br",
  whatsappNumber: "554522210109",
  whatsappDisplay: "(45) 2221-0109",
  instagramHandle: "@cgrconstrutora",
  regions: ["Cascavel/PR", "Toledo/PR", "Oeste do Paraná"],
  email: "contato@cgrconstrutora.com.br",
  address: "Cascavel, Paraná. Atendimento no Oeste do PR.",
} as const;

export const HERO_METRICS: MetricItem[] = [
  { value: "80+", label: "Obras realizadas" },
  { value: "Desde 2017", label: "Construindo experiência" },
  { value: "Cascavel e região", label: "Atuação regional" },
];

export const SOBRE_HIGHLIGHTS: MetricItem[] = [
  { value: "80+", label: "Obras realizadas" },
  { value: "Desde 2017", label: "Construindo experiência" },
  { value: "Cascavel e região", label: "Atuação sólida no Oeste do Paraná" },
  { value: "Residenciais, prédios e empreendimentos", label: "" },
];

export const QUALIFICATION_OPTIONS = {
  cidades: ["Cascavel", "Toledo", "Outra cidade (informar)"],
  interesses: [
    "Construir uma residência de alto padrão",
    "Construir uma residência convencional",
    "Construir pelo Minha Casa Minha Vida",
    "Construir imóveis para venda ou locação",
    "Construir um edifício",
    "Construir um imóvel comercial ou industrial",
    "Desenvolver um loteamento",
    "Tenho um terreno e busco uma parceria",
    "Busco oportunidades de investimento imobiliário",
    "Outros interesses",
  ],
  etapas: [
    "Estou começando a planejar",
    "Ainda não tenho terreno",
    "Já tenho terreno",
    "Já tenho terreno e projeto",
    "Estou buscando uma construtora",
    "Tenho uma obra em andamento",
  ],
  viabilizacao: [
    "Recursos próprios",
    "Financiamento bancário",
    "Recursos próprios e financiamento",
    "Parceria ou permuta",
    "Ainda estou avaliando",
  ],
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
    "Olá! Vim pelo site cgrconstrutora.com.br e quero conversar sobre um investimento ou obra com a CGR.";
  const encoded = encodeURIComponent(customMessage?.trim() || defaultMsg);
  return `https://wa.me/${CGR_BRAND.whatsappNumber}?text=${encoded}`;
}

export function buildLeadMessage(input: {
  nome: string;
  cidade: string;
  outraCidade?: string;
  interesse: string;
  etapa: string;
  viabilizacao?: string;
}): string {
  const nome = input.nome.trim() || "Cliente";
  const cidade =
    input.cidade === "Outra cidade (informar)" && input.outraCidade?.trim()
      ? input.outraCidade.trim()
      : input.cidade.trim() || "Cascavel";
  const linhas = [
    `Olá, equipe CGR Construtora! Meu nome é ${nome}.`,
    `• Cidade do empreendimento: ${cidade}`,
    `• Interesse: ${input.interesse}`,
    `• Etapa atual: ${input.etapa}`,
  ];
  if (input.viabilizacao?.trim()) {
    linhas.push(`• Viabilização: ${input.viabilizacao.trim()}`);
  }
  linhas.push("Gostaria de conversar com um especialista sobre o meu projeto.");
  return linhas.join("\n");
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
    id: "residencias-personalizadas",
    title: "Residências personalizadas",
    description:
      "Construções de alto padrão que traduzem seu estilo de vida, com conforto, qualidade e atenção aos detalhes.",
    image: assetPath("/images/obras-prontas/casa-06.webp"),
    imageAlt: "Residência neoclássica personalizada executada pela CGR",
    interestValue: "Construir uma residência de alto padrão",
    whatsappMessage:
      "Olá! Quero conversar sobre a construção de uma residência personalizada de alto padrão com a CGR.",
  },
  {
    id: "construcao-investimento",
    title: "Construção para investimento",
    description:
      "Soluções para quem deseja construir para vender, alugar ou gerar renda, com planejamento e visão de mercado.",
    image: assetPath("/images/obras-prontas/casa-01.webp"),
    imageAlt: "Casa contemporânea construída para valorização e venda",
    interestValue: "Construir imóveis para venda ou locação",
    whatsappMessage:
      "Olá! Tenho interesse em construção para investimento com a CGR Construtora.",
  },
  {
    id: "empreendimentos-imobiliarios",
    title: "Empreendimentos imobiliários",
    description:
      "Planejamento e execução de projetos imobiliários, integrando engenharia, gestão de obras e inteligência financeira.",
    image: assetPath("/images/obras-prontas/casa-10.webp"),
    imageAlt: "Empreendimento com pórtico arquitetônico e gestão CGR",
    interestValue: "Construir um edifício",
    whatsappMessage:
      "Olá! Quero conversar sobre planejamento e execução de empreendimentos imobiliários com a CGR.",
  },
  {
    id: "inteligencia-imobiliaria",
    title: "Inteligência imobiliária",
    description:
      "Orientação para proprietários de terrenos, investidores e empresários que desejam avaliar e desenvolver novas oportunidades imobiliárias.",
    image: assetPath("/images/obras-prontas/casa-04.webp"),
    imageAlt: "Projeto avaliado com inteligência imobiliária pela CGR",
    interestValue: "Busco oportunidades de investimento imobiliário",
    whatsappMessage:
      "Olá! Quero conhecer a frente de inteligência imobiliária e parcerias da CGR Construtora.",
  },
];

export const METODO_CGR_PILARES: MetodoPilar[] = [
  {
    id: "confianca",
    title: "Confiança para decidir.",
    description:
      "Informação, experiência e transparência para orientar suas decisões desde o primeiro momento.",
  },
  {
    id: "gestao",
    title: "Gestão para construir.",
    description:
      "Planejamento, organização e acompanhamento profissional durante toda a execução da obra.",
  },
  {
    id: "resultado",
    title: "Resultado para valorizar.",
    description:
      "Qualidade construtiva e visão patrimonial orientadas aos objetivos de cada cliente: morar, investir ou expandir.",
  },
];

export const METODO_CGR_ETAPAS: MetodoEtapa[] = [
  { id: "objetivo", label: "Entendemos seu objetivo" },
  { id: "planejamento", label: "Planejamos o projeto" },
  { id: "execucao", label: "Executamos com gestão e controle" },
  { id: "entrega", label: "Entregamos com qualidade" },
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
  {
    id: "casa-11",
    src: assetPath("/images/obras-prontas/casa-11.webp"),
    alt: "Sala com pé-direito duplo, escada iluminada em LED e lustre",
    category: "interiores",
    caption: "Pé-direito duplo com escada iluminada",
  },
  {
    id: "casa-12",
    src: assetPath("/images/obras-prontas/casa-12.webp"),
    alt: "Mezanino com guarda-corpo em vidro e luminárias pendentes",
    category: "interiores",
    caption: "Mezanino com guarda-corpo em vidro",
  },
  {
    id: "casa-13",
    src: assetPath("/images/obras-prontas/casa-13.webp"),
    alt: "Hall de entrada com pé-direito duplo e pele de vidro",
    category: "interiores",
    caption: "Hall envidraçado com pé-direito duplo",
  },
  {
    id: "casa-14",
    src: assetPath("/images/obras-prontas/casa-14.webp"),
    alt: "Lustre sobre hall envidraçado e escada com guarda-corpo em vidro",
    category: "interiores",
    caption: "Iluminação de destaque e esquadrias altas",
  },
  {
    id: "casa-15",
    src: assetPath("/images/obras-prontas/casa-15.webp"),
    alt: "Pavimento superior com piso amadeirado e sanca em LED",
    category: "interiores",
    caption: "Pavimento superior com sanca iluminada",
  },
  {
    id: "casa-16",
    src: assetPath("/images/obras-prontas/casa-16.webp"),
    alt: "Circulação íntima com guarda-corpo em vidro e lustre",
    category: "interiores",
    caption: "Circulação superior integrada",
  },
  {
    id: "casa-17",
    src: assetPath("/images/obras-prontas/casa-17.webp"),
    alt: "Living amplo integrado com porcelanato polido e escada",
    category: "interiores",
    caption: "Living integrado com porcelanato polido",
  },
  {
    id: "casa-18",
    src: assetPath("/images/obras-prontas/casa-18.webp"),
    alt: "Banheiro finalizado com box em vidro e revestimento amadeirado",
    category: "interiores",
    caption: "Banheiro com revestimento amadeirado",
  },
  {
    id: "casa-19",
    src: assetPath("/images/obras-prontas/casa-19.webp"),
    alt: "Lavabo com bancada esculpida e espelho amplo",
    category: "interiores",
    caption: "Lavabo com bancada esculpida",
  },
  {
    id: "casa-20",
    src: assetPath("/images/obras-prontas/casa-20.webp"),
    alt: "Sala de estar com escada plissada e parede em pedra natural",
    category: "interiores",
    caption: "Escada plissada e detalhe em pedra natural",
  },
  {
    id: "casa-21",
    src: assetPath("/images/obras-prontas/casa-21.webp"),
    alt: "Banheiro finalizado com bancada esculpida e nicho metálico",
    category: "interiores",
    caption: "Banheiro com bancada esculpida e nicho metálico",
  },
  {
    id: "casa-22",
    src: assetPath("/images/obras-prontas/casa-22.webp"),
    alt: "Hall superior com luminárias pendentes e escada em vidro",
    category: "interiores",
    caption: "Hall superior com pendentes e escada em vidro",
  },
  {
    id: "casa-23",
    src: assetPath("/images/obras-prontas/casa-23.webp"),
    alt: "Cozinha planejada com ilha central e iluminação embutida",
    category: "interiores",
    caption: "Cozinha planejada com ilha e marcenaria sob medida",
  },
  {
    id: "casa-24",
    src: assetPath("/images/obras-prontas/casa-24.webp"),
    alt: "Área gourmet com bancada em mármore e churrasqueira revestida",
    category: "interiores",
    caption: "Área gourmet com bancada em mármore e churrasqueira",
  },
  {
    id: "casa-25",
    src: assetPath("/images/obras-prontas/casa-25.webp"),
    alt: "Mezanino superior com lustre de cristal e piso amadeirado",
    category: "interiores",
    caption: "Mezanino superior com lustre e piso amadeirado",
  },
  {
    id: "casa-26",
    src: assetPath("/images/obras-prontas/casa-26.webp"),
    alt: "Living integrado com escada em mármore e pé-direito duplo",
    category: "interiores",
    caption: "Escada em mármore e pé-direito duplo integrado",
  },
  {
    id: "casa-27",
    src: assetPath("/images/obras-prontas/casa-27.webp"),
    alt: "Fachada térrea com muro em pedra natural e acesso amadeirado",
    category: "fachadas",
    caption: "Fachada térrea com pedra natural e acesso amadeirado",
  },
  {
    id: "casa-28",
    src: assetPath("/images/obras-prontas/casa-28.webp"),
    alt: "Piscina com prainha e área gourmet envidraçada",
    category: "lazer",
    caption: "Piscina com prainha e área gourmet envidraçada",
  },
  {
    id: "casa-29",
    src: assetPath("/images/obras-prontas/casa-29.webp"),
    alt: "Residência neoclássica térrea com paisagismo executado",
    category: "fachadas",
    caption: "Residência neoclássica térrea com paisagismo",
  },
  {
    id: "casa-30",
    src: assetPath("/images/obras-prontas/casa-30.webp"),
    alt: "Fachada neoclássica com revestimento em pedra natural e esquadrias pretas",
    category: "fachadas",
    caption: "Fachada neoclássica com revestimento em pedra",
  },
  {
    id: "casa-31",
    src: assetPath("/images/obras-prontas/casa-31.webp"),
    alt: "Banheiro com bancada em mármore e nichos metálicos",
    category: "interiores",
    caption: "Banheiro com bancada em mármore e nichos metálicos",
  },
  {
    id: "casa-32",
    src: assetPath("/images/obras-prontas/casa-32.webp"),
    alt: "Suíte com box em vidro e espelho amplo",
    category: "interiores",
    caption: "Suíte com box em vidro e espelho amplo",
  },
  {
    id: "casa-33",
    src: assetPath("/images/obras-prontas/casa-33.webp"),
    alt: "Hall com painel ripado e escada iluminada",
    category: "interiores",
    caption: "Hall com painel ripado e escada iluminada",
  },
  {
    id: "casa-34",
    src: assetPath("/images/obras-prontas/casa-34.webp"),
    alt: "Banheiro contemporâneo com metais pretos",
    category: "interiores",
    caption: "Banheiro contemporâneo com metais pretos",
  },
  {
    id: "casa-35",
    src: assetPath("/images/obras-prontas/casa-35.webp"),
    alt: "Escada plissada e parede em mármore travertino",
    category: "interiores",
    caption: "Escada plissada e parede em mármore travertino",
  },
  {
    id: "casa-36",
    src: assetPath("/images/obras-prontas/casa-36.webp"),
    alt: "Vista superior do pé-direito duplo com arandelas",
    category: "interiores",
    caption: "Vista superior do pé-direito duplo com arandelas",
  },
  {
    id: "casa-37",
    src: assetPath("/images/obras-prontas/casa-37.webp"),
    alt: "Guarda-corpo em vidro e cortina pé-direito duplo",
    category: "interiores",
    caption: "Guarda-corpo em vidro e cortina pé-direito duplo",
  },
  {
    id: "casa-38",
    src: assetPath("/images/obras-prontas/casa-38.webp"),
    alt: "Banheiro máster com cuba dupla e espelho LED",
    category: "interiores",
    caption: "Banheiro máster com cuba dupla e espelho LED",
  },
  {
    id: "casa-39",
    src: assetPath("/images/obras-prontas/casa-39.webp"),
    alt: "Sala de jantar integrada à cozinha gourmet",
    category: "interiores",
    caption: "Sala de jantar integrada à cozinha gourmet",
  },
  {
    id: "casa-40",
    src: assetPath("/images/obras-prontas/casa-40.webp"),
    alt: "Estar íntimo com painel amadeirado e sanca",
    category: "interiores",
    caption: "Estar íntimo com painel amadeirado e sanca",
  },
  {
    id: "casa-41",
    src: assetPath("/images/obras-prontas/casa-41.webp"),
    alt: "Cozinha gourmet ampla com ilha em porcelanato",
    category: "interiores",
    caption: "Cozinha gourmet ampla com ilha em porcelanato",
  },
  {
    id: "casa-42",
    src: assetPath("/images/obras-prontas/casa-42.webp"),
    alt: "Cozinha planejada com iluminação linear",
    category: "interiores",
    caption: "Cozinha planejada com iluminação linear",
  },
  {
    id: "casa-43",
    src: assetPath("/images/obras-prontas/casa-43.webp"),
    alt: "Hall com escada em mármore e painel espelhado",
    category: "interiores",
    caption: "Hall com escada em mármore e painel espelhado",
  },
  {
    id: "casa-44",
    src: assetPath("/images/obras-prontas/casa-44.webp"),
    alt: "Esquadrias em pele de vidro e lustre de cristal",
    category: "interiores",
    caption: "Esquadrias em pele de vidro e lustre de cristal",
  },
  {
    id: "casa-45",
    src: assetPath("/images/obras-prontas/casa-45.webp"),
    alt: "Escada com guarda-corpo em vidro e hall envidraçado",
    category: "interiores",
    caption: "Escada com guarda-corpo em vidro e hall envidraçado",
  },
  {
    id: "casa-46",
    src: assetPath("/images/obras-prontas/casa-46.webp"),
    alt: "Closet e circulação com portas em vidro reflecta",
    category: "interiores",
    caption: "Closet e circulação com portas em vidro reflecta",
  },
  {
    id: "casa-47",
    src: assetPath("/images/obras-prontas/casa-47.webp"),
    alt: "Circulação íntima com sanca em gesso e lustre",
    category: "interiores",
    caption: "Circulação íntima com sanca em gesso e lustre",
  },
  {
    id: "casa-48",
    src: assetPath("/images/obras-prontas/casa-48.webp"),
    alt: "Escada em mármore com degraus iluminados",
    category: "interiores",
    caption: "Escada em mármore com degraus iluminados",
  },
  {
    id: "casa-49",
    src: assetPath("/images/obras-prontas/casa-49.webp"),
    alt: "Living com pé-direito duplo e lustre central",
    category: "interiores",
    caption: "Living com pé-direito duplo e lustre central",
  },
  {
    id: "casa-50",
    src: assetPath("/images/obras-prontas/casa-50.webp"),
    alt: "Sala integrada com ilha em mármore e pé-direito alto",
    category: "interiores",
    caption: "Sala integrada com ilha em mármore e pé-direito alto",
  },
  {
    id: "casa-51",
    src: assetPath("/images/obras-prontas/casa-51.webp"),
    alt: "Escada plissada com guarda-corpo em vidro",
    category: "interiores",
    caption: "Escada plissada com guarda-corpo em vidro",
  },
  {
    id: "casa-52",
    src: assetPath("/images/obras-prontas/casa-52.webp"),
    alt: "Banheiro com revestimento amadeirado e nicho",
    category: "interiores",
    caption: "Banheiro com revestimento amadeirado e nicho",
  },
  {
    id: "casa-53",
    src: assetPath("/images/obras-prontas/casa-53.webp"),
    alt: "Lavabo contemporâneo com marcenaria sob medida",
    category: "interiores",
    caption: "Lavabo contemporâneo com marcenaria sob medida",
  },
  {
    id: "casa-54",
    src: assetPath("/images/obras-prontas/casa-54.webp"),
    alt: "Sobrado contemporâneo com garagem ampla",
    category: "fachadas",
    caption: "Sobrado contemporâneo com garagem ampla",
  },
  {
    id: "casa-55",
    src: assetPath("/images/obras-prontas/casa-55.webp"),
    alt: "Fachada com brises verticais e pele de vidro",
    category: "fachadas",
    caption: "Fachada com brises verticais e pele de vidro",
  },
  {
    id: "casa-56",
    src: assetPath("/images/obras-prontas/casa-56.webp"),
    alt: "Residência térrea com muro em pedra e jardim",
    category: "fachadas",
    caption: "Residência térrea com muro em pedra e jardim",
  },
  {
    id: "casa-57",
    src: assetPath("/images/obras-prontas/casa-57.webp"),
    alt: "Acesso em paver com fachada em pedra natural",
    category: "fachadas",
    caption: "Acesso em paver com fachada em pedra natural",
  },
  {
    id: "casa-58",
    src: assetPath("/images/obras-prontas/casa-58.webp"),
    alt: "Piscina aquecida integrada à área gourmet",
    category: "lazer",
    caption: "Piscina aquecida integrada à área gourmet",
  },
  {
    id: "casa-59",
    src: assetPath("/images/obras-prontas/casa-59.webp"),
    alt: "Portal de entrada em madeira e pedra natural",
    category: "fachadas",
    caption: "Portal de entrada em madeira e pedra natural",
  },
  {
    id: "casa-60",
    src: assetPath("/images/obras-prontas/casa-60.webp"),
    alt: "Porta pivotante em madeira ripada e pedra",
    category: "fachadas",
    caption: "Porta pivotante em madeira ripada e pedra",
  },
  {
    id: "casa-61",
    src: assetPath("/images/obras-prontas/casa-61.webp"),
    alt: "Fachada neoclássica com molduras e jardim",
    category: "fachadas",
    caption: "Fachada neoclássica com molduras e jardim",
  },
  {
    id: "casa-62",
    src: assetPath("/images/obras-prontas/casa-62.webp"),
    alt: "Área de lazer com piscina e esquadrias pretas",
    category: "lazer",
    caption: "Área de lazer com piscina e esquadrias pretas",
  },
  {
    id: "casa-63",
    src: assetPath("/images/obras-prontas/casa-63.webp"),
    alt: "Corredor lateral com pisantes e muro em pedra",
    category: "fachadas",
    caption: "Corredor lateral com pisantes e muro em pedra",
  },
  {
    id: "casa-64",
    src: assetPath("/images/obras-prontas/casa-64.webp"),
    alt: "Circulação externa em pedra natural e paisagismo",
    category: "fachadas",
    caption: "Circulação externa em pedra natural e paisagismo",
  },
  {
    id: "casa-65",
    src: assetPath("/images/obras-prontas/casa-65.webp"),
    alt: "Fachada com beiral amadeirado e jardim frontal",
    category: "fachadas",
    caption: "Fachada com beiral amadeirado e jardim frontal",
  },
  {
    id: "casa-66",
    src: assetPath("/images/obras-prontas/casa-66.webp"),
    alt: "Deck em madeira integrado ao espaço gourmet",
    category: "lazer",
    caption: "Deck em madeira integrado ao espaço gourmet",
  },
  {
    id: "casa-67",
    src: assetPath("/images/obras-prontas/casa-67.webp"),
    alt: "Fachada moderna com porta alta e jardim",
    category: "fachadas",
    caption: "Fachada moderna com porta alta e jardim",
  },
  {
    id: "casa-68",
    src: assetPath("/images/obras-prontas/casa-68.webp"),
    alt: "Lateral com revestimento em pedra natural",
    category: "fachadas",
    caption: "Lateral com revestimento em pedra natural",
  },
  {
    id: "casa-69",
    src: assetPath("/images/obras-prontas/casa-69.webp"),
    alt: "Residência térrea com iluminação linear no beiral",
    category: "fachadas",
    caption: "Residência térrea com iluminação linear no beiral",
  },
  {
    id: "casa-70",
    src: assetPath("/images/obras-prontas/casa-70.webp"),
    alt: "Garagem coberta com iluminação embutida",
    category: "fachadas",
    caption: "Garagem coberta com iluminação embutida",
  },
  {
    id: "casa-71",
    src: assetPath("/images/obras-prontas/casa-71.webp"),
    alt: "Pórtico frontal e acesso em paver",
    category: "fachadas",
    caption: "Pórtico frontal e acesso em paver",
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

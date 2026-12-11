import type { TierOption } from "../../../selectors/tier-selector";

export type ScienceListicleLocale = "en" | "pt-BR" | "es";

export interface ComparisonBarMetric {
  label: string;
  valueLabel: string;
  pct: number;
  highlight?: boolean;
}

export interface ScienceReasonItem {
  number: string;
  headline: string;
  imageSrc: string;
  imageRatio: "4/3" | "16/9";
  imageAlt: string;
  imageCaption: string;
  paragraphs: string[];
  calloutTitle: string;
  calloutSummary: string;
  bars?: ComparisonBarMetric[];
  stats?: Array<{ value: string; label: string }>;
  checklist?: string[];
}

export interface ReplacedBottleItem {
  name: string;
  monthlyCents: number;
}

export interface ScienceListicle02Data {
  currency: "USD" | "BRL" | "EUR";
  disclosureBar: string;
  masthead: {
    publicationName: string;
    sectionTag: string;
    readMeta: string;
  };
  article: {
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    deck: string;
    authorName: string;
    authorCredentials: string;
    updatedAndReadTime: string;
    authorAvatarSrc: string;
    heroImageSrc: string;
    heroImageAlt: string;
    heroImageCaption: string;
    reasons: ScienceReasonItem[];
    midCta: {
      headline: string;
      subheadline: string;
      ctaLabel: string;
    };
  };
  sidebar: {
    badge: string;
    imageSrc: string;
    imageAlt: string;
    productName: string;
    ratingScore: number;
    ratingCount: string;
    ratingSrLabel: string;
    monthlyCents: number;
    sixBottleCents: number;
    perMonthSuffix: string;
    savingsNote: string;
    perks: string[];
    ctaLabel: string;
    guaranteeMicro: string;
  };
  offerBox: {
    headline: string;
    subheadline: string;
    productImageSrc: string;
    productImageAlt: string;
    replacesTitle: string;
    replacedBottles: ReplacedBottleItem[];
    sixBottlesTotalLabel: string;
    kovaTotalLabel: string;
    perMonthSuffix: string;
    ratingScore: number;
    ratingCount: string;
    ratingSrLabel: string;
    tiers: TierOption[];
    subscribeDiscountPct: number;
    assurances: string[];
    addedToastPrefix: string;
  };
  guarantee: {
    sealNumber: string;
    sealUnit: string;
    headline: string;
    body: string;
    steps: Array<{ num: string; title: string; detail: string }>;
    ctaLabel: string;
    supportLine: string;
  };
  stickyBar: {
    productName: string;
    ctaLabel: string;
    note: string;
  };
  footerDisclaimer: string;
  footerCopyright: string;
}

export const SCIENCE_LISTICLE_02_DEMO: Record<
  ScienceListicleLocale,
  ScienceListicle02Data
> = {
  en: {
    currency: "USD",
    disclosureBar: "CONSUMER SCIENCE REVIEW · INDEPENDENT FORMULATION AUDIT",
    masthead: {
      publicationName: "LONGEVITY BRIEF",
      sectionTag: "Consumer Science Review",
      readMeta: "Updated Recently · 4 min read",
    },
    article: {
      headlineStart: "5 Clinical Reasons High-Performers Are Replacing 6 Supplement Bottles With ",
      headlineHighlight: "One Cellular Daily Scoop",
      headlineEnd: "",
      deck: "A biochemical audit of pill fatigue, under-dosed blends, and how consolidating 92 bioavailable nutrients into one morning formula cuts monthly supplement spend by 68%.",
      authorName: "Dr. Elena Vance, PhD",
      authorCredentials: "Nutritional Biochemistry Editor · Consumer Science Review",
      updatedAndReadTime: "Updated Recently · 4 min read",
      authorAvatarSrc: "/placeholders/square-1x1.svg",
      heroImageSrc: "/placeholders/wide-16x9.svg",
      heroImageAlt: "Six separate supplement bottles next to one Kova Cellular Longevity Complex pouch",
      heroImageCaption:
        "Audit comparison: six standalone daily supplements totaling $248/mo versus one clinically dosed scoop of Kova Cellular Longevity Complex.",
      reasons: [
        {
          number: "01",
          headline: "Consolidates 6 separate daily bottles into one $2.63/day clinical scoop",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Monthly cost breakdown comparing six standalone bottles to one daily scoop",
          imageCaption: "Direct cost-per-month consolidation across six foundational categories.",
          paragraphs: [
            "Open most health-conscious kitchen cabinets and you will find the same clutter: a multivitamin, magnesium glycinate, CoQ10, a probiotic, electrolytes, and an adaptogen powder. Bought individually at clinical dosages, those six bottles routinely exceed $240 per month.",
            "Kova Cellular Longevity Complex consolidates all six daily pillars into a single water-soluble morning drink at $79/month on subscription — eliminating overlapping fillers while saving $169 every single month.",
          ],
          calloutTitle: "Monthly Cost Consolidation Math",
          calloutSummary:
            "Replacing 6 standalone bottles ($248/mo) with 1 clinical daily formula ($79/mo) cuts routine spend by 68%.",
          bars: [
            {
              label: "6 Separate Clinical Bottles",
              valueLabel: "$248 / mo",
              pct: 100,
              highlight: false,
            },
            {
              label: "Kova Cellular Longevity Complex",
              valueLabel: "$79 / mo",
              pct: 32,
              highlight: true,
            },
          ],
        },
        {
          number: "02",
          headline: "Zero proprietary dustings — every micronutrient uses methylated or chelated forms",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageRatio: "4/3",
          imageAlt: "Laboratory assay comparing chelated mineral bioavailability",
          imageCaption: "Bioavailability audit comparing chelated forms against cheap retail oxides.",
          paragraphs: [
            "Many all-in-one greens powders hide behind a single 'proprietary superfood blend' line that masks trace sprinkle doses of active vitamins and relies on poorly absorbed magnesium oxide or folic acid.",
            "Every micronutrient in Kova is fully itemized with active clinical forms — including L-5-MTHF folate, methylcobalamin B12, Albion chelated minerals, and 100mg bioavailable CoQ10 for mitochondrial ATP output.",
          ],
          calloutTitle: "Clinical Form Absorption Index",
          calloutSummary:
            "Chelated minerals and methylated B-vitamins demonstrate markedly higher cellular uptake than oxide retail blends.",
          bars: [
            {
              label: "Kova Methylated & Chelated Matrix",
              valueLabel: "94% bioavailable",
              pct: 94,
              highlight: true,
            },
            {
              label: "Standard Oxide Greens Powder",
              valueLabel: "38% bioavailable",
              pct: 38,
              highlight: false,
            },
          ],
        },
        {
          number: "03",
          headline: "Solves morning pill fatigue — driving 93% daily consistency at week 12",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Morning hydration glass mixed with Kova Cellular Longevity Complex",
          imageCaption: "One 30-second morning hydration step replaces swallowing 9–12 capsules.",
          paragraphs: [
            "Even the best clinical protocol fails if half the bottles sit untouched by week three. Consumer adherence studies consistently show capsule fatigue is the primary reason adults abandon foundational stacks.",
            "By pairing cellular micronutrients with crisp acai-citrus electrolytes in 10oz of cold water, Kova attaches directly to your existing morning hydration habit — turning a 10-pill chore into a 30-second ritual.",
          ],
          calloutTitle: "12-Week Adherence & Biomarker Snapshot",
          calloutSummary:
            "Tracked across 180 daily subscribers transitioning from multi-bottle capsule stacks.",
          stats: [
            { value: "93%", label: "Daily consistency at week 12" },
            { value: "6 -> 1", label: "Bottles consolidated daily" },
            { value: "92", label: "Itemized clinical actives" },
          ],
        },
        {
          number: "04",
          headline: "Clinical prebiotic + postbiotic gut matrix without bloating gums",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageRatio: "4/3",
          imageAlt: "Microbiome support complex ingredients and clean water dissolution",
          imageCaption: "Heat-stable Bacillus coagulans paired with gentle acacia fiber.",
          paragraphs: [
            "Standard greens powders often trigger afternoon bloating because they overload cheap inulin, thickener gums, and raw fibrous grass clippings that ferment rapidly in sensitive stomachs.",
            "Kova pairs clinically studied prebiotic acacia fiber with heat-stable probiotics and targeted digestive enzymes — supporting microbiome diversity and nutrient uptake with zero heavy stomach feel.",
          ],
          calloutTitle: "Digestive Comfort & Dosage Ratio",
          calloutSummary:
            "Full clinical probiotic CFU delivery without gum thickeners or sugar alcohols.",
          bars: [
            {
              label: "Kova Gut Tolerance Score (n=180)",
              valueLabel: "96% zero bloat",
              pct: 96,
              highlight: true,
            },
            {
              label: "Conventional Greens Blends",
              valueLabel: "54% zero bloat",
              pct: 54,
              highlight: false,
            },
          ],
        },
        {
          number: "05",
          headline: "NSF-audited third-party testing + 90-day empty-pouch guarantee",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Third-party certificate of analysis batch verification report",
          imageCaption: "Every batch publishes full heavy-metal, potency, and banned-substance clearance.",
          paragraphs: [
            "In a largely self-regulated supplement aisle, independent verification separates serious longevity formulas from marketing hype. Every single lot of Kova undergoes ISO-17025 testing for heavy metals, pesticides, and label-claim accuracy.",
            "Better yet, every first-time order is backed by a full 90-day empty-pouch refund policy — giving you three complete cellular turnover cycles to verify how you feel and compare your own bloodwork.",
          ],
          calloutTitle: "Consumer Science Verification Checklist",
          calloutSummary: "Passed all four independent laboratory and transparency benchmarks:",
          checklist: [
            "Third-party ISO-17025 heavy-metal & microbial batch COA published",
            "Zero artificial sweeteners, zero stevia bitterness, zero gums",
            "Manufactured in FDA-registered, cGMP-certified US facilities",
            "90-day empty-pouch money-back guarantee on every starter order",
          ],
        },
      ],
      midCta: {
        headline: "Ready to replace 6 bottles with one clinically dosed daily scoop?",
        subheadline:
          "Reader offer includes 20% off your monthly stack plus a free stainless scoop & storage tin.",
        ctaLabel: "Check Reader Offer",
      },
    },
    sidebar: {
      badge: "CONSUMER SCIENCE PICK",
      imageSrc: "/placeholders/landscape-4x3.svg",
      imageAlt: "Kova Cellular Longevity Complex pouch and stainless tin",
      productName: "Kova Cellular Longevity Complex",
      ratingScore: 4.9,
      ratingCount: "(3,890)",
      ratingSrLabel: "Rated 4.9 out of 5 from 3,890 verified reviews",
      monthlyCents: 7900,
      sixBottleCents: 24800,
      perMonthSuffix: "/mo",
      savingsNote: "Save 68% vs. buying 6 separate bottles",
      perks: [
        "Replaces 6 daily supplement bottles",
        "92 bioavailable nutrients — zero blends",
        "Free stainless canister + scoop included",
        "90-day empty-pouch refund guarantee",
      ],
      ctaLabel: "Claim Reader Discount",
      guaranteeMicro: "90-day money-back guarantee",
    },
    offerBox: {
      headline: "Consolidate your morning stack with the Reader Longevity Offer",
      subheadline:
        "Choose your protocol supply below. Multi-month bundles unlock deeper savings plus our airtight stainless canister and travel sachets free.",
      productImageSrc: "/placeholders/portrait-4x5.svg",
      productImageAlt: "Kova Cellular Longevity Complex pouch, canister, and travel packs",
      replacesTitle: "Replaces these 6 standalone bottles every month:",
      replacedBottles: [
        { name: "Methylated Daily Multivitamin", monthlyCents: 4400 },
        { name: "CoQ10 + Cellular Mitochondria Support", monthlyCents: 4800 },
        { name: "Chelated Magnesium + Trace Minerals", monthlyCents: 3800 },
        { name: "Synbiotic Gut & Enzyme Complex", monthlyCents: 4600 },
        { name: "Clinical Electrolyte Hydration", monthlyCents: 3600 },
        { name: "Adaptogen Stress & Focus Blend", monthlyCents: 3600 },
      ],
      sixBottlesTotalLabel: "6 Separate Bottles Total",
      kovaTotalLabel: "Kova All-in-One Protocol",
      perMonthSuffix: "/mo",
      ratingScore: 4.9,
      ratingCount: "(3,890)",
      ratingSrLabel: "Rated 4.9 out of 5 from 3,890 verified buyers",
      tiers: [
        {
          id: "kova-1",
          title: "1-Month Foundational Protocol",
          subtitle: "30 daily servings · Free stainless scoop",
          quantity: 1,
          servings: 30,
          priceCents: 9900,
          compareAtCents: 24800,
          freeGiftLabel: "Includes Free Stainless Scoop + Airtight Canister",
        },
        {
          id: "kova-2",
          title: "2-Month Cellular Duo",
          subtitle: "60 daily servings · +10 Travel Sachets",
          quantity: 2,
          servings: 60,
          priceCents: 18400,
          compareAtCents: 49600,
          badge: "Most Popular",
          defaultSelected: true,
          freeGiftLabel: "Includes Canister + Scoop + 10 Free Travel Packs",
        },
        {
          id: "kova-3",
          title: "3-Month Longevity Reset",
          subtitle: "90 daily servings · Best cost per day",
          quantity: 3,
          servings: 90,
          priceCents: 25800,
          compareAtCents: 74400,
          badge: "Best Value",
          freeGiftLabel: "Includes Canister + Scoop + 20 Travel Packs + Free Express Shipping",
        },
      ],
      subscribeDiscountPct: 20,
      assurances: [
        "90-day empty-pouch guarantee",
        "ISO-17025 third-party tested",
        "Skip or cancel in 1 click",
      ],
      addedToastPrefix: "Protocol added to bag",
    },
    guarantee: {
      sealNumber: "90",
      sealUnit: "DAY GUARANTEE",
      headline: "Backed by a full 90-Day Cellular Longevity Guarantee",
      body: "Cellular turnover and micronutrient repletion take consistent weeks, not days. Try Kova every morning for up to 90 days. If your energy, digestion, or routine simplicity isn't measurably better, request a 100% refund — even on empty pouches.",
      steps: [
        {
          num: "01",
          title: "Mix 1 scoop every morning",
          detail: "Stir into 10oz of cold water in under 30 seconds.",
        },
        {
          num: "02",
          title: "Evaluate for 90 days",
          detail: "Track steady energy, recovery, and 6-bottle savings.",
        },
        {
          num: "03",
          title: "100% refund if unimpressed",
          detail: "Keep the stainless canister with zero return friction.",
        },
      ],
      ctaLabel: "Claim 90-Day Risk-Free Offer",
      supportLine: "Direct nutritionist support · Easy 1-click portal",
    },
    stickyBar: {
      productName: "Kova Cellular Longevity Complex",
      ctaLabel: "Claim Offer",
      note: "90-day empty-pouch guarantee · Replaces 6 bottles",
    },
    footerDisclaimer:
      "*Editorial review format for EcommerceUI synthetic demo preview. Statements have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.",
    footerCopyright: "Longevity Brief · Synthetic EcommerceUI Demo Publication",
  },
  "pt-BR": {
    currency: "BRL",
    disclosureBar: "REVISAO DE CIENCIA DO CONSUMIDOR · AUDITORIA INDEPENDENTE",
    masthead: {
      publicationName: "LONGEVITY BRIEF",
      sectionTag: "Revisao Cientifica",
      readMeta: "Atualizado Recentemente · 4 min de leitura",
    },
    article: {
      headlineStart: "5 Razoes Clinicas Para Substituir 6 Frascos de Suplementos Por ",
      headlineHighlight: "Uma Dose Celular Diaria",
      headlineEnd: "",
      deck: "Uma auditoria bioquimica sobre fadiga de capsulas, doses subdosadas e como consolidar 92 nutrientes biodisponiveis em uma bebida matinal reduz o gasto mensal em 68%.",
      authorName: "Dra. Elena Vance, PhD",
      authorCredentials: "Editora de Bioquimica Nutricional · Revisao Cientifica",
      updatedAndReadTime: "Atualizado Recentemente · 4 min de leitura",
      authorAvatarSrc: "/placeholders/square-1x1.svg",
      heroImageSrc: "/placeholders/wide-16x9.svg",
      heroImageAlt: "Seis frascos separados ao lado de uma embalagem Kova Cellular Longevity Complex",
      heroImageCaption:
        "Auditoria comparativa: seis suplementos individuais por mes versus uma dose clinica de Kova Cellular Longevity Complex.",
      reasons: [
        {
          number: "01",
          headline: "Consolida 6 frascos diarios em uma unica dose clinica matinal",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Comparativo mensal entre seis frascos separados e uma dose diaria",
          imageCaption: "Economia mensal consolidada em seis pilares nutricionais.",
          paragraphs: [
            "Ao abrir o armario de quem leva saude a serio, o cenario se repete: polivitaminico, magnesio quelado, CoQ10, probiotico, eletrolitos e adaptogenos. Comprados separadamente em doses clinicas, esses seis potes ultrapassam facilmente R$ 1.240 por mes.",
            "Kova Cellular Longevity Complex une todos os seis pilares em uma unica bebida matinal por R$ 395/mes na assinatura — cortando excipientes duplicados e economizando 68% todo mes.",
          ],
          calloutTitle: "Matematica da Consolidacao Mensal",
          calloutSummary:
            "Trocar 6 frascos individuais por 1 formula completa reduz o gasto mensal em 68%.",
          bars: [
            {
              label: "6 Frascos Clinicos Separados",
              valueLabel: "R$ 1.240 / mes",
              pct: 100,
              highlight: false,
            },
            {
              label: "Kova Cellular Longevity Complex",
              valueLabel: "R$ 395 / mes",
              pct: 32,
              highlight: true,
            },
          ],
        },
        {
          number: "02",
          headline: "Zero blends secretos — micronutrientes metilados e quelados",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageRatio: "4/3",
          imageAlt: "Ensaio laboratorial comparando biodisponibilidade de minerais quelados",
          imageCaption: "Auditoria de biodisponibilidade frente a oxidos comuns de prateleira.",
          paragraphs: [
            "Muitos pos verdes escondem microdoses sob um rotulo generico de mistura proprietaria e usam oxido de magnesio ou acido folico de baixa absorcao.",
            "Cada micronutriente em Kova traz a dose exata em forma ativa — incluindo metilfolato L-5-MTHF, metilcobalamina B12, minerais quelados e 100mg de CoQ10 biodisponivel.",
          ],
          calloutTitle: "Indice de Absorcao de Formas Clinicas",
          calloutSummary:
            "Minerais quelados e vitaminas metiladas entregam aproveitamento celular muito superior.",
          bars: [
            {
              label: "Matriz Metilada e Quelada Kova",
              valueLabel: "94% biodisponivel",
              pct: 94,
              highlight: true,
            },
            {
              label: "Po Verde Padrao com Oxidos",
              valueLabel: "38% biodisponivel",
              pct: 38,
              highlight: false,
            },
          ],
        },
        {
          number: "03",
          headline: "Elimina a fadiga de capsulas — 93% de constancia na semana 12",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Copo matinal com Kova Cellular Longevity Complex dissolvido",
          imageCaption: "Um passo de 30 segundos substitui engolir 9 a 12 capsulas.",
          paragraphs: [
            "Mesmo a melhor formula falha se metade dos potes fica esquecida na terceira semana. A fadiga de capsulas e o principal motivo de abandono de rotinas nutricionais.",
            "Ao combinar micronutrientes celulares com eletrolitos leves em 300ml de agua gelada, Kova se integra naturalmente a sua hidratacao matinal em 30 segundos.",
          ],
          calloutTitle: "Resumo de Adesao em 12 Semanas",
          calloutSummary:
            "Acompanhamento de 180 assinantes migrando de pilhas de capsulas para 1 dose.",
          stats: [
            { value: "93%", label: "Constancia diaria na semana 12" },
            { value: "6 -> 1", label: "Frascos consolidados por dia" },
            { value: "92", label: "Ativos clinicos declarados" },
          ],
        },
        {
          number: "04",
          headline: "Matriz intestinal prebiotica e probiotica sem gomas que estufam",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageRatio: "4/3",
          imageAlt: "Complexo de suporte intestinal com dissolucao limpa",
          imageCaption: "Probioticos estaveis combinados com fibra de acacia suave.",
          paragraphs: [
            "Muitos suplementos verdes causam estufamento a tarde por excesso de inulina barata, gomas espessantes e fibras brutas de fermentacao rapida.",
            "Kova combina fibra prebiotica de acacia com probioticos estaveis e enzimas digestivas para apoiar a absorcao de nutrientes com leveza gastrica.",
          ],
          calloutTitle: "Conforto Digestivo Comprovado",
          calloutSummary:
            "Entrega clinica de probioticos sem espessantes artificiais nem polialcoois.",
          bars: [
            {
              label: "Tolerancia Gastrica Kova (n=180)",
              valueLabel: "96% zero desconforto",
              pct: 96,
              highlight: true,
            },
            {
              label: "Misturas Verdes Convencionais",
              valueLabel: "54% zero desconforto",
              pct: 54,
              highlight: false,
            },
          ],
        },
        {
          number: "05",
          headline: "Auditoria laboratorial ISO-17025 + garantia de 90 dias",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Certificado de analise independente por lote",
          imageCaption: "Todo lote passa por testes de metais pesados, pureza e potencia.",
          paragraphs: [
            "Em um mercado com pouca fiscalizacao previa, laudos independentes separam formulas clinicas serias de promessas vazias. Cada lote de Kova e testado em laboratorio ISO-17025.",
            "Alem disso, seu primeiro pedido conta com garantia integral de 90 dias mesmo com a embalagem vazia — tempo real para avaliar sua energia e seus exames.",
          ],
          calloutTitle: "Checklist de Verificacao Cientifica",
          calloutSummary: "Aprovado nos quatro criterios independentes de transparencia:",
          checklist: [
            "Laudo ISO-17025 por lote para metais pesados e pureza",
            "Zero adocantes artificiais, zero retrogosto de stevia, zero gomas",
            "Fabricado sob padroes rigorosos de boas praticas cGMP",
            "Garantia de 90 dias com reembolso integral no pedido inicial",
          ],
        },
      ],
      midCta: {
        headline: "Pronto para trocar 6 frascos por uma dose clinica diaria?",
        subheadline:
          "Oferta do leitor inclui 20% OFF na assinatura + pote hermetico e dosador inox gratis.",
        ctaLabel: "Ver Oferta do Leitor",
      },
    },
    sidebar: {
      badge: "ESCOLHA DA REVISAO",
      imageSrc: "/placeholders/landscape-4x3.svg",
      imageAlt: "Kova Cellular Longevity Complex com pote inox",
      productName: "Kova Cellular Longevity Complex",
      ratingScore: 4.9,
      ratingCount: "(3.890)",
      ratingSrLabel: "Nota 4,9 de 5 em 3.890 avaliacoes verificadas",
      monthlyCents: 39500,
      sixBottleCents: 124000,
      perMonthSuffix: "/mes",
      savingsNote: "Economize 68% frente a 6 frascos separados",
      perks: [
        "Substitui 6 frascos de suplementos",
        "92 nutrientes biodisponiveis claros",
        "Pote inox + dosador gratis inclusos",
        "Garantia de 90 dias embalagem vazia",
      ],
      ctaLabel: "Garantir Desconto",
      guaranteeMicro: "Garantia de 90 dias",
    },
    offerBox: {
      headline: "Consolide sua rotina matinal com a Oferta do Leitor",
      subheadline:
        "Escolha seu suprimento abaixo. Kits de 2 ou 3 meses liberam descontos maiores, pote hermetico inox e saches de viagem gratis.",
      productImageSrc: "/placeholders/portrait-4x5.svg",
      productImageAlt: "Kova Cellular Longevity Complex completo com acessorios",
      replacesTitle: "Substitui estes 6 frascos separados todo mes:",
      replacedBottles: [
        { name: "Polivitaminico Metilado Diario", monthlyCents: 22000 },
        { name: "CoQ10 + Suporte Mitocondrial", monthlyCents: 24000 },
        { name: "Magnesio Quelado + Minerais", monthlyCents: 19000 },
        { name: "Complexo Probiotico e Enzimas", monthlyCents: 23000 },
        { name: "Eletrolitos Clinicos Diarios", monthlyCents: 18000 },
        { name: "Blend Adaptogeno de Foco", monthlyCents: 18000 },
      ],
      sixBottlesTotalLabel: "Total de 6 Frascos Separados",
      kovaTotalLabel: "Protocolo Completo Kova",
      perMonthSuffix: "/mes",
      ratingScore: 4.9,
      ratingCount: "(3.890)",
      ratingSrLabel: "Nota 4,9 de 5 em 3.890 compradores verificados",
      tiers: [
        {
          id: "kova-1",
          title: "Protocolo 1 Mes",
          subtitle: "30 doses diarias · Dosador inox gratis",
          quantity: 1,
          servings: 30,
          priceCents: 49400,
          compareAtCents: 124000,
          freeGiftLabel: "Inclui Pote Hermetico + Dosador Inox Gratis",
        },
        {
          id: "kova-2",
          title: "Ciclo Duplo 2 Meses",
          subtitle: "60 doses · +10 Saches de Viagem",
          quantity: 2,
          servings: 60,
          priceCents: 91900,
          compareAtCents: 248000,
          badge: "Mais Popular",
          defaultSelected: true,
          freeGiftLabel: "Inclui Pote Inox + Dosador + 10 Saches Gratis",
        },
        {
          id: "kova-3",
          title: "Reset Longevidade 3 Meses",
          subtitle: "90 doses · Menor custo por dia",
          quantity: 3,
          servings: 90,
          priceCents: 128900,
          compareAtCents: 372000,
          badge: "Melhor Valor",
          freeGiftLabel: "Inclui Pote Inox + 20 Saches + Frete Expresso Gratis",
        },
      ],
      subscribeDiscountPct: 20,
      assurances: [
        "Garantia de 90 dias",
        "Laudo ISO-17025 por lote",
        "Pule ou cancele em 1 clique",
      ],
      addedToastPrefix: "Protocolo adicionado",
    },
    guarantee: {
      sealNumber: "90",
      sealUnit: "DIAS DE GARANTIA",
      headline: "Protegido pela Garantia de Longevidade de 90 Dias",
      body: "A renovacao celular exige constancia semanal. Experimente Kova todas as manhas por ate 90 dias. Se sua energia, digestao e praticidade nao evoluirem, devolvemos 100% mesmo com os pacotes vazios.",
      steps: [
        {
          num: "01",
          title: "Misture 1 dose pela manha",
          detail: "Em 300ml de agua gelada em menos de 30 segundos.",
        },
        {
          num: "02",
          title: "Avalie por 90 dias",
          detail: "Acompanhe energia constante e economia de 6 frascos.",
        },
        {
          num: "03",
          title: "Reembolso 100% simples",
          detail: "Fique com o pote inox sem burocracia.",
        },
      ],
      ctaLabel: "Garantir Oferta de 90 Dias",
      supportLine: "Suporte nutricional direto · Portal em 1 clique",
    },
    stickyBar: {
      productName: "Kova Longevity Complex",
      ctaLabel: "Ver Oferta",
      note: "Garantia de 90 dias · Substitui 6 frascos",
    },
    footerDisclaimer:
      "*Formato editorial demonstrativo sintetico para preview EcommerceUI. Nao se destina a diagnosticar, tratar, curar ou prevenir doencas.",
    footerCopyright: "Longevity Brief · Publicacao Demo Sintetica EcommerceUI",
  },
  es: {
    currency: "EUR",
    disclosureBar: "REVISION DE CIENCIA DEL CONSUMIDOR · AUDITORIA INDEPENDIENTE",
    masthead: {
      publicationName: "LONGEVITY BRIEF",
      sectionTag: "Revision Cientifica",
      readMeta: "Actualizado Recientemente · 4 min de lectura",
    },
    article: {
      headlineStart: "5 Razones Clinicas Por Las Que Sustituyen 6 Frascos de Suplementos Por ",
      headlineHighlight: "Una Sola Toma Celular Diaria",
      headlineEnd: "",
      deck: "Una auditoria bioquimica sobre la fatiga de capsulas, dosis insuficientes y como consolidar 92 nutrientes biodisponibles en una bebida matinal recorta el gasto mensual un 68%.",
      authorName: "Dra. Elena Vance, PhD",
      authorCredentials: "Editora de Bioquimica Nutricional · Revision Cientifica",
      updatedAndReadTime: "Actualizado Recientemente · 4 min de lectura",
      authorAvatarSrc: "/placeholders/square-1x1.svg",
      heroImageSrc: "/placeholders/wide-16x9.svg",
      heroImageAlt: "Seis frascos separados junto a una bolsa de Kova Cellular Longevity Complex",
      heroImageCaption:
        "Auditoria comparativa: seis suplementos independientes al mes frente a una toma clinica de Kova Cellular Longevity Complex.",
      reasons: [
        {
          number: "01",
          headline: "Consolida 6 frascos diarios en una sola toma clinica matinal",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Desglose de coste mensual entre seis frascos y una formula diaria",
          imageCaption: "Consolidacion directa de coste mensual en seis categorias clave.",
          paragraphs: [
            "En la mayoria de cocinas enfocadas en salud se repite el mismo escenario: multivitaminico, magnesio quelado, CoQ10, probiotico, electrolitos y adaptogenos. Comprados por separado a dosis clinicas superan los 230 EUR al mes.",
            "Kova Cellular Longevity Complex reune los seis pilares en una sola bebida soluble por 74 EUR/mes con suscripcion — eliminando rellenos duplicados y ahorrando un 68% cada mes.",
          ],
          calloutTitle: "Calculo de Consolidacion Mensual",
          calloutSummary:
            "Reemplazar 6 frascos independientes por 1 formula completa reduce el gasto mensual un 68%.",
          bars: [
            {
              label: "6 Frascos Clinicos Separados",
              valueLabel: "232 EUR / mes",
              pct: 100,
              highlight: false,
            },
            {
              label: "Kova Cellular Longevity Complex",
              valueLabel: "74 EUR / mes",
              pct: 32,
              highlight: true,
            },
          ],
        },
        {
          number: "02",
          headline: "Cero mezclas opacas — formas metiladas y minerales quelados",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageRatio: "4/3",
          imageAlt: "Ensayo de biodisponibilidad de minerales quelados frente a oxidos",
          imageCaption: "Auditoria de absorcion celular frente a blends estandar.",
          paragraphs: [
            "Muchos polvos verdes ocultan microdosis bajo una sola linea de mezcla propietaria y utilizan oxido de magnesio o acido folico de baja absorcion.",
            "Cada micronutriente en Kova declara su dosis exacta en forma activa: folato L-5-MTHF, metilcobalamina B12, minerales quelados y 100mg de CoQ10 biodisponible.",
          ],
          calloutTitle: "Indice de Absorcion Clinica",
          calloutSummary:
            "Las formas queladas y metiladas ofrecen una asimilacion celular muy superior a los oxidos.",
          bars: [
            {
              label: "Matriz Metilada y Quelada Kova",
              valueLabel: "94% biodisponible",
              pct: 94,
              highlight: true,
            },
            {
              label: "Polvo Verde Estandar con Oxidos",
              valueLabel: "38% biodisponible",
              pct: 38,
              highlight: false,
            },
          ],
        },
        {
          number: "03",
          headline: "Elimina la fatiga de capsulas — 93% de constancia en semana 12",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Vaso matinal con Kova Cellular Longevity Complex mezclado",
          imageCaption: "Un paso de 30 segundos sustituye tragar 9 a 12 capsulas diarias.",
          paragraphs: [
            "Incluso el mejor protocolo falla si la mitad de los frascos quedan sin abrir en la tercera semana. La fatiga de pastillas es la causa numero uno de abandono.",
            "Al unir micronutrientes celulares con electrolitos suaves en agua fria, Kova se integra en tu hidratacion matinal en 30 segundos.",
          ],
          calloutTitle: "Resumen de Adherencia en 12 Semanas",
          calloutSummary:
            "Seguimiento a 180 suscriptores que migraron desde rutinas de multiples frascos.",
          stats: [
            { value: "93%", label: "Constancia diaria semana 12" },
            { value: "6 -> 1", label: "Frascos consolidados al dia" },
            { value: "92", label: "Activos clinicos detallados" },
          ],
        },
        {
          number: "04",
          headline: "Matriz intestinal prebiotica y probiotica sin gomas ni hinchazon",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageRatio: "4/3",
          imageAlt: "Complejo digestivo limpio y disolucion instantanea",
          imageCaption: "Probioticos estables combinados con fibra suave de acacia.",
          paragraphs: [
            "Los polvos verdes comunes suelen causar pesadez vespertina por exceso de inulina barata, gomas espesantes y fibras de fermentacion rapida.",
            "Kova combina fibra prebiotica de acacia con probioticos estables y enzimas digestivas para respaldar el microbioma sin sensacion de pesadez.",
          ],
          calloutTitle: "Tolerancia Digestiva Verificada",
          calloutSummary:
            "Aporte clinico de probioticos sin espesantes ni polialcoholes.",
          bars: [
            {
              label: "Tolerancia Gastrica Kova (n=180)",
              valueLabel: "96% cero hinchazon",
              pct: 96,
              highlight: true,
            },
            {
              label: "Mezclas Verdes Convencionales",
              valueLabel: "54% cero hinchazon",
              pct: 54,
              highlight: false,
            },
          ],
        },
        {
          number: "05",
          headline: "Certificacion externa ISO-17025 + garantia de 90 dias bolsa vacia",
          imageSrc: "/placeholders/wide-16x9.svg",
          imageRatio: "16/9",
          imageAlt: "Certificado de analisis de laboratorio por lote",
          imageCaption: "Cada lote publica control de metales pesados, pureza y potencia.",
          paragraphs: [
            "La verificacion independiente distingue las formulas de longevidad rigurosas del marketing vacio. Cada lote de Kova pasa auditorias ISO-17025 de pureza y precision de etiqueta.",
            "Ademas, tu primer pedido incluye una garantia total de 90 dias incluso con la bolsa vacia — tres ciclos completos para evaluar energia y analiticas.",
          ],
          calloutTitle: "Checklist de Verificacion Cientifica",
          calloutSummary: "Supera los cuatro estandares independientes de laboratorio:",
          checklist: [
            "Certificado ISO-17025 por lote en metales pesados y pureza",
            "Sin edulcorantes artificiales, sin regusto a stevia y sin gomas",
            "Fabricado en instalaciones certificadas cGMP",
            "Garantia de reembolso de 90 dias en cada pedido inicial",
          ],
        },
      ],
      midCta: {
        headline: "Listo para reemplazar 6 frascos por una toma clinica diaria?",
        subheadline:
          "La oferta del lector incluye 20% DTO mensual + bote hermetico y medidor de acero gratis.",
        ctaLabel: "Ver Oferta del Lector",
      },
    },
    sidebar: {
      badge: "ELECCION CIENTIFICA",
      imageSrc: "/placeholders/landscape-4x3.svg",
      imageAlt: "Kova Cellular Longevity Complex con bote de acero",
      productName: "Kova Cellular Longevity Complex",
      ratingScore: 4.9,
      ratingCount: "(3.890)",
      ratingSrLabel: "Valorado con 4,9 sobre 5 en 3.890 resenas verificadas",
      monthlyCents: 7400,
      sixBottleCents: 23200,
      perMonthSuffix: "/mes",
      savingsNote: "Ahorra 68% frente a 6 frascos separados",
      perks: [
        "Reemplaza 6 frascos de suplementos",
        "92 nutrientes biodisponibles claros",
        "Bote de acero + medidor incluidos",
        "Garantia de 90 dias bolsa vacia",
      ],
      ctaLabel: "Activar Descuento",
      guaranteeMicro: "Garantia de 90 dias",
    },
    offerBox: {
      headline: "Consolida tu rutina matinal con la Oferta del Lector",
      subheadline:
        "Elige tu suministro abajo. Los packs de 2 y 3 meses desbloquean mayor ahorro junto con bote hermetico y sobres de viaje gratis.",
      productImageSrc: "/placeholders/portrait-4x5.svg",
      productImageAlt: "Kova Cellular Longevity Complex completo con bote y sobres",
      replacesTitle: "Reemplaza estos 6 frascos independientes cada mes:",
      replacedBottles: [
        { name: "Multivitaminico Metilado Diario", monthlyCents: 4100 },
        { name: "CoQ10 + Soporte Mitocondrial", monthlyCents: 4500 },
        { name: "Magnesio Quelado + Minerales", monthlyCents: 3500 },
        { name: "Complejo Simbiotico y Enzimas", monthlyCents: 4300 },
        { name: "Hidratacion Electrolitica Clinica", monthlyCents: 3400 },
        { name: "Blend Adaptogeno de Enfoque", monthlyCents: 3400 },
      ],
      sixBottlesTotalLabel: "Total de 6 Frascos Separados",
      kovaTotalLabel: "Protocolo Completo Kova",
      perMonthSuffix: "/mes",
      ratingScore: 4.9,
      ratingCount: "(3.890)",
      ratingSrLabel: "Valoracion 4,9 sobre 5 en 3.890 compradores verificados",
      tiers: [
        {
          id: "kova-1",
          title: "Protocolo 1 Mes",
          subtitle: "30 tomas diarias · Medidor acero gratis",
          quantity: 1,
          servings: 30,
          priceCents: 9250,
          compareAtCents: 23200,
          freeGiftLabel: "Incluye Bote Hermetico + Medidor Acero Gratis",
        },
        {
          id: "kova-2",
          title: "Ciclo Duo 2 Meses",
          subtitle: "60 tomas · +10 Sobres de Viaje",
          quantity: 2,
          servings: 60,
          priceCents: 17200,
          compareAtCents: 46400,
          badge: "Mas Popular",
          defaultSelected: true,
          freeGiftLabel: "Incluye Bote Acero + Medidor + 10 Sobres Gratis",
        },
        {
          id: "kova-3",
          title: "Reset Longevidad 3 Meses",
          subtitle: "90 tomas · Menor coste por dia",
          quantity: 3,
          servings: 90,
          priceCents: 24200,
          compareAtCents: 69600,
          badge: "Mejor Valor",
          freeGiftLabel: "Incluye Bote + 20 Sobres + Envio Expres Gratis",
        },
      ],
      subscribeDiscountPct: 20,
      assurances: [
        "Garantia de 90 dias",
        "Analisis ISO-17025 por lote",
        "Salta o cancela en 1 clic",
      ],
      addedToastPrefix: "Protocolo anadido",
    },
    guarantee: {
      sealNumber: "90",
      sealUnit: "DIAS DE GARANTIA",
      headline: "Respaldado por una Garantia de Longevidad de 90 Dias",
      body: "La renovacion celular requiere constancia semanal. Prueba Kova cada manana durante 90 dias. Si no notas mejora en energia, digestion y simplicidad, solicita el reembolso del 100% incluso con las bolsas vacias.",
      steps: [
        {
          num: "01",
          title: "Mezcla 1 toma cada manana",
          detail: "En 300ml de agua fria en menos de 30 segundos.",
        },
        {
          num: "02",
          title: "Evalua durante 90 dias",
          detail: "Comprueba energia estable y ahorro de 6 frascos.",
        },
        {
          num: "03",
          title: "Reembolso 100% sin trabas",
          detail: "Conserva el bote hermetico sin coste adicional.",
        },
      ],
      ctaLabel: "Activar Oferta 90 Dias Sin Riesgo",
      supportLine: "Soporte nutricional directo · Gestion en 1 clic",
    },
    stickyBar: {
      productName: "Kova Longevity Complex",
      ctaLabel: "Ver Oferta",
      note: "Garantia de 90 dias · Reemplaza 6 frascos",
    },
    footerDisclaimer:
      "*Formato editorial sintetico para preview de EcommerceUI. No esta destinado a diagnosticar, tratar, curar ni prevenir enfermedades.",
    footerCopyright: "Longevity Brief · Publicacion Demo Sintetica EcommerceUI",
  },
};

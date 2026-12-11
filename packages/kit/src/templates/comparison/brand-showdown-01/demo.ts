import type { TierOption } from "../../../selectors/tier-selector";

export type BrandShowdownLocale = "en" | "pt-BR" | "es";

export type ScoreCategory = "overall" | "formula" | "value" | "taste";

export interface RankedBrandCard {
  rank: 1 | 2 | 3;
  name: string;
  tagline: string;
  badge: string;
  isWinner: boolean;
  pricePerServing: string;
  scores: Record<ScoreCategory, number>;
  pros: string[];
  cons: string[];
  verdictSummary: string;
  ctaLabel?: string;
}

export type ComparisonCellStatus = "yes" | "no" | "partial";

export interface ComparisonMatrixRow {
  criterion: string;
  detail: string;
  us: { status: ComparisonCellStatus; value: string };
  competitorA: { status: ComparisonCellStatus; value: string };
  competitorB: { status: ComparisonCellStatus; value: string };
}

export interface CostBreakdownItem {
  ingredient: string;
  clinicalDose: string;
  purpose: string;
  competitorNote: string;
}

export interface WinnerPillar {
  pillarNumber: string;
  title: string;
  metricBadge: string;
  body: string;
}

export interface GallerySlide {
  id: string;
  src: string;
  alt: string;
  label: string;
}

export interface BrandShowdownData {
  currency: string;
  labName: string;
  updatedTag: string;
  ratingText: string;
  headline: string;
  headlineHighlight: string;
  subheadline: string;
  heroImage: {
    src: string;
    alt: string;
    caption: string;
  };
  quickVerdict: {
    label: string;
    winnerName: string;
    scoreValue: string;
    scoreLabel: string;
    priceNote: string;
    summary: string;
    ctaLabel: string;
    guaranteeMicro: string;
  };
  podiumHeading: string;
  podiumSubheading: string;
  categoryTabs: Array<{ id: ScoreCategory; label: string }>;
  podium: RankedBrandCard[];
  comparisonSection: {
    heading: string;
    subheading: string;
    flatlayImage: {
      src: string;
      alt: string;
      caption: string;
    };
    featureColumnLabel: string;
    winnerBadge: string;
    columns: {
      usName: string;
      usSub: string;
      competitorAName: string;
      competitorASub: string;
      competitorBName: string;
      competitorBSub: string;
    };
    rows: ComparisonMatrixRow[];
    costSummaryLabel: string;
    costSummary: {
      us: string;
      competitorA: string;
      competitorB: string;
    };
    ctaLabel: string;
    guaranteeNote: string;
  };
  ingredientSection: {
    heading: string;
    subheading: string;
    ritualImage: {
      src: string;
      alt: string;
      caption: string;
    };
    tableHeaders: {
      active: string;
      dose: string;
      rivals: string;
    };
    rows: CostBreakdownItem[];
    annualSavingsHeadline: string;
    annualSavingsBody: string;
  };
  whyWinsHeadline: string;
  whyWinsSubheadline: string;
  pillars: WinnerPillar[];
  offerSection: {
    heading: string;
    subheading: string;
    ratingLine: string;
    gallery: GallerySlide[];
    trustPoints: string[];
    tiers: TierOption[];
    assurances: string[];
    addedMessage: string;
  };
  footerDisclaimer: string;
}

export const BRAND_SHOWDOWN_DEMO: Record<
  BrandShowdownLocale,
  BrandShowdownData
> = {
  en: {
    currency: "USD",
    labName: "INDEPENDENT FORMULA REVIEW LAB",
    updatedTag: "Lab Audit · 5 Night Formulas Scored",
    ratingText: "4.9 / 5 · 14,280+ Verified Customers",
    headline: "We Audited 5 Nighttime Calm Formulas on Dose, Purity, and Cost.",
    headlineHighlight: "One Passed Every Test.",
    subheadline:
      "We stripped away front-label hype and scored each formula on chelated magnesium bioavailability, 0mg melatonin clarity, published batch COAs, mixability, and true cost per clinical serving.",
    heroImage: {
      src: "/placeholders/landscape-3x2.svg",
      alt: "NoraCalm Night Elixir amber glass apothecary trio with stainless steel frother and linen pouch",
      caption:
        "Lab test #1 finisher: NoraCalm Night Elixir 3-month supply with electric frother and linen travel pouch.",
    },
    quickVerdict: {
      label: "Lab Verdict · #1 Overall",
      winnerName: "NoraCalm Night Elixir",
      scoreValue: "9.7",
      scoreLabel: "out of 10",
      priceNote: "From $1.10 / night",
      summary:
        "Full 300mg chelated Magnesium Bisglycinate, 200mg L-Theanine, 1,500mg L-Glycine, and 0mg synthetic melatonin — at 33% less per night than retail powders.",
      ctaLabel: "Claim #1 Winner (Up To 48% Off)",
      guaranteeMicro: "60-night empty-jar guarantee · Free US shipping",
    },
    podiumHeading: "Top 3 Nighttime Formulas Scored Side by Side",
    podiumSubheading:
      "Filter the lab scorecard by dimension to see where retail powders and melatonin gummies lose ground.",
    categoryTabs: [
      { id: "overall", label: "Overall Score" },
      { id: "formula", label: "Clinical Formula" },
      { id: "value", label: "Cost / Serving" },
      { id: "taste", label: "Mix & Taste" },
    ],
    podium: [
      {
        rank: 1,
        name: "NoraCalm Night Elixir",
        tagline: "300mg Mg Bisglycinate + 200mg L-Theanine + 1,500mg L-Glycine",
        badge: "#1 Lab Winner",
        isWinner: true,
        pricePerServing: "$1.10 / night",
        scores: { overall: 9.7, formula: 9.9, value: 9.6, taste: 9.5 },
        pros: [
          "Full 300mg triple-chelated Magnesium Bisglycinate, open label",
          "0mg melatonin, 0g sugar, public third-party COA per batch",
          "60-night empty-jar refund + free frother on 3 & 6-month kits",
        ],
        cons: ["Sold direct online only (not stocked in retail stores)"],
        verdictSummary:
          "Highest bioavailable dose per dollar with zero morning haze and the only empty-jar 60-night guarantee in the test.",
        ctaLabel: "See Winner Pricing",
      },
      {
        rank: 2,
        name: "Brand B: Retail Calm Powder",
        tagline: "Magnesium Citrate + Proprietary Botanical Blend",
        badge: "Runner-Up",
        isWinner: false,
        pricePerServing: "$1.65 / night",
        scores: { overall: 7.8, formula: 7.6, value: 7.2, taste: 8.4 },
        pros: [
          "Smooth berry flavor that mixes cleanly in cold water",
          "Easy to pick up at local retail stores",
        ],
        cons: [
          "Proprietary blend conceals exact active milligrams",
          "Magnesium citrate can upset sensitive stomachs",
          "30-day returns cover unopened tubs only",
        ],
        verdictSummary:
          "Easy to buy locally and tastes fine, but costs $0.55 more every night ($200/yr extra) while hiding doses behind a proprietary blend.",
      },
      {
        rank: 3,
        name: "Brand C: Sleep Gummies",
        tagline: "5mg Synthetic Melatonin + Sugar Base",
        badge: "#3 Retail Standard",
        isWinner: false,
        pricePerServing: "$1.40 / night",
        scores: { overall: 6.4, formula: 5.8, value: 6.9, taste: 7.5 },
        pros: [
          "Chewable format requires no water or mixing",
          "Lowest single-bottle sticker price at retail",
        ],
        cons: [
          "5mg synthetic melatonin triggers heavy morning fog",
          "5g added sugar right before brushing teeth",
          "Zero magnesium, L-theanine, or L-glycine",
        ],
        verdictSummary:
          "Lowest upfront ticket on the shelf, highest morning trade-off: synthetic hormone grogginess plus nightly added sugar.",
      },
    ],
    comparisonSection: {
      heading: "Side-by-Side Formula & Policy Comparison",
      subheading:
        "Every line item verified against current Supplement Facts panels and published return terms.",
      flatlayImage: {
        src: "/placeholders/wide-16x9.svg",
        alt: "Overhead clinical flat-lay of unbranded amber apothecary jar, chelated mineral powder, dried tart cherries, chamomile blossoms, stainless scoop, and laboratory beaker on travertine",
        caption:
          "Open-label active stack: chelated magnesium bisglycinate, tart cherry, chamomile-derived apigenin, and pure amino acids with zero fillers.",
      },
      featureColumnLabel: "Audit Criterion",
      winnerBadge: "#1 Winner",
      columns: {
        usName: "NoraCalm Elixir",
        usSub: "Direct Clinical Formula",
        competitorAName: "Retail Powder",
        competitorASub: "Citrate Blend",
        competitorBName: "Sleep Gummies",
        competitorBSub: "5mg Melatonin",
      },
      rows: [
        {
          criterion: "Bioavailable Magnesium Form",
          detail: "Gentle on digestion with high cellular uptake",
          us: { status: "yes", value: "300mg Bisglycinate" },
          competitorA: { status: "partial", value: "Citrate (GI risk)" },
          competitorB: { status: "no", value: "0mg included" },
        },
        {
          criterion: "100% Open-Label Dosing",
          detail: "Exact milligrams printed for every active compound",
          us: { status: "yes", value: "Full disclosure" },
          competitorA: { status: "no", value: "Proprietary blend" },
          competitorB: { status: "partial", value: "Melatonin only" },
        },
        {
          criterion: "Zero Synthetic Melatonin",
          detail: "Avoids next-day grogginess and circadian rebound",
          us: { status: "yes", value: "0mg melatonin" },
          competitorA: { status: "yes", value: "0mg melatonin" },
          competitorB: { status: "no", value: "5mg hormone spike" },
        },
        {
          criterion: "L-Theanine + L-Glycine Depth Stack",
          detail: "Supports calm alpha waves and overnight thermal drop",
          us: { status: "yes", value: "200mg + 1,500mg" },
          competitorA: { status: "partial", value: "Undisclosed trace" },
          competitorB: { status: "no", value: "Not included" },
        },
        {
          criterion: "Zero Added Sugar",
          detail: "Clean tart-cherry taste without glycemic spikes",
          us: { status: "yes", value: "0g sugar" },
          competitorA: { status: "yes", value: "0g sugar" },
          competitorB: { status: "no", value: "5g per serving" },
        },
        {
          criterion: "Published Third-Party Batch COA",
          detail: "Independent purity & heavy-metal lab verification",
          us: { status: "yes", value: "Public per batch" },
          competitorA: { status: "no", value: "Not published" },
          competitorB: { status: "no", value: "Not published" },
        },
        {
          criterion: "Opened / Empty-Jar Guarantee",
          detail: "Risk-free real-world trial before committing",
          us: { status: "yes", value: "60 nights empty-jar" },
          competitorA: { status: "no", value: "30d unopened only" },
          competitorB: { status: "no", value: "Store receipt only" },
        },
      ],
      costSummaryLabel: "Verified Cost Per Night",
      costSummary: {
        us: "$1.10 / night",
        competitorA: "$1.65 / night",
        competitorB: "$1.40 / night",
      },
      ctaLabel: "Choose Your NoraCalm Supply",
      guaranteeNote: "60-night empty-jar money-back guarantee · Ships in 24h",
    },
    ingredientSection: {
      heading: "Active Milligrams & Cost-Per-Serving Breakdown",
      subheading:
        "Most nighttime powders look cheaper on the shelf until you divide total price by disclosed clinical doses.",
      ritualImage: {
        src: "/placeholders/landscape-4x3.svg",
        alt: "Warm glass mug of ruby-amber tart cherry evening mineral elixir beside an unbranded amber apothecary jar in soft evening light",
        caption:
          "One scoop dissolved in warm or chilled water 30 minutes before bed replaces four separate supplement bottles.",
      },
      tableHeaders: {
        active: "Clinical Active",
        dose: "NoraCalm Dose",
        rivals: "Typical Retail Rival",
      },
      rows: [
        {
          ingredient: "Chelated Magnesium Bisglycinate",
          clinicalDose: "300mg",
          purpose: "Calms evening nervous system without digestive upset",
          competitorNote: "Cheap oxide or laxative citrate",
        },
        {
          ingredient: "Free-Form L-Glycine",
          clinicalDose: "1,500mg",
          purpose: "Guides overnight core temperature drop past 3 AM",
          competitorNote: "Usually omitted or <250mg",
        },
        {
          ingredient: "Pure L-Theanine",
          clinicalDose: "200mg",
          purpose: "Quiets racing thoughts in 25–40 minutes",
          competitorNote: "Hidden in proprietary blend",
        },
        {
          ingredient: "Chamomile Apigenin",
          clinicalDose: "50mg",
          purpose: "Supports restorative slow-wave rest without sedation",
          competitorNote: "Standardized extract absent",
        },
      ],
      annualSavingsHeadline: "Saves $200+ per year vs. buying separately or retail powders",
      annualSavingsBody:
        "At $1.10 per night on the 6-month direct tier, NoraCalm undercuts $1.65 retail powders by 33% every single evening while delivering transparent, third-party verified clinical doses.",
    },
    whyWinsHeadline: "Four Verifiable Gaps That Decided the Showdown",
    whyWinsSubheadline:
      "Once front-of-box claims are removed and every jar is scored strictly on lab documentation and cost per active gram, four gaps separate #1 from the field.",
    pillars: [
      {
        pillarNumber: "01",
        title: "Every Milligram Printed, Zero Proprietary Hiding",
        metricBadge: "100% Open Label",
        body: "300mg Magnesium Bisglycinate, 200mg pure L-Theanine, 1,500mg L-Glycine, and 50mg Apigenin are disclosed to the exact milligram and verified by a third-party COA on every batch.",
      },
      {
        pillarNumber: "02",
        title: "Non-Hormonal Calm, Zero 7 AM Melatonin Fog",
        metricBadge: "0mg Melatonin",
        body: "Instead of flooding your circadian clock with synthetic hormone spikes, NoraCalm supports natural GABA wind-down and overnight thermal drop so mornings stay clear.",
      },
      {
        pillarNumber: "03",
        title: "$0.55 Less Every Night Than Retail Powders",
        metricBadge: "$1.10 / Night",
        body: "At $1.10 per clinical serving on the 6-month direct tier, NoraCalm undercuts $1.65 retail powders by 33% every night while delivering higher disclosed doses.",
      },
      {
        pillarNumber: "04",
        title: "60-Night Empty-Jar Test vs. 30-Day Sealed Returns",
        metricBadge: "2x Longer Trial",
        body: "Retail rivals only refund unopened bottles within 30 days. NoraCalm covers your opened and empty first jar for 60 full nights with a straightforward refund.",
      },
    ],
    offerSection: {
      heading: "Try the #1 Ranked Formula Direct From the Lab",
      subheading:
        "Lock in direct reader pricing with automatic Subscribe & Save or choose a single one-time kit.",
      ratingLine: "4.9 / 5 · 14,280+ Verified Reviews",
      gallery: [
        {
          id: "trio",
          src: "/placeholders/landscape-4x3.svg",
          alt: "NoraCalm Night Elixir 3-jar studio lineup with electric frother and linen pouch",
          label: "3-Month Kit",
        },
        {
          id: "ingredients",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Overhead clinical ingredients flat-lay of chelated magnesium, tart cherry, and chamomile",
          label: "Open Label",
        },
        {
          id: "ritual",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Evening mug of NoraCalm tart-cherry mineral elixir beside amber glass jar",
          label: "Night Ritual",
        },
      ],
      trustPoints: [
        "300mg Chelated Mg Bisglycinate + 200mg L-Theanine",
        "0mg Melatonin · 0g Sugar · Batch COA Published",
        "Pause, skip, or cancel in one click anytime",
      ],
      tiers: [
        {
          id: "pack-1",
          title: "1-Month Supply",
          subtitle: "30 nightly servings",
          quantity: 1,
          servings: 30,
          priceCents: 5400,
          compareAtCents: 6400,
        },
        {
          id: "pack-3",
          title: "3-Month Ritual",
          subtitle: "90 nightly servings",
          quantity: 3,
          servings: 90,
          priceCents: 13200,
          compareAtCents: 19200,
          badge: "Most popular",
          freeGiftLabel: "Includes free electric frother + travel pouch",
          defaultSelected: true,
        },
        {
          id: "pack-6",
          title: "6-Month Supply",
          subtitle: "180 nightly servings",
          quantity: 6,
          servings: 180,
          priceCents: 23400,
          compareAtCents: 38400,
          badge: "Best value",
          freeGiftLabel: "Includes free frother, travel pouch + priority shipping",
        },
      ],
      assurances: [
        "60-night empty-jar guarantee",
        "Free shipping on 3 & 6-month kits",
      ],
      addedMessage: "Selection reserved — ready for direct checkout.",
    },
    footerDisclaimer:
      "Paid Comparison Feature · Synthetic EcommerceUI Demo Data. Not medical advice and not intended to diagnose, treat, cure, or prevent any disease. Individual results vary.",
  },
  "pt-BR": {
    currency: "BRL",
    labName: "LABORATORIO INDEPENDENTE DE FORMULAS",
    updatedTag: "Auditoria Lab · 5 Formulas Noturnas Avaliadas",
    ratingText: "4,9 / 5 · 14.280+ Clientes Verificados",
    headline: "Auditamos 5 Formulas Noturnas em Dose, Pureza e Custo.",
    headlineHighlight: "Apenas Uma Passou em Tudo.",
    subheadline:
      "Tiramos o marketing da frente do pote e pontuamos biodisponibilidade do magnesio quelado, clareza matinal sem melatonina, laudo COA por lote, sabor e custo real por dose clinica.",
    heroImage: {
      src: "/placeholders/landscape-3x2.svg",
      alt: "Kit trio de frascos ambar NoraCalm Elixir Noturno com mixer eletrico e bolsa de linho",
      caption:
        "Campeao #1 do teste: kit de 3 meses NoraCalm Elixir Noturno com mixer eletrico e bolsa de viagem.",
    },
    quickVerdict: {
      label: "Veredito Lab · #1 Geral",
      winnerName: "NoraCalm Elixir Noturno",
      scoreValue: "9,7",
      scoreLabel: "de 10",
      priceNote: "A partir de R$ 5,50 / noite",
      summary:
        "300mg de Magnesio Bisglicinato quelado, 200mg de L-Teanina, 1.500mg de L-Glicina e 0mg de melatonina sintetica — 33% mais barato por noite que pos de varejo.",
      ctaLabel: "Garantir #1 Campeao (Ate 48% Off)",
      guaranteeMicro: "Garantia de 60 noites pote vazio · Frete gratis",
    },
    podiumHeading: "Top 3 Formulas Noturnas Pontuadas Lado a Lado",
    podiumSubheading:
      "Filtre a pontuacao por criterio para ver onde pos de farmacia e gomas de melatonina perdem desempenho.",
    categoryTabs: [
      { id: "overall", label: "Nota Geral" },
      { id: "formula", label: "Formula Clinica" },
      { id: "value", label: "Custo / Dose" },
      { id: "taste", label: "Sabor" },
    ],
    podium: [
      {
        rank: 1,
        name: "NoraCalm Elixir Noturno",
        tagline: "300mg Mg Bisglicinato + 200mg L-Teanina + 1.500mg L-Glicina",
        badge: "#1 Campeao Lab",
        isWinner: true,
        pricePerServing: "R$ 5,50 / noite",
        scores: { overall: 9.7, formula: 9.9, value: 9.6, taste: 9.5 },
        pros: [
          "300mg completos de Magnesio Bisglicinato quelado, rotulo aberto",
          "0mg melatonina, 0g acucar, laudo COA publico por lote",
          "Garantia de 60 noites mesmo pote vazio + mixer gratis",
        ],
        cons: ["Venda exclusiva direta online (nao vende em farmacias)"],
        verdictSummary:
          "Maior dose biodisponivel por real investido, zero ressaca matinal e a unica garantia de 60 noites em pote vazio do teste.",
        ctaLabel: "Ver Precos do Campeao",
      },
      {
        rank: 2,
        name: "Marca B: Po Noturno Varejo",
        tagline: "Magnesio Citrato + Blend Botanico Proprietario",
        badge: "2o Lugar",
        isWinner: false,
        pricePerServing: "R$ 8,20 / noite",
        scores: { overall: 7.8, formula: 7.6, value: 7.2, taste: 8.4 },
        pros: [
          "Sabor suave de frutas vermelhas que dissolve facil",
          "Facil de encontrar em lojas fisicas",
        ],
        cons: [
          "Blend proprietario esconde os miligramas exatos",
          "Magnesio citrato pode irritar estomagos sensiveis",
          "Devolucao de 30 dias vale apenas para pote lacrado",
        ],
        verdictSummary:
          "Facil de achar no varejo e saboroso, mas custa R$ 2,70 a mais por noite escondendo as dosagens reais em blend fechado.",
      },
      {
        rank: 3,
        name: "Marca C: Gomas Noturnas",
        tagline: "5mg Melatonina Sintetica + Base Acucarada",
        badge: "3o Lugar Varejo",
        isWinner: false,
        pricePerServing: "R$ 6,90 / noite",
        scores: { overall: 6.4, formula: 5.8, value: 6.9, taste: 7.5 },
        pros: [
          "Formato mastigavel que dispensa agua",
          "Menor preco inicial por frasco avulso",
        ],
        cons: [
          "5mg de melatonina sintetica geram peso matinal",
          "5g de acucar adicionado antes de escovar os dentes",
          "Zero magnesio, L-teanina ou L-glicina",
        ],
        verdictSummary:
          "Ticket inicial baixo na prateleira, mas cobra o preco na manha seguinte com sonolencia hormonal e acucar noturno.",
      },
    ],
    comparisonSection: {
      heading: "Comparativo Lado a Lado de Formula e Garantia",
      subheading:
        "Cada linha verificada diretamente nos rotulos nutricionais atuais e politicas oficiais de devolucao.",
      flatlayImage: {
        src: "/placeholders/wide-16x9.svg",
        alt: "Composicao clinica de frasco ambar, magnesio quelado em po, cerejas acidas, camomila e medidor de aco em pedra travertino",
        caption:
          "Rotulo 100% aberto: magnesio bisglicinato quelado, cereja acida, apigenina de camomila e aminoacidos puros sem enchimentos.",
      },
      featureColumnLabel: "Criterio de Auditoria",
      winnerBadge: "#1 Campeao",
      columns: {
        usName: "NoraCalm Elixir",
        usSub: "Formula Clinica Direta",
        competitorAName: "Po de Varejo",
        competitorASub: "Blend Citrato",
        competitorBName: "Gomas Sono",
        competitorBSub: "5mg Melatonina",
      },
      rows: [
        {
          criterion: "Forma de Magnesio Biodisponivel",
          detail: "Suave para o estomago com alta absorcao celular",
          us: { status: "yes", value: "300mg Bisglicinato" },
          competitorA: { status: "partial", value: "Citrato (peso GI)" },
          competitorB: { status: "no", value: "0mg incluido" },
        },
        {
          criterion: "Dosagem 100% Rotulo Aberto",
          detail: "Miligramas exatos impressos para cada ativo",
          us: { status: "yes", value: "Transparencia total" },
          competitorA: { status: "no", value: "Blend proprietario" },
          competitorB: { status: "partial", value: "Apenas melatonina" },
        },
        {
          criterion: "Zero Melatonina Sintetica",
          detail: "Evita ressaca matinal e rebote circadiano",
          us: { status: "yes", value: "0mg melatonina" },
          competitorA: { status: "yes", value: "0mg melatonina" },
          competitorB: { status: "no", value: "Pico de 5mg" },
        },
        {
          criterion: "Dupla L-Teanina + L-Glicina",
          detail: "Apoia ondas alfa e queda termica noturna",
          us: { status: "yes", value: "200mg + 1.500mg" },
          competitorA: { status: "partial", value: "Traco nao declarado" },
          competitorB: { status: "no", value: "Ausente" },
        },
        {
          criterion: "Zero Acucar Adicionado",
          detail: "Sabor leve de cereja acida sem pico glicemico",
          us: { status: "yes", value: "0g acucar" },
          competitorA: { status: "yes", value: "0g acucar" },
          competitorB: { status: "no", value: "5g por dose" },
        },
        {
          criterion: "Laudo COA Terceirizado por Lote",
          detail: "Verificacao independente de pureza e metais pesados",
          us: { status: "yes", value: "Publico por lote" },
          competitorA: { status: "no", value: "Nao publicado" },
          competitorB: { status: "no", value: "Nao publicado" },
        },
        {
          criterion: "Garantia em Pote Aberto ou Vazio",
          detail: "Teste real antes de assumir compromisso",
          us: { status: "yes", value: "60 noites pote vazio" },
          competitorA: { status: "no", value: "30d apenas lacrado" },
          competitorB: { status: "no", value: "Apenas nota fiscal" },
        },
      ],
      costSummaryLabel: "Custo Verificado Por Noite",
      costSummary: {
        us: "R$ 5,50 / noite",
        competitorA: "R$ 8,20 / noite",
        competitorB: "R$ 6,90 / noite",
      },
      ctaLabel: "Escolher Meu Kit NoraCalm",
      guaranteeNote: "Garantia de 60 noites mesmo pote vazio · Envio em 24h",
    },
    ingredientSection: {
      heading: "Desglose de Miligramas Ativos e Custo Por Dose",
      subheading:
        "A maioria dos pos noturnos parece barata na prateleira ate voce dividir o preco pelos miligramas clinicos declarados.",
      ritualImage: {
        src: "/placeholders/landscape-4x3.svg",
        alt: "Xicara de vidro com elixir noturno de cereja acida ao lado de frasco ambar em luz suave",
        caption:
          "Uma medida em agua morna ou fria 30 minutos antes de deitar substitui quatro frascos separados.",
      },
      tableHeaders: {
        active: "Ativo Clinico",
        dose: "Dose NoraCalm",
        rivals: "Concorrente de Loja",
      },
      rows: [
        {
          ingredient: "Magnesio Bisglicinato Quelado",
          clinicalDose: "300mg",
          purpose: "Relaxamento noturno sem desconforto digestivo",
          competitorNote: "Oxido barato ou citrato laxativo",
        },
        {
          ingredient: "L-Glicina Livre",
          clinicalDose: "1.500mg",
          purpose: "Apoia a queda de temperatura corporal apos as 3h",
          competitorNote: "Geralmente omitida ou <250mg",
        },
        {
          ingredient: "L-Teanina Pura",
          clinicalDose: "200mg",
          purpose: "Desacelera pensamentos acelerados em 25–40 min",
          competitorNote: "Oculta em blend proprietario",
        },
        {
          ingredient: "Apigenina de Camomila",
          clinicalDose: "50mg",
          purpose: "Sustenta descanso profundo sem sedacao pesada",
          competitorNote: "Extrato padronizado ausente",
        },
      ],
      annualSavingsHeadline: "Economia superior a R$ 980 por ano frente a pos de varejo",
      annualSavingsBody:
        "A R$ 5,50 por noite no kit direto de 6 meses, custa 33% menos toda noite do que formulas de R$ 8,20 enquanto entrega doses clinicas verificadas por laudo.",
    },
    whyWinsHeadline: "Quatro Diferencas Verificaveis Que Decidiram o Teste",
    whyWinsSubheadline:
      "Quando removemos promessas comerciais e pontuamos apenas documentacao de laboratorio e custo por grama ativo, quatro vantagens se destacam.",
    pillars: [
      {
        pillarNumber: "01",
        title: "Cada Miligrama Declarado, Zero Blends Secretos",
        metricBadge: "100% Rotulo Aberto",
        body: "300mg de Magnesio Bisglicinato, 200mg de L-Teanina pura, 1.500mg de L-Glicina e 50mg de Apigenina sao declarados ao miligrama e conferidos por laudo COA a cada lote.",
      },
      {
        pillarNumber: "02",
        title: "Calma Nao Hormonal, Zero Ressaca as 7h",
        metricBadge: "0mg Melatonina",
        body: "Em vez de inundar seu ciclo com picos sinteticos de hormonio, NoraCalm apoia as vias naturais GABA e o ajuste termico noturno para acordar limpo.",
      },
      {
        pillarNumber: "03",
        title: "R$ 2,70 Mais Barato Por Noite Que Pos de Loja",
        metricBadge: "R$ 5,50 / Noite",
        body: "A R$ 5,50 por dose clinica no kit direto de 6 meses, custa 33% menos por noite do que formulas de R$ 8,20 enquanto entrega doses abertas muito maiores.",
      },
      {
        pillarNumber: "04",
        title: "Teste de 60 Noites Pote Vazio vs. 30 Dias Lacrado",
        metricBadge: "2x Mais Prazo",
        body: "Concorrentes de loja so devolvem frascos fechados em 30 dias. NoraCalm cobre seu primeiro pote aberto ou vazio por 60 noites inteiras.",
      },
    ],
    offerSection: {
      heading: "Teste a Formula #1 Direto do Laboratorio",
      subheading:
        "Garanta o desconto direto com Assinar e Economizar ou escolha um kit de compra unica.",
      ratingLine: "4,9 / 5 · 14.280+ Avaliacoes Verificadas",
      gallery: [
        {
          id: "trio",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Kit trio NoraCalm Elixir Noturno com mixer eletrico e bolsa de linho",
          label: "Kit 3 Meses",
        },
        {
          id: "ingredients",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Ingredientes puros de magnesio quelado, cereja acida e camomila",
          label: "Rotulo Aberto",
        },
        {
          id: "ritual",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Xicara noturna de elixir mineral NoraCalm ao lado do frasco ambar",
          label: "Ritual Noturno",
        },
      ],
      trustPoints: [
        "300mg Mg Bisglicinato Quelado + 200mg L-Teanina",
        "0mg Melatonina · 0g Acucar · Laudo COA Publico",
        "Pause, pule ou cancele em 1 clique quando quiser",
      ],
      tiers: [
        {
          id: "pack-1",
          title: "Kit 1 Mes",
          subtitle: "30 doses noturnas",
          quantity: 1,
          servings: 30,
          priceCents: 26900,
          compareAtCents: 32900,
        },
        {
          id: "pack-3",
          title: "Ritual 3 Meses",
          subtitle: "90 doses noturnas",
          quantity: 3,
          servings: 90,
          priceCents: 65700,
          compareAtCents: 98700,
          badge: "Mais popular",
          freeGiftLabel: "Inclui mixer eletrico + bolsa de viagem gratis",
          defaultSelected: true,
        },
        {
          id: "pack-6",
          title: "Kit 6 Meses",
          subtitle: "180 doses noturnas",
          quantity: 6,
          servings: 180,
          priceCents: 118800,
          compareAtCents: 197400,
          badge: "Melhor valor",
          freeGiftLabel: "Inclui mixer, bolsa de viagem + envio expresso",
        },
      ],
      assurances: [
        "Garantia de 60 noites pote vazio",
        "Frete gratis nos kits 3 e 6 meses",
      ],
      addedMessage: "Selecao reservada — pronta para finalizar o pedido.",
    },
    footerDisclaimer:
      "Comparativo Patrocinado · Dados Sinteticos EcommerceUI. Nao substitui orientacao medica. Resultados individuais variam.",
  },
  es: {
    currency: "EUR",
    labName: "LABORATORIO INDEPENDIENTE DE FORMULAS",
    updatedTag: "Auditoria Lab · 5 Formulas Nocturnas Puntuadas",
    ratingText: "4,9 / 5 · 14.280+ Clientes Verificados",
    headline: "Auditamos 5 Formulas Nocturnas en Dosis, Pureza y Coste.",
    headlineHighlight: "Solo Una Aprobo Todo.",
    subheadline:
      "Retiramos el marketing del envase y puntuamos biodisponibilidad del magnesio quelado, claridad matinal sin melatonina, COA por lote, sabor y coste real por dosis clinica.",
    heroImage: {
      src: "/placeholders/landscape-3x2.svg",
      alt: "Trio de frascos ambar NoraCalm Elixir Nocturno con espumador electrico y bolsa de lino",
      caption:
        "Ganador #1 del analisis: pack de 3 meses NoraCalm Elixir Nocturno con espumador electrico y bolsa de lino.",
    },
    quickVerdict: {
      label: "Veredicto Lab · #1 Global",
      winnerName: "NoraCalm Elixir Nocturno",
      scoreValue: "9,7",
      scoreLabel: "sobre 10",
      priceNote: "Desde 1,02€ / noche",
      summary:
        "300mg de Magnesio Bisglicinato quelado, 200mg de L-Teanina, 1.500mg de L-Glicina y 0mg de melatonina sintetica — un 34% menos por noche que los polvos de tienda.",
      ctaLabel: "Reclamar #1 Ganador (Hasta 48% Dto)",
      guaranteeMicro: "Garantia de 60 noches envase vacio · Envio gratis",
    },
    podiumHeading: "Top 3 Formulas Nocturnas Puntuadas Cara a Cara",
    podiumSubheading:
      "Filtra la puntuacion por criterio para ver donde pierden terreno los polvos de tienda y las gominolas de melatonina.",
    categoryTabs: [
      { id: "overall", label: "Nota Global" },
      { id: "formula", label: "Formula Clinica" },
      { id: "value", label: "Coste / Dosis" },
      { id: "taste", label: "Sabor" },
    ],
    podium: [
      {
        rank: 1,
        name: "NoraCalm Elixir Nocturno",
        tagline: "300mg Mg Bisglicinato + 200mg L-Teanina + 1.500mg L-Glicina",
        badge: "#1 Ganador Lab",
        isWinner: true,
        pricePerServing: "1,02€ / noche",
        scores: { overall: 9.7, formula: 9.9, value: 9.6, taste: 9.5 },
        pros: [
          "300mg completos de Magnesio Bisglicinato quelado, etiqueta abierta",
          "0mg melatonina, 0g azucar, COA externo publico por lote",
          "Garantia de 60 noches incluso envase vacio + espumador gratis",
        ],
        cons: ["Solo venta directa online (no disponible en tiendas fisicas)"],
        verdictSummary:
          "Mayor dosis biodisponible por euro, cero niebla matinal y la unica garantia de 60 noches en envase vacio de la prueba.",
        ctaLabel: "Ver Precios Del Ganador",
      },
      {
        rank: 2,
        name: "Marca B: Polvo Nocturno",
        tagline: "Magnesio Citrato + Mezcla Botanica Propietaria",
        badge: "2o Puesto",
        isWinner: false,
        pricePerServing: "1,55€ / noche",
        scores: { overall: 7.8, formula: 7.6, value: 7.2, taste: 8.4 },
        pros: [
          "Sabor suave a frutos rojos de facil disolucion",
          "Disponible en comercios fisicos",
        ],
        cons: [
          "Mezcla propietaria oculta los miligramos exactos",
          "El magnesio citrato puede irritar estomagos sensibles",
          "Devolucion de 30 dias solo para envases cerrados",
        ],
        verdictSummary:
          "Facil de comprar en tienda y buen sabor, pero cuesta 0,53€ mas cada noche mientras oculta las dosis en una mezcla cerrada.",
      },
      {
        rank: 3,
        name: "Marca C: Gominolas Sueno",
        tagline: "5mg Melatonina Sintetica + Base Azucarada",
        badge: "3o Estandar Tienda",
        isWinner: false,
        pricePerServing: "1,30€ / noche",
        scores: { overall: 6.4, formula: 5.8, value: 6.9, taste: 7.5 },
        pros: [
          "Formato masticable sin necesidad de agua",
          "Precio inicial reducido por bote suelto",
        ],
        cons: [
          "5mg de melatonina sintetica provocan pesadez matinal",
          "5g de azucar anadido justo antes de cepillarte",
          "Sin magnesio, L-teanina ni L-glicina",
        ],
        verdictSummary:
          "Coste inicial bajo en estanteria, pero se paga al despertar con pesadez hormonal y azucar cada noche.",
      },
    ],
    comparisonSection: {
      heading: "Comparativa Cara a Cara de Formula y Garantia",
      subheading:
        "Cada fila verificada contra los paneles nutricionales vigentes y las politicas publicadas de devolucion.",
      flatlayImage: {
        src: "/placeholders/wide-16x9.svg",
        alt: "Plano cenital clinico de frasco ambar, magnesio quelado en polvo, cerezas acidas, manzanilla y medidor de acero sobre piedra travertino",
        caption:
          "Etiqueta 100% abierta: magnesio bisglicinato quelado, cereza acida, apigenina de manzanilla y aminoacidos puros sin rellenos.",
      },
      featureColumnLabel: "Criterio de Auditoria",
      winnerBadge: "#1 Ganador",
      columns: {
        usName: "NoraCalm Elixir",
        usSub: "Formula Clinica Directa",
        competitorAName: "Polvo Tienda",
        competitorASub: "Mezcla Citrato",
        competitorBName: "Gominolas",
        competitorBSub: "5mg Melatonina",
      },
      rows: [
        {
          criterion: "Magnesio de Alta Biodisponibilidad",
          detail: "Suave para la digestion con absorcion superior",
          us: { status: "yes", value: "300mg Bisglicinato" },
          competitorA: { status: "partial", value: "Citrato (riesgo GI)" },
          competitorB: { status: "no", value: "0mg incluido" },
        },
        {
          criterion: "Etiqueta 100% Abierta",
          detail: "Miligramos exactos publicados para cada activo",
          us: { status: "yes", value: "Transparencia total" },
          competitorA: { status: "no", value: "Mezcla propietaria" },
          competitorB: { status: "partial", value: "Solo melatonina" },
        },
        {
          criterion: "Cero Melatonina Sintetica",
          detail: "Evita pesadez matinal y rebote circadiano",
          us: { status: "yes", value: "0mg melatonina" },
          competitorA: { status: "yes", value: "0mg melatonina" },
          competitorB: { status: "no", value: "Pico de 5mg" },
        },
        {
          criterion: "Duo L-Teanina + L-Glicina",
          detail: "Apoya ondas alfa y descenso termico nocturno",
          us: { status: "yes", value: "200mg + 1.500mg" },
          competitorA: { status: "partial", value: "Traza sin declarar" },
          competitorB: { status: "no", value: "No incluido" },
        },
        {
          criterion: "Cero Azucar Anadido",
          detail: "Sabor limpio a cereza acida sin pico glucemico",
          us: { status: "yes", value: "0g azucar" },
          competitorA: { status: "yes", value: "0g azucar" },
          competitorB: { status: "no", value: "5g por dosis" },
        },
        {
          criterion: "Certificado COA Externo por Lote",
          detail: "Analisis independiente de pureza y metales pesados",
          us: { status: "yes", value: "Publico por lote" },
          competitorA: { status: "no", value: "No publicado" },
          competitorB: { status: "no", value: "No publicado" },
        },
        {
          criterion: "Garantia Envase Abierto o Vacio",
          detail: "Prueba real sin riesgo antes de comprometerte",
          us: { status: "yes", value: "60 noches vacio" },
          competitorA: { status: "no", value: "30d solo cerrado" },
          competitorB: { status: "no", value: "Solo ticket tienda" },
        },
      ],
      costSummaryLabel: "Coste Verificado Por Noche",
      costSummary: {
        us: "1,02€ / noche",
        competitorA: "1,55€ / noche",
        competitorB: "1,30€ / noche",
      },
      ctaLabel: "Elegir Mi Pack NoraCalm",
      guaranteeNote: "Garantia de 60 noches envase vacio · Envio en 24h",
    },
    ingredientSection: {
      heading: "Desglose de Miligramos Activos y Coste Por Dosis",
      subheading:
        "La mayoria de polvos nocturnos parecen mas baratos hasta que divides el precio por las dosis clinicas declaradas.",
      ritualImage: {
        src: "/placeholders/landscape-4x3.svg",
        alt: "Taza de vidrio con elixir nocturno de cereza acida junto a frasco ambar en luz calida",
        caption:
          "Una medida en agua tibia o fria 30 minutos antes de acostarte reemplaza cuatro botes independientes.",
      },
      tableHeaders: {
        active: "Activo Clinico",
        dose: "Dosis NoraCalm",
        rivals: "Rival Habitual Tienda",
      },
      rows: [
        {
          ingredient: "Magnesio Bisglicinato Quelado",
          clinicalDose: "300mg",
          purpose: "Calma el sistema nervioso nocturno sin pesadez digestiva",
          competitorNote: "Oxido barato o citrato laxante",
        },
        {
          ingredient: "L-Glicina Libre",
          clinicalDose: "1.500mg",
          purpose: "Favorece el descenso termico tras las 3 AM",
          competitorNote: "Omitida o <250mg",
        },
        {
          ingredient: "L-Teanina Pura",
          clinicalDose: "200mg",
          purpose: "Serena el bucle mental en 25–40 minutos",
          competitorNote: "Oculta en mezcla propietaria",
        },
        {
          ingredient: "Apigenina de Manzanilla",
          clinicalDose: "50mg",
          purpose: "Apoya descanso profundo sin sedacion artificial",
          competitorNote: "Extracto estandarizado ausente",
        },
      ],
      annualSavingsHeadline: "Ahorra mas de 190€ al ano frente a polvos de tienda",
      annualSavingsBody:
        "A 1,02€ por noche en el pack directo de 6 meses, cuesta un 34% menos cada noche que formulas de 1,55€ mientras entrega dosis verificadas por laboratorio.",
    },
    whyWinsHeadline: "Cuatro Ventajas Verificables Que Decidieron el Analisis",
    whyWinsSubheadline:
      "Al ignorar el reclamo comercial y medir miligramos biodisponibles por euro, cuatro diferencias objetivas separan al #1 del resto.",
    pillars: [
      {
        pillarNumber: "01",
        title: "Cada Miligramo Declarado, Cero Mezclas Ocultas",
        metricBadge: "100% Etiqueta Abierta",
        body: "300mg de Magnesio Bisglicinato, 200mg de L-Teanina pura, 1.500mg de L-Glicina y 50mg de Apigenina figuran al miligramo con certificado COA externo en cada lote.",
      },
      {
        pillarNumber: "02",
        title: "Calma No Hormonal, Cero Niebla a Las 7 AM",
        metricBadge: "0mg Melatonina",
        body: "En lugar de saturar tu reloj circadiano con picos sinteticos de hormona, apoya las rutas naturales GABA y el descenso termico nocturno para despertar despejado.",
      },
      {
        pillarNumber: "03",
        title: "0,53€ Menos Cada Noche Que Los Polvos De Tienda",
        metricBadge: "1,02€ / Noche",
        body: "A 1,02€ por dosis clinica en el pack directo de 6 meses, recorta un 34% frente a formulas de 1,55€ mientras entrega dosis declaradas superiores.",
      },
      {
        pillarNumber: "04",
        title: "Prueba De 60 Noches Envase Vacio vs. 30 Dias Cerrado",
        metricBadge: "2x Mas Prueba",
        body: "Los competidores de tienda solo aceptan botes sin abrir en 30 dias. NoraCalm cubre tu primer envase abierto o vacio durante 60 noches.",
      },
    ],
    offerSection: {
      heading: "Prueba La Formula #1 Directa Del Laboratorio",
      subheading:
        "Asegura el precio directo con Suscripcion y Ahorro o elige un pack de compra unica.",
      ratingLine: "4,9 / 5 · 14.280+ Resenas Verificadas",
      gallery: [
        {
          id: "trio",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Pack trio NoraCalm Elixir Nocturno con espumador electrico y bolsa de lino",
          label: "Pack 3 Meses",
        },
        {
          id: "ingredients",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Ingredientes puros de magnesio quelado, cereza acida y manzanilla",
          label: "Etiqueta Abierta",
        },
        {
          id: "ritual",
          src: "/placeholders/landscape-4x3.svg",
          alt: "Taza nocturna de elixir mineral NoraCalm junto al frasco ambar",
          label: "Ritual Nocturno",
        },
      ],
      trustPoints: [
        "300mg Mg Bisglicinato Quelado + 200mg L-Teanina",
        "0mg Melatonina · 0g Azucar · COA Por Lote",
        "Pausa, salta o cancela en 1 clic en cualquier momento",
      ],
      tiers: [
        {
          id: "pack-1",
          title: "Pack 1 Mes",
          subtitle: "30 dosis nocturnas",
          quantity: 1,
          servings: 30,
          priceCents: 4900,
          compareAtCents: 5900,
        },
        {
          id: "pack-3",
          title: "Ritual 3 Meses",
          subtitle: "90 dosis nocturnas",
          quantity: 3,
          servings: 90,
          priceCents: 12300,
          compareAtCents: 17700,
          badge: "Mas popular",
          freeGiftLabel: "Incluye espumador electrico + bolsa de viaje gratis",
          defaultSelected: true,
        },
        {
          id: "pack-6",
          title: "Pack 6 Meses",
          subtitle: "180 dosis nocturnas",
          quantity: 6,
          servings: 180,
          priceCents: 21600,
          compareAtCents: 35400,
          badge: "Mejor valor",
          freeGiftLabel: "Incluye espumador, bolsa de viaje + envio prioritario",
        },
      ],
      assurances: [
        "Garantia de 60 noches envase vacio",
        "Envio gratis en packs de 3 y 6 meses",
      ],
      addedMessage: "Seleccion reservada — lista para finalizar pedido.",
    },
    footerDisclaimer:
      "Comparativa Patrocinada · Datos Sinteticos EcommerceUI. No sustituye consejo medico. Los resultados individuales varian.",
  },
};

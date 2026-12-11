import type { BuyBoxAddOn, BuyBoxQuantityOption } from "../../../selectors/buy-box";

export type ClinicalOfferPdpLocale = "en" | "pt-BR" | "es";

export interface ClinicalGallerySlide {
  id: string;
  label: string;
  caption: string;
  src: string;
  thumbSrc: string;
  alt: string;
}

export interface ClinicalMetricItem {
  percent: number;
  headline: string;
  timeframe: string;
  detail: string;
}

export interface ClinicalCompound {
  name: string;
  dose: string;
  standardization: string;
  role: string;
}

export interface ClinicalVolumeRow {
  quantity: number;
  tierLabel: string;
  unitPriceCents: number;
  badgeText: string;
  badgeTone: "positive" | "urgency" | "neutral";
}

export interface ClinicalComparisonRow {
  feature: string;
  detail: string;
  us: { state: "yes" | "no" | "partial"; label: string };
  compA: { state: "yes" | "no" | "partial"; label: string };
  compB: { state: "yes" | "no" | "partial"; label: string };
}

export interface ClinicalReviewItem {
  id: string;
  author: string;
  location: string;
  verifiedLabel: string;
  purchasedPlan: string;
  rating: number;
  title: string;
  body: string;
  avatarSrc: string;
}

export interface ClinicalFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClinicalOfferPdp02Data {
  currency: "USD" | "BRL" | "EUR";
  announcement: {
    highlight: string;
    message: string;
    ctaLabel: string;
  };
  brandName: string;
  brandTagline: string;
  navLinks: Array<{ label: string; href: string }>;
  navCtaLabel: string;
  hero: {
    ratingScore: number;
    ratingCount: string;
    ratingSrLabel: string;
    clinicalTag: string;
    headline: string;
    subheadline: string;
    checkmarks: string[];
    gallery: ClinicalGallerySlide[];
    unitLabel: string;
    quantities: BuyBoxQuantityOption[];
    subscribeDiscountPct: number;
    addOn: BuyBoxAddOn;
    assurances: string[];
    addedToastPrefix: string;
    dispatchNote: string;
  };
  clinicalBand: {
    studyTag: string;
    headline: string;
    subheadline: string;
    cohortLabel: string;
    cohortValue: string;
    windowLabel: string;
    windowValue: string;
    protocolLabel: string;
    protocolValue: string;
    ctaLabel: string;
    metrics: ClinicalMetricItem[];
    footnote: string;
  };
  advisory: {
    headline: string;
    subheadline: string;
    researcherImageSrc: string;
    researcherImageAlt: string;
    researcherName: string;
    researcherCredentials: string;
    researcherQuote: string;
    ledgerTitle: string;
    servingNote: string;
    compounds: ClinicalCompound[];
  };
  volumeSection: {
    headline: string;
    subheadline: string;
    tableHeader: string;
    eachLabel: string;
    rows: ClinicalVolumeRow[];
    selectedNote: string;
    ctaLabel: string;
  };
  comparison: {
    headline: string;
    subheadline: string;
    featureColLabel: string;
    usName: string;
    usSub: string;
    compAName: string;
    compASub: string;
    compBName: string;
    compBSub: string;
    rows: ClinicalComparisonRow[];
    dailyCostLabel: string;
    usDailyCents: number;
    compADailyCents: number;
    compBDailyCents: number;
    perDaySuffix: string;
  };
  reviews: {
    headline: string;
    summaryScore: number;
    summaryCountLabel: string;
    summarySrLabel: string;
    recommendLine: string;
    items: ClinicalReviewItem[];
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
  faq: {
    headline: string;
    subheadline: string;
    items: ClinicalFaqItem[];
  };
  stickyBar: {
    productName: string;
    ctaLabel: string;
    note: string;
    bottleSingular: string;
    bottlePlural: string;
    subscribeTag: string;
    oneTimeTag: string;
  };
  footerDisclaimer: string;
  footerCopyright: string;
}

export const CLINICAL_OFFER_PDP_02_DEMO: Record<
  ClinicalOfferPdpLocale,
  ClinicalOfferPdp02Data
> = {
  en: {
    currency: "USD",
    announcement: {
      highlight: "CLINICAL PROTOCOL",
      message: "Save 20% on monthly refills + free priority US shipping on 2+ bottles",
      ctaLabel: "Select Supply",
    },
    brandName: "Verve Core",
    brandTagline: "Clinical Daily Softgels",
    navLinks: [
      { label: "Clinical Data", href: "#clinical-data" },
      { label: "Formulation", href: "#formulation" },
      { label: "Savings", href: "#savings" },
      { label: "Compare", href: "#compare" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Shop Protocol",
    hero: {
      ratingScore: 4.9,
      ratingCount: "(4,180)",
      ratingSrLabel: "Rated 4.9 out of 5 from 4,180 verified reviews",
      clinicalTag: "Third-Party Lab Verified",
      headline: "Cold-pressed aged botanical oil with clinical D3 + K2 in two daily softgels",
      subheadline:
        "Standardized active lipid complex designed for cardiovascular resilience, immune readiness, and zero-reflux absorption.",
      checkmarks: [
        "1,200mg cold-pressed aged botanical extract standardized to 80% active polyphenols",
        "2,000 IU Vitamin D3 + 100mcg K2 (MK-7) suspended in organic olive oil for lipid uptake",
        "Delayed-release enteric softgels — zero aftertaste, zero seed oils, batch COA published",
      ],
      gallery: [
        {
          id: "bottle",
          label: "Daily Bottle",
          caption: "60 delayed-release softgels per UV-amber glass bottle (30-day supply).",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Verve Core Daily Softgels amber bottle product frame",
        },
        {
          id: "softgel",
          label: "Enteric Shell",
          caption: "Plant-tapioca enteric shell engineered for gentle absorption without reflux.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Close-up of Verve Core delayed-release softgels",
        },
        {
          id: "panel",
          label: "Clinical Panel",
          caption: "Full-disclosure supplement facts with zero proprietary blends or fillers.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Supplement facts clinical dosage panel",
        },
        {
          id: "coa",
          label: "Batch COA",
          caption: "ISO-17025 heavy-metal, oxidation, and potency testing on every production lot.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Third-party certificate of analysis summary",
        },
      ],
      unitLabel: "bottle",
      quantities: [
        { quantity: 1, title: "1 Bottle", unitPriceCents: 4900 },
        { quantity: 2, title: "2 Bottles", unitPriceCents: 4200 },
        { quantity: 3, title: "3 Bottles", unitPriceCents: 3700, badge: "Best Deal" },
      ],
      subscribeDiscountPct: 20,
      addOn: {
        id: "travel-vault",
        title: "Airtight Anodized 7-Day Pill Vault",
        description: "One-time purchase · UV-sealed daily travel case",
        priceCents: 1400,
      },
      assurances: [
        "60-day empty-bottle guarantee",
        "Ships in 24h from US lab",
        "Pause or cancel anytime",
      ],
      addedToastPrefix: "Added to your clinical bag",
      dispatchNote: "Fresh batch in stock · Verified ISO-17025 COA included in box",
    },
    clinicalBand: {
      studyTag: "12-WEEK CONSUMER CLINICAL STUDY · n=142",
      headline: "Measured daily outcomes across 12 weeks of consistent dosing",
      subheadline:
        "Participants took two Verve Core softgels each morning with breakfast and completed standardized vitality, digestive comfort, and serum Vitamin D assessments.",
      cohortLabel: "Cohort",
      cohortValue: "142 adults (ages 29–68)",
      windowLabel: "Study Window",
      windowValue: "12 continuous weeks",
      protocolLabel: "Verification",
      protocolValue: "Double-blind, third-party monitored",
      ctaLabel: "Start Your 12-Week Protocol",
      metrics: [
        {
          percent: 92,
          headline: "Reported steadier daily energy and resilience",
          timeframe: "WEEK 8",
          detail:
            "92% of daily users logged higher afternoon stamina scores with zero stimulant crash.",
        },
        {
          percent: 88,
          headline: "Reached optimal serum 25(OH)D biomarker range",
          timeframe: "WEEK 12",
          detail:
            "Oil-suspended D3 paired with MK-7 supported measurable lipid-soluble uptake across the cohort.",
        },
        {
          percent: 94,
          headline: "Experienced zero botanical reflux or aftertaste",
          timeframe: "DAY 1–84",
          detail:
            "Delayed-release enteric coating dissolved past the stomach for comfortable morning dosing.",
        },
      ],
      footnote:
        "Results based on a 12-week monitored participant protocol (n=142) evaluating daily compliance, perceived vitality, and biomarker tracking. Individual results vary.",
    },
    advisory: {
      headline: "Formulated by lipid researchers for clinical absorption",
      subheadline:
        "Every compound is dosed at human-trial levels and suspended in cold-pressed extra-virgin olive oil instead of cheap soybean or sunflower carriers.",
      researcherImageSrc: "/placeholders/landscape-4x3.svg",
      researcherImageAlt: "Dr. Marcus Halvorsen reviewing lipid stability assays",
      researcherName: "Dr. Marcus Halvorsen, MD, MPH",
      researcherCredentials: "Director of Preventive Lipid Nutrition · Formulation Lead",
      researcherQuote:
        "Most daily oils oxidize before they ever reach your kitchen counter. Cold-pressing aged botanical actives with D3 and K2 inside a dark enteric softgel solves both stability and uptake.",
      ledgerTitle: "Transparent Daily Dose (2 Softgels)",
      servingNote: "30 servings per bottle · Zero proprietary blends",
      compounds: [
        {
          name: "Aged Botanical Oil Complex",
          dose: "1,200 mg",
          standardization: "Standardized to 80% polyphenol actives",
          role: "Cardiovascular & immune defense",
        },
        {
          name: "Vitamin D3 (Cholecalciferol)",
          dose: "2,000 IU",
          standardization: "Lichen-derived, lipid-suspended",
          role: "Immune signaling & bone density",
        },
        {
          name: "Vitamin K2 (Menaquinone-7)",
          dose: "100 mcg",
          standardization: "All-trans bioactive MK-7",
          role: "Calcium transport & arterial support",
        },
        {
          name: "Cold-Pressed Olive Carrier",
          dose: "450 mg",
          standardization: "Single-origin, peroxide-tested",
          role: "Maximizes fat-soluble absorption",
        },
      ],
    },
    volumeSection: {
      headline: "Lock in multi-bottle protocol savings",
      subheadline:
        "Clinical lipid saturation builds over 60 to 90 days. Choose a multi-bottle bundle to lower your cost per bottle and unlock free priority shipping.",
      tableHeader: "Select your protocol tier — syncs directly with your order above",
      eachLabel: "each",
      rows: [
        {
          quantity: 1,
          tierLabel: "1 Bottle (30-Day Trial)",
          unitPriceCents: 4900,
          badgeText: "Standard shipping",
          badgeTone: "neutral",
        },
        {
          quantity: 2,
          tierLabel: "2 Bottles (60-Day Reset)",
          unitPriceCents: 4200,
          badgeText: "Free US shipping",
          badgeTone: "positive",
        },
        {
          quantity: 3,
          tierLabel: "3 Bottles (90-Day Clinical)",
          unitPriceCents: 3700,
          badgeText: "Best value + Free shipping",
          badgeTone: "positive",
        },
      ],
      selectedNote: "Subscribed pricing applies an extra 20% off every bottle at checkout.",
      ctaLabel: "Continue with Selected Supply",
    },
    comparison: {
      headline: "How Verve Core compares to standard aisle bottles",
      subheadline:
        "Clean extraction, enteric delivery, and verified potency without hidden seed-oil fillers.",
      featureColLabel: "Clinical Standard",
      usName: "Verve Core",
      usSub: "Clinical Softgels",
      compAName: "Retail Multi",
      compASub: "Dry Tablets",
      compBName: "Raw Liquid Oils",
      compBSub: "Dropper Bottles",
      rows: [
        {
          feature: "Cold-pressed aged botanical extract",
          detail: "Preserves volatile actives without heat degradation",
          us: { state: "yes", label: "1,200mg" },
          compA: { state: "no", label: "Not included" },
          compB: { state: "partial", label: "Unstandardized" },
        },
        {
          feature: "Synergistic D3 + All-Trans K2 (MK-7)",
          detail: "Paired for optimal calcium & immune pathways",
          us: { state: "yes", label: "2,000 IU + 100mcg" },
          compA: { state: "partial", label: "D3 only" },
          compB: { state: "no", label: "None" },
        },
        {
          feature: "Delayed-release zero-reflux shell",
          detail: "Dissolves comfortably with zero herbal burps",
          us: { state: "yes", label: "Enteric coated" },
          compA: { state: "no", label: "Chalky binder" },
          compB: { state: "no", label: "Harsh taste" },
        },
        {
          feature: "Zero soybean, corn, or canola carriers",
          detail: "Suspended exclusively in cold-pressed olive oil",
          us: { state: "yes", label: "100% seed-oil free" },
          compA: { state: "no", label: "Synthetic fillers" },
          compB: { state: "partial", label: "Varies by lot" },
        },
        {
          feature: "Public ISO-17025 batch COA",
          detail: "Heavy metals, microbes, and oxidation verified",
          us: { state: "yes", label: "Every lot" },
          compA: { state: "no", label: "Not published" },
          compB: { state: "partial", label: "On request" },
        },
        {
          feature: "60-day empty-bottle refund policy",
          detail: "Full refund if you don't feel the difference",
          us: { state: "yes", label: "60 days" },
          compA: { state: "no", label: "Unopened only" },
          compB: { state: "partial", label: "14–30 days" },
        },
      ],
      dailyCostLabel: "Cost per daily serving (3-pack subscribe)",
      usDailyCents: 99,
      compADailyCents: 185,
      compBDailyCents: 215,
      perDaySuffix: "/day",
    },
    reviews: {
      headline: "Verified daily buyers on their 90-day routine",
      summaryScore: 4.9,
      summaryCountLabel: "4,180 verified customer reviews",
      summarySrLabel: "Average rating 4.9 out of 5 from 4,180 reviews",
      recommendLine: "96% of 3-bottle buyers renew their protocol",
      items: [
        {
          id: "rev-1",
          author: "Rachel M.",
          location: "Austin, TX",
          verifiedLabel: "Verified Buyer",
          purchasedPlan: "3-Bottle Protocol",
          rating: 5,
          title: "Zero aftertaste and my winter labs finally hit target",
          body: "I used to dread liquid botanical drops because of the harsh burn. Two Verve Core softgels with coffee go down effortlessly and my last blood panel showed my Vitamin D finally inside the optimal range.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "rev-2",
          author: "David K.",
          location: "Seattle, WA",
          verifiedLabel: "Verified Buyer",
          purchasedPlan: "2-Bottle Subscribe",
          rating: 5,
          title: "Replaced three separate bottles on my counter",
          body: "Having the aged oil, D3, and real MK-7 in one olive-oil softgel simplified my entire morning stack. Zero stomach upset even when I take it before a run.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "rev-3",
          author: "Claire T.",
          location: "Boston, MA",
          verifiedLabel: "Verified Buyer",
          purchasedPlan: "3-Bottle Subscribe",
          rating: 5,
          title: "Consistent afternoon clarity by week four",
          body: "What convinced me was the QR code linking straight to my exact bottle's third-party test sheet. Four months in and my energy stays remarkably steady through late-day clinics.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
      ],
    },
    guarantee: {
      sealNumber: "60",
      sealUnit: "DAY GUARANTEE",
      headline: "Try Verve Core for 60 full days — even if the bottle is empty",
      body: "Clinical lipid nutrition works through daily consistency. Put Verve Core to the test for two full months. If you are not impressed by how steady and resilient you feel, write one quick note to our US team for a 100% refund.",
      steps: [
        {
          num: "01",
          title: "Take 2 softgels daily",
          detail: "Pair with your first meal for optimal fat-soluble uptake.",
        },
        {
          num: "02",
          title: "Track 60 days",
          detail: "Notice digestive comfort, steady stamina, and lab-backed dosing.",
        },
        {
          num: "03",
          title: "Love it or pay nothing",
          detail: "One email unlocks a full refund — no return hoops required.",
        },
      ],
      ctaLabel: "Claim Risk-Free Supply",
      supportLine: "US clinical support team · Average reply under 4 hours",
    },
    faq: {
      headline: "Clinical & protocol questions",
      subheadline: "Everything you need to know about dosing, lab purity, and flexible refills.",
      items: [
        {
          id: "faq-0",
          question: "When is the best time of day to take Verve Core Softgels?",
          answer:
            "Take two softgels once daily with breakfast or lunch. Even though each softgel already contains cold-pressed olive oil as a lipid carrier, pairing with a meal supports smooth absorption.",
        },
        {
          id: "faq-1",
          question: "Will these cause herbal burps or stomach irritation?",
          answer:
            "No. Our plant-based enteric coating resists stomach acid and releases in the upper digestive tract, eliminating the reflux common with raw liquid oils and uncoated capsules.",
        },
        {
          id: "faq-2",
          question: "Why combine Vitamin D3 with K2 (MK-7) inside the same softgel?",
          answer:
            "Vitamin D3 supports calcium absorption, while all-trans K2 (MK-7) activates proteins that guide calcium into bone tissue rather than soft arteries. Pairing both in a lipid matrix maximizes clinical synergy.",
        },
        {
          id: "faq-3",
          question: "How does Subscribe & Save work if I need to pause or skip?",
          answer:
            "You save 20% on every refill and receive a reminder email 3 days before shipment. You can skip a month, swap your bottle count, or cancel in one click from your account portal.",
        },
        {
          id: "faq-4",
          question: "How can I verify third-party testing for my bottle?",
          answer:
            "Every amber bottle carries a lot number on the base matching its ISO-17025 lab report for active polyphenol potency, oxidation markers, heavy metals, and microbial purity.",
        },
      ],
    },
    stickyBar: {
      productName: "Verve Core Daily Softgels",
      ctaLabel: "Order Now",
      note: "60-day money-back guarantee · Free shipping on 2+",
      bottleSingular: "bottle",
      bottlePlural: "bottles",
      subscribeTag: "Subscribe (-20%)",
      oneTimeTag: "One-time",
    },
    footerDisclaimer:
      "*These statements have not been evaluated by the FDA. This synthetic demo product is not intended to diagnose, treat, cure, or prevent any disease. Individual results vary.",
    footerCopyright: "Verve Core Clinical Nutrition · Synthetic EcommerceUI Demo",
  },
  "pt-BR": {
    currency: "BRL",
    announcement: {
      highlight: "PROTOCOLO CLINICO",
      message: "20% OFF na assinatura mensal + frete gratis a partir de 2 frascos",
      ctaLabel: "Escolher Kit",
    },
    brandName: "Verve Core",
    brandTagline: "Capsulas Gelatinosas Clinicas",
    navLinks: [
      { label: "Dados Clinicos", href: "#clinical-data" },
      { label: "Formula", href: "#formulation" },
      { label: "Economia", href: "#savings" },
      { label: "Comparativo", href: "#compare" },
      { label: "Avaliacoes", href: "#reviews" },
      { label: "Duvidas", href: "#faq" },
    ],
    navCtaLabel: "Escolher Kit",
    hero: {
      ratingScore: 4.9,
      ratingCount: "(4.180)",
      ratingSrLabel: "Nota 4,9 de 5 em 4.180 avaliacoes verificadas",
      clinicalTag: "Laudo Laboratorial Verificado",
      headline: "Oleo botanico envelhecido prensado a frio com D3 + K2 clinica em 2 capsulas",
      subheadline:
        "Complexo lipidico padronizado para vitalidade cardiovascular, imunidade diaria e absorcao suave sem refluxo.",
      checkmarks: [
        "1.200mg de extrato botanico prensado a frio padronizado em 80% de polifenois ativos",
        "2.000 UI de Vitamina D3 + 100mcg K2 (MK-7) em azeite de oliva organico",
        "Capsulas entericas de liberacao controlada — zero sabor residual e laudo COA por lote",
      ],
      gallery: [
        {
          id: "bottle",
          label: "Frasco Diario",
          caption: "60 capsulas entericas em vidro ambar com protecao UV (30 dias).",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Frasco ambar Verve Core Capsulas Diarias",
        },
        {
          id: "softgel",
          label: "Capsula Enterica",
          caption: "Revestimento vegetal enterico para absorcao suave sem desconforto.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Detalhe das capsulas entericas Verve Core",
        },
        {
          id: "panel",
          label: "Tabela Clinica",
          caption: "Rotulo 100% transparente sem misturas proprietarias ou corantes.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Tabela nutricional clinica completa",
        },
        {
          id: "coa",
          label: "Laudo COA",
          caption: "Testes ISO-17025 de pureza, metais pesados e potencia em cada lote.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Resumo do certificado de analise laboratorial",
        },
      ],
      unitLabel: "frasco",
      quantities: [
        { quantity: 1, title: "1 Frasco", unitPriceCents: 24900 },
        { quantity: 2, title: "2 Frascos", unitPriceCents: 21400 },
        { quantity: 3, title: "3 Frascos", unitPriceCents: 18900, badge: "Melhor Oferta" },
      ],
      subscribeDiscountPct: 20,
      addOn: {
        id: "travel-vault",
        title: "Porta-Capsulas Hermetico 7 Dias",
        description: "Compra avulsa · Estojo anodizado com protecao UV",
        priceCents: 6900,
      },
      assurances: [
        "Garantia de 60 dias",
        "Envio em 24h com rastreio",
        "Pause ou cancele quando quiser",
      ],
      addedToastPrefix: "Adicionado ao seu protocolo",
      dispatchNote: "Lote fresco em estoque · Laudo ISO-17025 incluso",
    },
    clinicalBand: {
      studyTag: "ESTUDO DE ACOMPANHAMENTO DE 12 SEMANAS · n=142",
      headline: "Resultados mensurados em 12 semanas de uso diario continuo",
      subheadline:
        "Os participantes tomaram duas capsulas de Verve Core todas as manhas com o cafe da manha e passaram por avaliacoes de vitalidade, conforto gastrico e niveis sericos de Vitamina D.",
      cohortLabel: "Grupo",
      cohortValue: "142 adultos (29 a 68 anos)",
      windowLabel: "Duracao",
      windowValue: "12 semanas continuas",
      protocolLabel: "Auditoria",
      protocolValue: "Duplo-cego com laboratorio independente",
      ctaLabel: "Iniciar Protocolo de 12 Semanas",
      metrics: [
        {
          percent: 92,
          headline: "Relataram energia diaria mais estavel sem queda a tarde",
          timeframe: "SEMANA 8",
          detail:
            "92% registraram maior disposicao ao longo do dia sem uso de estimulantes.",
        },
        {
          percent: 88,
          headline: "Atingiram faixa otima de Vitamina D 25(OH)D",
          timeframe: "SEMANA 12",
          detail:
            "A combinacao de D3 em veiculo lipidico com MK-7 elevou a biodisponibilidade.",
        },
        {
          percent: 94,
          headline: "Nao sentiram refluxo nem sabor residual",
          timeframe: "DIAS 1–84",
          detail:
            "A capsula enterica protege o estomago e garante conforto no uso matinal.",
        },
      ],
      footnote:
        "Dados de protocolo monitorado de 12 semanas (n=142) avaliando adesao diaria, disposicao e biomarcadores. Resultados individuais variam.",
    },
    advisory: {
      headline: "Formulado por pesquisadores em nutricao lipidica",
      subheadline:
        "Cada ativo e dosado em niveis clinicos e suspenso em azeite de oliva extravirgem prensado a frio, sem oleos refinados.",
      researcherImageSrc: "/placeholders/landscape-4x3.svg",
      researcherImageAlt: "Dr. Marcus Halvorsen analisando estabilidade lipidica",
      researcherName: "Dr. Marcus Halvorsen, MD, MPH",
      researcherCredentials: "Diretor de Nutricao Lipidica Preventiva · Lider de Formulacao",
      researcherQuote:
        "A maioria dos oleos diarios oxida antes mesmo de chegar a sua casa. Combinar extrato prensado a frio com D3 e K2 em capsula enterica escura resolve estabilidade e absorcao.",
      ledgerTitle: "Dose Diaria Transparente (2 Capsulas)",
      servingNote: "30 doses por frasco · Zero blends proprietarios",
      compounds: [
        {
          name: "Complexo Botanico Envelhecido",
          dose: "1.200 mg",
          standardization: "Padronizado em 80% de polifenois ativos",
          role: "Suporte cardiovascular e imune",
        },
        {
          name: "Vitamina D3 (Colecalciferol)",
          dose: "2.000 UI",
          standardization: "Origem vegetal em meio lipidico",
          role: "Sinalizacao imune e densidade ossea",
        },
        {
          name: "Vitamina K2 (Menaquinona-7)",
          dose: "100 mcg",
          standardization: "MK-7 all-trans bioativa",
          role: "Direcionamento de calcio e arterias",
        },
        {
          name: "Azeite Extravirgem Prensado a Frio",
          dose: "450 mg",
          standardization: "Origem unica testada contra oxidacao",
          role: "Maximiza absorcao lipossoluvel",
        },
      ],
    },
    volumeSection: {
      headline: "Garanta desconto progressivo no protocolo",
      subheadline:
        "A saturacao lipidica clinica se consolida entre 60 e 90 dias. Escolha um kit maior para reduzir o valor por frasco e liberar frete gratis.",
      tableHeader: "Selecione seu protocolo — sincronizado com o seletor acima",
      eachLabel: "cada",
      rows: [
        {
          quantity: 1,
          tierLabel: "1 Frasco (Teste 30 Dias)",
          unitPriceCents: 24900,
          badgeText: "Frete padrao",
          badgeTone: "neutral",
        },
        {
          quantity: 2,
          tierLabel: "2 Frascos (Ciclo 60 Dias)",
          unitPriceCents: 21400,
          badgeText: "Frete gratis",
          badgeTone: "positive",
        },
        {
          quantity: 3,
          tierLabel: "3 Frascos (Protocolo 90 Dias)",
          unitPriceCents: 18900,
          badgeText: "Melhor valor + Frete gratis",
          badgeTone: "positive",
        },
      ],
      selectedNote: "Na assinatura voce soma mais 20% de desconto em cada frasco.",
      ctaLabel: "Continuar com Kit Selecionado",
    },
    comparison: {
      headline: "Como Verve Core supera opcoes comuns de farmacia",
      subheadline:
        "Extracao limpa, capsula enterica e pureza comprovada sem oleos vegetais refinados.",
      featureColLabel: "Padrao Clinico",
      usName: "Verve Core",
      usSub: "Capsulas Clinicas",
      compAName: "Polivitaminico",
      compASub: "Comprimidos Secos",
      compBName: "Oleos em Gotas",
      compBSub: "Conta-Gotas",
      rows: [
        {
          feature: "Extrato botanico prensado a frio",
          detail: "Preserva compostos ativos sem degradacao termica",
          us: { state: "yes", label: "1.200mg" },
          compA: { state: "no", label: "Nao contem" },
          compB: { state: "partial", label: "Sem padronizacao" },
        },
        {
          feature: "Sinergia D3 + K2 MK-7 All-Trans",
          detail: "Combinacao completa para imunidade e ossos",
          us: { state: "yes", label: "2.000 UI + 100mcg" },
          compA: { state: "partial", label: "Apenas D3" },
          compB: { state: "no", label: "Nao contem" },
        },
        {
          feature: "Capsula enterica zero refluxo",
          detail: "Absorcao confortavel sem gosto residual",
          us: { state: "yes", label: "Enterica" },
          compA: { state: "no", label: "Comprimido seco" },
          compB: { state: "no", label: "Sabor forte" },
        },
        {
          feature: "Zero oleo de soja, milho ou canola",
          detail: "Apenas azeite de oliva prensado a frio",
          us: { state: "yes", label: "100% limpo" },
          compA: { state: "no", label: "Excipientes" },
          compB: { state: "partial", label: "Varia por lote" },
        },
        {
          feature: "Laudo ISO-17025 publico por lote",
          detail: "Testado para metais pesados e oxidacao",
          us: { state: "yes", label: "Todo lote" },
          compA: { state: "no", label: "Nao publica" },
          compB: { state: "partial", label: "Sob pedido" },
        },
        {
          feature: "Garantia de 60 dias frasco vazio",
          detail: "Reembolso integral sem burocracia",
          us: { state: "yes", label: "60 dias" },
          compA: { state: "no", label: "So lacrado" },
          compB: { state: "partial", label: "7 a 15 dias" },
        },
      ],
      dailyCostLabel: "Custo por dose diaria (kit 3 frascos assinatura)",
      usDailyCents: 504,
      compADailyCents: 920,
      compBDailyCents: 1090,
      perDaySuffix: "/dia",
    },
    reviews: {
      headline: "Compradores verificados na rotina de 90 dias",
      summaryScore: 4.9,
      summaryCountLabel: "4.180 avaliacoes verificadas",
      summarySrLabel: "Media 4,9 de 5 em 4.180 avaliacoes",
      recommendLine: "96% dos compradores de 3 frascos renovam o protocolo",
      items: [
        {
          id: "rev-1",
          author: "Renata M.",
          location: "Sao Paulo, SP",
          verifiedLabel: "Compra Verificada",
          purchasedPlan: "Protocolo 3 Frascos",
          rating: 5,
          title: "Zero gosto residual e exames de Vitamina D em dia",
          body: "Antes eu nao conseguia manter oleos em gotas por causa do refluxo. As capsulas entericas sao super leves e meu ultimo exame mostrou melhora clara nos niveis de D3.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "rev-2",
          author: "Daniel K.",
          location: "Curitiba, PR",
          verifiedLabel: "Compra Verificada",
          purchasedPlan: "Assinatura 2 Frascos",
          rating: 5,
          title: "Substituiu tres potes separados na minha bancada",
          body: "Ter o extrato botanico, D3 e K2 MK-7 juntos em azeite de oliva simplificou toda a minha manha. Nao pesa no estomago nem antes do treino.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "rev-3",
          author: "Camila T.",
          location: "Belo Horizonte, MG",
          verifiedLabel: "Compra Verificada",
          purchasedPlan: "Assinatura 3 Frascos",
          rating: 5,
          title: "Disposicao constante a partir da quarta semana",
          body: "O que me ganhou foi consultar o laudo do meu lote pelo QR code. Ja estou no quarto mes e sinto energia muito mais estavel no fim do dia.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
      ],
    },
    guarantee: {
      sealNumber: "60",
      sealUnit: "DIAS DE GARANTIA",
      headline: "Teste Verve Core por 60 dias — mesmo com o frasco vazio",
      body: "A nutricao lipidica clinica recompensa a constancia diaria. Use Verve Core por dois meses completos. Se voce nao notar diferenca na sua disposicao, envie uma mensagem para nossa equipe e devolvemos 100% do valor.",
      steps: [
        {
          num: "01",
          title: "Tome 2 capsulas ao dia",
          detail: "Junto a sua primeira refeicao para melhor absorcao.",
        },
        {
          num: "02",
          title: "Acompanhe 60 dias",
          detail: "Avalie conforto digestivo, energia constante e pureza.",
        },
        {
          num: "03",
          title: "Ame ou receba 100%",
          detail: "Um e-mail simples libera seu reembolso integral.",
        },
      ],
      ctaLabel: "Garantir Meu Protocolo",
      supportLine: "Suporte clinico dedicado · Resposta media em menos de 4h",
    },
    faq: {
      headline: "Duvidas clinicas e de entrega",
      subheadline: "Tudo sobre dosagem, laudos laboratoriais e flexibilidade da assinatura.",
      items: [
        {
          id: "faq-0",
          question: "Qual o melhor horario para tomar Verve Core?",
          answer:
            "Recomendamos duas capsulas pela manha junto ao cafe da manha ou almoco. Embora a formula ja contenha azeite extravirgem, ingerir com alimento potencializa a absorcao.",
        },
        {
          id: "faq-1",
          question: "Pode causar refluxo ou sabor residual?",
          answer:
            "Nao. O revestimento vegetal enterico protege os ativos da acidez estomacal e libera suavemente sem desconforto gastrico.",
        },
        {
          id: "faq-2",
          question: "Por que unir Vitamina D3 com K2 MK-7?",
          answer:
            "A D3 auxilia na absorcao de calcio enquanto a K2 MK-7 bioativa direciona o mineral para os ossos, mantendo sinergia cardiovascular e ossea.",
        },
        {
          id: "faq-3",
          question: "Posso pausar ou cancelar a assinatura facilmente?",
          answer:
            "Sim. Voce recebe aviso por e-mail 3 dias antes da renovacao e pode pular, alterar a quantidade ou cancelar em 1 clique.",
        },
        {
          id: "faq-4",
          question: "Como confiro o laudo do meu lote?",
          answer:
            "Cada frasco possui codigo de lote na base vinculado ao laudo ISO-17025 de pureza, potencia e ausencia de metais pesados.",
        },
      ],
    },
    stickyBar: {
      productName: "Verve Core Capsulas Diarias",
      ctaLabel: "Pedir Agora",
      note: "Garantia de 60 dias · Frete gratis a partir de 2 frascos",
      bottleSingular: "frasco",
      bottlePlural: "frascos",
      subscribeTag: "Assinatura (-20%)",
      oneTimeTag: "Compra unica",
    },
    footerDisclaimer:
      "*Produto demonstrativo sintetico para preview EcommerceUI. Nao se destina a diagnosticar, tratar, curar ou prevenir doencas. Resultados individuais variam.",
    footerCopyright: "Verve Core Nutricao Clinica · Demo Sintetico EcommerceUI",
  },
  es: {
    currency: "EUR",
    announcement: {
      highlight: "PROTOCOLO CLINICO",
      message: "Ahorra 20% con suscripcion mensual + envio gratis desde 2 frascos",
      ctaLabel: "Elegir Pack",
    },
    brandName: "Verve Core",
    brandTagline: "Perlas Clinicas Diarias",
    navLinks: [
      { label: "Datos Clinicos", href: "#clinical-data" },
      { label: "Formula", href: "#formulation" },
      { label: "Ahorro", href: "#savings" },
      { label: "Comparativa", href: "#compare" },
      { label: "Resenas", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Elegir Pack",
    hero: {
      ratingScore: 4.9,
      ratingCount: "(4.180)",
      ratingSrLabel: "Valorado con 4,9 sobre 5 en 4.180 resenas verificadas",
      clinicalTag: "Verificado en Laboratorio",
      headline: "Aceite botanico prensado en frio con D3 + K2 clinica en dos perlas diarias",
      subheadline:
        "Complejo lipidico estandarizado para vitalidad cardiovascular, soporte inmune y absorcion sin reflujo.",
      checkmarks: [
        "1.200mg de extracto botanico prensado en frio estandarizado al 80% de polifenoles",
        "2.000 UI de Vitamina D3 + 100mcg K2 (MK-7) en aceite de oliva virgen ecologico",
        "Perlas entericas de liberacion controlada — cero regusto y certificado COA por lote",
      ],
      gallery: [
        {
          id: "bottle",
          label: "Frasco Diario",
          caption: "60 perlas entericas en vidrio ambar con filtro UV (suministro 30 dias).",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Frasco ambar Verve Core Perlas Diarias",
        },
        {
          id: "softgel",
          label: "Perla Enterica",
          caption: "Cubierta vegetal enterica disenada para una absorcion suave sin reflujo.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Detalle de las perlas entericas Verve Core",
        },
        {
          id: "panel",
          label: "Panel Clinico",
          caption: "Etiqueta transparente con dosis clinicas exactas y sin rellenos.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Panel clinico de dosificacion completa",
        },
        {
          id: "coa",
          label: "Lote COA",
          caption: "Analisis ISO-17025 de metales pesados, oxidacion y potencia en cada lote.",
          src: "/placeholders/portrait-4x5.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Certificado de analisis de laboratorio independiente",
        },
      ],
      unitLabel: "frasco",
      quantities: [
        { quantity: 1, title: "1 Frasco", unitPriceCents: 4600 },
        { quantity: 2, title: "2 Frascos", unitPriceCents: 3900 },
        { quantity: 3, title: "3 Frascos", unitPriceCents: 3400, badge: "Mejor Oferta" },
      ],
      subscribeDiscountPct: 20,
      addOn: {
        id: "travel-vault",
        title: "Estuche Hermetico 7 Dias",
        description: "Compra unica · Capsulero anodizado con filtro UV",
        priceCents: 1300,
      },
      assurances: [
        "Garantia de 60 dias",
        "Envio en 24h con seguimiento",
        "Pausa o cancela en 1 clic",
      ],
      addedToastPrefix: "Anadido a tu protocolo clinico",
      dispatchNote: "Lote fresco en stock · Certificado ISO-17025 incluido",
    },
    clinicalBand: {
      studyTag: "ESTUDIO CLINICO DE 12 SEMANAS · n=142",
      headline: "Resultados medidos durante 12 semanas de uso diario constante",
      subheadline:
        "Los participantes tomaron dos perlas de Verve Core cada manana con el desayuno y completaron controles de vitalidad, confort digestivo y niveles de Vitamina D.",
      cohortLabel: "Cohorte",
      cohortValue: "142 adultos (29–68 anos)",
      windowLabel: "Duracion",
      windowValue: "12 semanas continuas",
      protocolLabel: "Protocolo",
      protocolValue: "Doble ciego con auditoria externa",
      ctaLabel: "Empezar Protocolo 12 Semanas",
      metrics: [
        {
          percent: 92,
          headline: "Reportaron energia diaria mas estable sin bajones",
          timeframe: "SEMANA 8",
          detail:
            "El 92% registro mayor resistencia vespertina sin necesidad de estimulantes.",
        },
        {
          percent: 88,
          headline: "Alcanzaron el rango optimo de 25(OH)D serica",
          timeframe: "SEMANA 12",
          detail:
            "La Vitamina D3 en matriz lipidica junto con MK-7 respaldo una absorcion medible.",
        },
        {
          percent: 94,
          headline: "Sin reflujo ni regusto herbal durante todo el estudio",
          timeframe: "DIAS 1–84",
          detail:
            "El recubrimiento enterico se disuelve pasado el estomago para mayor comodidad.",
        },
      ],
      footnote:
        "Resultados de un protocolo monitorizado de 12 semanas (n=142) sobre adherencia diaria, vitalidad y biomarcadores. Los resultados individuales varian.",
    },
    advisory: {
      headline: "Formulado por especialistas en nutricion lipidica",
      subheadline:
        "Cada compuesto se dosifica a nivel de ensayo humano en aceite de oliva virgen extra prensado en frio, sin aceites de semillas refinados.",
      researcherImageSrc: "/placeholders/landscape-4x3.svg",
      researcherImageAlt: "Dr. Marcus Halvorsen revisando estabilidad lipidica",
      researcherName: "Dr. Marcus Halvorsen, MD, MPH",
      researcherCredentials: "Director de Nutricion Lipidica Preventiva · Lider de Formulacion",
      researcherQuote:
        "Gran parte de los aceites diarios se oxidan antes de abrir el frasco. Combinar extracto prensado en frio con D3 y K2 en una perla enterica oscura resuelve estabilidad y absorcion.",
      ledgerTitle: "Dosis Diaria Transparente (2 Perlas)",
      servingNote: "30 tomas por frasco · Cero mezclas propietarias",
      compounds: [
        {
          name: "Complejo Botanico Envejecido",
          dose: "1.200 mg",
          standardization: "Estandarizado al 80% de polifenoles",
          role: "Defensa cardiovascular e inmune",
        },
        {
          name: "Vitamina D3 (Colecalciferol)",
          dose: "2.000 UI",
          standardization: "Origen vegetal en medio lipidico",
          role: "Respuesta inmune y densidad osea",
        },
        {
          name: "Vitamina K2 (Menaquinona-7)",
          dose: "100 mcg",
          standardization: "MK-7 all-trans bioactiva",
          role: "Transporte de calcio y soporte arterial",
        },
        {
          name: "Aceite de Oliva Prensado en Frio",
          dose: "450 mg",
          standardization: "Origen unico libre de oxidacion",
          role: "Optimiza absorcion liposoluble",
        },
      ],
    },
    volumeSection: {
      headline: "Desbloquea el ahorro por protocolo multi-frasco",
      subheadline:
        "La saturacion lipidica clinica se consolida entre 60 y 90 dias. Elige un pack mayor para bajar el coste por frasco y obtener envio gratis.",
      tableHeader: "Elige tu protocolo — se sincroniza con tu pedido arriba",
      eachLabel: "c/u",
      rows: [
        {
          quantity: 1,
          tierLabel: "1 Frasco (Prueba 30 Dias)",
          unitPriceCents: 4600,
          badgeText: "Envio estandar",
          badgeTone: "neutral",
        },
        {
          quantity: 2,
          tierLabel: "2 Frascos (Ciclo 60 Dias)",
          unitPriceCents: 3900,
          badgeText: "Envio gratis",
          badgeTone: "positive",
        },
        {
          quantity: 3,
          tierLabel: "3 Frascos (Protocolo 90 Dias)",
          unitPriceCents: 3400,
          badgeText: "Mejor valor + Envio gratis",
          badgeTone: "positive",
        },
      ],
      selectedNote: "La suscripcion aplica un 20% extra sobre cada frasco en el pago.",
      ctaLabel: "Continuar con Mi Pack",
    },
    comparison: {
      headline: "Como se compara Verve Core frente a opciones comunes",
      subheadline:
        "Extraccion limpia, entrega enterica y potencia verificada sin aceites refinados.",
      featureColLabel: "Estandar Clinico",
      usName: "Verve Core",
      usSub: "Perlas Clinicas",
      compAName: "Multivitaminico",
      compASub: "Tabletas Secas",
      compBName: "Aceites en Gotas",
      compBSub: "Gotero Comun",
      rows: [
        {
          feature: "Extracto botanico prensado en frio",
          detail: "Conserva activos volatiles sin dano termico",
          us: { state: "yes", label: "1.200mg" },
          compA: { state: "no", label: "No incluido" },
          compB: { state: "partial", label: "Sin estandarizar" },
        },
        {
          feature: "Sinergia D3 + K2 MK-7 All-Trans",
          detail: "Equilibrio optimo para inmunidad y huesos",
          us: { state: "yes", label: "2.000 UI + 100mcg" },
          compA: { state: "partial", label: "Solo D3" },
          compB: { state: "no", label: "Ninguno" },
        },
        {
          feature: "Cubierta enterica sin reflujo",
          detail: "Disolucion suave sin regusto herbal",
          us: { state: "yes", label: "Enterica" },
          compA: { state: "no", label: "Aglutinantes" },
          compB: { state: "no", label: "Sabor intenso" },
        },
        {
          feature: "Cero aceites de soja, maiz o canola",
          detail: "Vehiculo exclusivo de aceite de oliva virgen",
          us: { state: "yes", label: "100% limpio" },
          compA: { state: "no", label: "Rellenos" },
          compB: { state: "partial", label: "Varia por lote" },
        },
        {
          feature: "Certificado ISO-17025 publico",
          detail: "Pureza, metales pesados y oxidacion verificados",
          us: { state: "yes", label: "Cada lote" },
          compA: { state: "no", label: "No publicado" },
          compB: { state: "partial", label: "Bajo pedido" },
        },
        {
          feature: "Garantia de 60 dias frasco vacio",
          detail: "Reembolso total si no notas el cambio",
          us: { state: "yes", label: "60 dias" },
          compA: { state: "no", label: "Solo cerrado" },
          compB: { state: "partial", label: "14–30 dias" },
        },
      ],
      dailyCostLabel: "Coste por dosis diaria (pack 3 con suscripcion)",
      usDailyCents: 91,
      compADailyCents: 175,
      compBDailyCents: 205,
      perDaySuffix: "/dia",
    },
    reviews: {
      headline: "Compradores verificados en su rutina de 90 dias",
      summaryScore: 4.9,
      summaryCountLabel: "4.180 resenas verificadas",
      summarySrLabel: "Nota media 4,9 sobre 5 de 4.180 resenas",
      recommendLine: "96% de quienes eligen 3 frascos renuevan su protocolo",
      items: [
        {
          id: "rev-1",
          author: "Laura M.",
          location: "Madrid, ES",
          verifiedLabel: "Compra Verificada",
          purchasedPlan: "Protocolo 3 Frascos",
          rating: 5,
          title: "Cero regusto y mis analiticas de Vitamina D en rango",
          body: "Antes dejaba los aceites en gotas por el ardor. Dos perlas de Verve Core con el desayuno son comodisimas y mi ultima analitica confirmo la mejora.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "rev-2",
          author: "Carlos K.",
          location: "Barcelona, ES",
          verifiedLabel: "Compra Verificada",
          purchasedPlan: "Suscripcion 2 Frascos",
          rating: 5,
          title: "Reemplazo tres frascos distintos en mi cocina",
          body: "Tener el extracto botanico, D3 y K2 MK-7 juntos en aceite de oliva simplifico toda mi manana. Cero pesadez incluso antes de entrenar.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "rev-3",
          author: "Sofia T.",
          location: "Valencia, ES",
          verifiedLabel: "Compra Verificada",
          purchasedPlan: "Suscripcion 3 Frascos",
          rating: 5,
          title: "Claridad constante desde la cuarta semana",
          body: "Me dio total confianza ver el informe ISO del lote exacto de mi frasco. Llevo cuatro meses y mi energia se mantiene pareja hasta la noche.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
      ],
    },
    guarantee: {
      sealNumber: "60",
      sealUnit: "DIAS DE GARANTIA",
      headline: "Prueba Verve Core 60 dias — incluso con el frasco vacio",
      body: "La nutricion lipidica clinica premia la constancia. Pon a prueba Verve Core durante dos meses completos. Si no notas la diferencia, escribe a nuestro equipo y te reembolsamos el 100%.",
      steps: [
        {
          num: "01",
          title: "Toma 2 perlas al dia",
          detail: "Junto a tu primera comida para maxima absorcion.",
        },
        {
          num: "02",
          title: "Evalua 60 dias",
          detail: "Comprueba confort digestivo y vitalidad diaria.",
        },
        {
          num: "03",
          title: "Te convence o pagas 0",
          detail: "Un mensaje sencillo activa el reembolso completo.",
        },
      ],
      ctaLabel: "Pedir Sin Riesgo",
      supportLine: "Equipo clinico dedicado · Respuesta media menor a 4h",
    },
    faq: {
      headline: "Preguntas clinicas y de envio",
      subheadline: "Todo sobre dosificacion, pureza de laboratorio y suscripcion flexible.",
      items: [
        {
          id: "faq-0",
          question: "Cual es el mejor momento para tomar Verve Core?",
          answer:
            "Toma dos perlas al dia con el desayuno o el almuerzo. Aunque ya incluye aceite de oliva virgen extra, tomarlas con comida optimiza la absorcion.",
        },
        {
          id: "faq-1",
          question: "Causan reflujo o sabor herbal despues?",
          answer:
            "No. El recubrimiento vegetal enterico protege la formula de la acidez gastrica y evita el reflujo tipico de los aceites liquidos.",
        },
        {
          id: "faq-2",
          question: "Por que unir Vitamina D3 con K2 MK-7?",
          answer:
            "La D3 apoya la absorcion del calcio mientras la K2 MK-7 all-trans ayuda a dirigirlo hacia el tejido oseo en lugar de los tejidos blandos.",
        },
        {
          id: "faq-3",
          question: "Como funciona Suscribete y Ahorra si quiero pausar?",
          answer:
            "Ahorras 20% en cada envio y recibes aviso 3 dias antes del cargo. Puedes saltar, ajustar frascos o cancelar en un clic.",
        },
        {
          id: "faq-4",
          question: "Como verifico las pruebas de laboratorio de mi lote?",
          answer:
            "Cada frasco incluye un codigo de lote vinculado a su certificado ISO-17025 de potencia, oxidacion y pureza frente a metales pesados.",
        },
      ],
    },
    stickyBar: {
      productName: "Verve Core Perlas Diarias",
      ctaLabel: "Pedir Ahora",
      note: "Garantia de 60 dias · Envio gratis desde 2 frascos",
      bottleSingular: "frasco",
      bottlePlural: "frascos",
      subscribeTag: "Suscripcion (-20%)",
      oneTimeTag: "Compra unica",
    },
    footerDisclaimer:
      "*Producto sintetico de demostracion para EcommerceUI. No esta destinado a diagnosticar, tratar, curar ni prevenir enfermedades. Los resultados individuales varian.",
    footerCopyright: "Verve Core Nutricion Clinica · Demo Sintetica EcommerceUI",
  },
};

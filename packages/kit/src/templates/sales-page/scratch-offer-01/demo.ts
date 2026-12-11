import type { PromoBarData } from "../../../sections/announcement/promo-bar-01/demo";
import type { RiskReversalData } from "../../../sections/guarantee/risk-reversal-01/demo";
import type { DrFaqData } from "../../../sections/faq/dr-faq-01/demo";
import type { StickyMobileCtaData } from "../../../sections/cta/sticky-mobile-cta-01/demo";

export type ScratchOfferLocale = "en" | "pt-BR" | "es";

export interface ScratchPrizeOption {
  id: string;
  cardLabel: string;
  faceDownLabel: string;
  title: string;
  status: string;
  giftTag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ScratchTierItem {
  id: string;
  title: string;
  subtitle: string;
  quantity: number;
  servings: number;
  standardPriceCents: number;
  unlockedPriceCents: number;
  compareAtCents: number;
  badge?: string;
  defaultSelected?: boolean;
  includesGift: boolean;
}

export interface ScratchHowStep {
  step: string;
  title: string;
  description: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ScratchTimelineMilestone {
  stage: string;
  metric: string;
  headline: string;
  detail: string;
}

export interface ScratchReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  outcomeTag: string;
  title: string;
  body: string;
  dateLabel: string;
  verifiedLabel: string;
  purchasedTier: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ScratchOfferData {
  currency: "USD" | "BRL" | "EUR";
  brandName: string;
  brandTagline: string;
  navLinks: Array<{ label: string; href: string }>;
  navCtaLabel: string;
  promo: PromoBarData;
  ratingScore: number;
  ratingSummary: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroProofItems: string[];
  scratchPanelTitle: string;
  scratchPanelHint: string;
  scratchCoverLabel: string;
  scratchRewardTitle: string;
  scratchRewardDescription: string;
  scratchCode: string;
  scratchLockedBadge: string;
  scratchCopyLabel: string;
  scratchCopiedLabel: string;
  scratchLockedStatus: string;
  scratchUnlockedStatus: string;
  scratchQuickUnlockLabel: string;
  prizeDeckHeading: string;
  prizeDeckSub: string;
  prizeDeckAriaLabel: string;
  prizes: ScratchPrizeOption[];
  buyBoxTitle: string;
  buyBoxSubtitle: string;
  mediaSlides: Array<{
    id: string;
    label: string;
    caption: string;
    src: string;
    thumbSrc: string;
    alt: string;
  }>;
  tiers: ScratchTierItem[];
  subscribeDiscountPct: number;
  subscribeLabel: string;
  subscribeSub: string;
  ctaLabel: string;
  ctaAddedLabel: string;
  assurances: string[];
  dispatchNote: string;
  howItWorksTitle: string;
  howItWorksSub: string;
  howSteps: ScratchHowStep[];
  timelineTitle: string;
  timelineSub: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAfterAriaLabel: string;
  timelineMilestones: ScratchTimelineMilestone[];
  timelineCtaLabel: string;
  reviewsHeadline: string;
  reviewsAverage: number;
  reviewsCountLabel: string;
  reviewsRecommendLabel: string;
  reviewsAllLabel: string;
  reviewsBreakdown: Array<{ stars: number; pct: number }>;
  reviews: ScratchReviewItem[];
  guarantee: RiskReversalData;
  faq: DrFaqData;
  sticky: StickyMobileCtaData;
  footerDisclaimer: string;
  footerCopyright: string;
}

export const SCRATCH_OFFER_DEMO: Record<ScratchOfferLocale, ScratchOfferData> = {
  en: {
    currency: "USD",
    brandName: "Aera Clinical",
    brandTagline: "Dermatologist-Tested Sweat Control",
    navLinks: [
      { label: "Mystery Offer", href: "#scratch-stage" },
      { label: "Choose Kit", href: "#offer-box" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Timeline", href: "#confidence-timeline" },
      { label: "Reviews", href: "#verified-reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Unlock Offer",
    promo: {
      eyebrow: "MYSTERY DROP",
      message: "Scratch below to unlock up to 45% off + Free Travel Mini",
      codeLabel: "Code",
      code: "DRY40",
      copiedLabel: "Copied",
      timerLabel: "Offer expires in",
      initialSeconds: 4725,
      ctaLabel: "Scratch Now",
      ctaHref: "#scratch-stage",
    },
    ratingScore: 4.9,
    ratingSummary: "4.9 out of 5 · 19,420+ verified dry-day reviews",
    heroHeadline: "Scratch to Unlock Up to 45% Off + Free Travel Mini",
    heroSubheadline:
      "Meet the Aera Daily Clinical Antiperspirant System: non-irritating, dermatologist-tested protection engineered to keep underarms, palms, and high-stress days completely dry without white marks.",
    heroProofItems: [
      "Dermatologist-tested for sensitive skin",
      "72-hour clinical sweat barrier",
      "100% Dry-Guarantee or full refund",
    ],
    scratchPanelTitle: "Step 1: Scratch Your Mystery Offer Card",
    scratchPanelHint: "Drag across the foil or tap once to reveal your private kit savings.",
    scratchCoverLabel: "Scratch or Tap to Reveal Your Discount",
    scratchRewardTitle: "40% Off + Free Travel Mini Unlocked",
    scratchRewardDescription:
      "Code DRY40 is automatically applied to your starter kit below.",
    scratchCode: "DRY40",
    scratchLockedBadge: "UP TO 45%",
    scratchCopyLabel: "Copy code",
    scratchCopiedLabel: "Copied",
    scratchLockedStatus: "Scratch the card above to unlock up to 45% off inside this buy box.",
    scratchUnlockedStatus: "Mystery savings applied — extra discount active on every kit below.",
    scratchQuickUnlockLabel: "Reveal & Apply Code",
    prizeDeckHeading: "Step 2: Flip 1 Bonus Card to Add a Free Gift",
    prizeDeckSub: "Every face-down card holds a complimentary clinical extra for multi-month kits.",
    prizeDeckAriaLabel: "Mystery bonus gift cards",
    prizes: [
      {
        id: "travel-mini",
        cardLabel: "Bonus Card 1",
        faceDownLabel: "Bonus Card 1, face down, tap to reveal free gift",
        title: "Free Travel Mini",
        status: "Free Gift Won",
        giftTag: "Free Pocket Travel Mini",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Aera pocket travel mini antiperspirant placeholder",
      },
      {
        id: "prep-wipes",
        cardLabel: "Bonus Card 2",
        faceDownLabel: "Bonus Card 2, face down, tap to reveal free gift",
        title: "15-Pack Dry Wipes",
        status: "Free Gift Won",
        giftTag: "Free 15-Pack On-The-Go Dry Wipes",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Aera on-the-go dry wipes pack placeholder",
      },
      {
        id: "exfoliating-wash",
        cardLabel: "Bonus Card 3",
        faceDownLabel: "Bonus Card 3, face down, tap to reveal free gift",
        title: "Prep Wash Mini",
        status: "Free Gift Won",
        giftTag: "Free Amino Prep Wash Mini",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Aera amino prep wash mini placeholder",
      },
    ],
    buyBoxTitle: "Aera Daily Clinical Antiperspirant System",
    buyBoxSubtitle:
      "Overnight clinical lotion + daytime dry-touch stick formulated with skin-soothing niacinamide and eucalyptus.",
    mediaSlides: [
      {
        id: "starter-kit",
        label: "Full System",
        caption: "Night clinical activator + morning dry-touch stick",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Aera clinical antiperspirant full system placeholder",
      },
      {
        id: "texture",
        label: "Zero Residue",
        caption: "Fast-absorbing matte finish with zero chalky streaks on dark shirts",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Aera zero-residue matte texture placeholder",
      },
      {
        id: "clinical",
        label: "Dermatologist Lab",
        caption: "15% buffered clinical active paired with soothing botanicals",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Aera dermatologist formulation placeholder",
      },
      {
        id: "travel-bonus",
        label: "Free Travel Mini",
        caption: "TSA-ready mini included with multi-month bundles",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Aera travel mini bonus placeholder",
      },
    ],
    tiers: [
      {
        id: "kit-1",
        title: "1-Month Starter Kit",
        subtitle: "1 System · 30 days",
        quantity: 1,
        servings: 30,
        standardPriceCents: 3600,
        unlockedPriceCents: 2600,
        compareAtCents: 4400,
        includesGift: false,
      },
      {
        id: "kit-3",
        title: "3-Month Complete System",
        subtitle: "3 Systems · 90 days",
        quantity: 3,
        servings: 90,
        standardPriceCents: 8400,
        unlockedPriceCents: 6300,
        compareAtCents: 11400,
        badge: "Most Popular",
        defaultSelected: true,
        includesGift: true,
      },
      {
        id: "kit-6",
        title: "6-Month Dry Reserve",
        subtitle: "6 Systems · 180 days",
        quantity: 6,
        servings: 180,
        standardPriceCents: 14800,
        unlockedPriceCents: 11200,
        compareAtCents: 20400,
        badge: "Best Value",
        includesGift: true,
      },
    ],
    subscribeDiscountPct: 10,
    subscribeLabel: "Auto-Refill & Save Extra 10%",
    subscribeSub: "Skip, swap scent, or cancel in 1 click anytime",
    ctaLabel: "Claim Unlocked Kit",
    ctaAddedLabel: "Added to Your Bag",
    assurances: [
      "100% Dry-Guarantee (60 Days)",
      "Free Tracked US Shipping",
      "Dermatologist-Tested Formula",
    ],
    dispatchNote: "Ships within 24 hours from our US warehouse · Discreet plain-box packaging",
    howItWorksTitle: "How the Aera System Stops Sweat Before It Starts",
    howItWorksSub:
      "Three effortless steps designed around your body's overnight sweat-gland cycle.",
    howSteps: [
      {
        step: "01",
        title: "Apply Clean Before Bed",
        description:
          "Use two pea-sized swipes on dry skin at night when sweat glands are naturally at rest.",
        caption: "Evening Prep · 15 Seconds",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Step 1 evening application placeholder",
      },
      {
        step: "02",
        title: "Micro-Barrier Forms Overnight",
        description:
          "Buffered clinical actives calm overactive pores while niacinamide protects your skin barrier.",
        caption: "Overnight Barrier Lock",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Step 2 overnight clinical barrier placeholder",
      },
      {
        step: "03",
        title: "Stay Dry Through Heat & Stress",
        description:
          "Wake up protected for presentations, flights, and summer heat — zero shirt rings all day.",
        caption: "72-Hour Dry Confidence",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Step 3 all-day dry confidence placeholder",
      },
    ],
    timelineTitle: "Your 30-Day Dry-Confidence Timeline",
    timelineSub:
      "Drag the slider to compare typical daytime moisture breakthrough against consistent Aera clinical nights.",
    beforeLabel: "Day 1 Baseline",
    afterLabel: "Day 30 With Aera",
    beforeAfterAriaLabel: "Compare baseline moisture against day 30 clinical dryness",
    timelineMilestones: [
      {
        stage: "NIGHT 1–3",
        metric: "68% Less Dampness",
        headline: "Immediate daytime relief starts",
        detail:
          "Noticeably drier commutes and meetings from the very first mornings, with zero stinging or residue.",
      },
      {
        stage: "WEEK 2",
        metric: "91% Dry Shirt Days",
        headline: "Stress-sweat spikes flatten out",
        detail:
          "Consistent nighttime application builds a reliable micro-barrier that holds steady under deadline pressure.",
      },
      {
        stage: "DAY 30+",
        metric: "96% Wear Any Color",
        headline: "Light gray shirts back in rotation",
        detail:
          "Maintenance drops to just 2–3 nights per week while keeping effortless all-day freshness.",
      },
    ],
    timelineCtaLabel: "Lock In My Unlocked Savings",
    reviewsHeadline: "Real Relief From 19,420+ Verified Dry-Day Customers",
    reviewsAverage: 4.9,
    reviewsCountLabel: "Based on 19,420 verified buyers",
    reviewsRecommendLabel: "97% would recommend Aera to a friend",
    reviewsAllLabel: "All Reviews",
    reviewsBreakdown: [
      { stars: 5, pct: 90 },
      { stars: 4, pct: 7 },
      { stars: 3, pct: 2 },
      { stars: 2, pct: 1 },
      { stars: 1, pct: 0 },
    ],
    reviews: [
      {
        id: "ar1",
        author: "Jordan M.",
        location: "Atlanta, GA",
        rating: 5,
        outcomeTag: "Work & Presentations",
        title: "Wore a light-blue button down to a pitch without checking once",
        body: "For ten years I only owned black tops. By night four with Aera my underarms stayed completely dry through a packed client conference.",
        dateLabel: "3 days ago",
        verifiedLabel: "Verified Buyer",
        purchasedTier: "3-Month Complete System",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Verified customer review snapshot placeholder",
      },
      {
        id: "ar2",
        author: "Tessa K.",
        location: "Phoenix, AZ",
        rating: 5,
        outcomeTag: "Sensitive Skin",
        title: "Clinical strength without the burn or rash",
        body: "Drugstore prescription-strength roll-ons left my skin red and itchy every time. The niacinamide base in Aera feels like a gentle moisturizer and still holds up in 104°F heat.",
        dateLabel: "1 week ago",
        verifiedLabel: "Verified Buyer",
        purchasedTier: "3-Month Complete System",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Verified sensitive skin review snapshot placeholder",
      },
      {
        id: "ar3",
        author: "Daniel P.",
        location: "New York, NY",
        rating: 5,
        outcomeTag: "Daily Commute",
        title: "Subway stairs in July finally stopped ruining my shirts",
        body: "The travel mini from the mystery card lives in my gym backpack. Zero yellow stains on white tees and my first kit lasted nearly four months.",
        dateLabel: "2 weeks ago",
        verifiedLabel: "Verified Buyer",
        purchasedTier: "6-Month Dry Reserve",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Verified commute review snapshot placeholder",
      },
    ],
    guarantee: {
      sealDays: "100%",
      sealSub: "DRY GUARANTEE",
      eyebrow: "RISK-FREE CLINICAL PROMISE",
      headline: "Stay noticeably drier for 60 full days — or get 100% back.",
      body: "Test Aera through hot commutes, high-stakes meetings, and workouts. If you don't feel dramatically drier and more confident within 60 days, email our support team once for a complete refund — no awkward return hoops.",
      steps: [
        {
          step: "01",
          title: "Apply For 14+ Nights",
          detail: "Let the overnight clinical barrier build smoothly without irritation.",
        },
        {
          step: "02",
          title: "Test Any Shirt Color",
          detail: "Wear light grays, blues, and linens through your busiest days.",
        },
        {
          step: "03",
          title: "Full Refund In 48 Hours",
          detail: "Not 100% thrilled? One short email to care@aeraclinical.example settles it.",
        },
      ],
      ctaLabel: "Try Aera Risk-Free",
      ctaHref: "#offer-box",
      supportNote: "97.4% of first-time customers keep their system · Zero hidden contracts",
    },
    faq: {
      eyebrow: "QUESTIONS ANSWERED",
      headline: "Everything to know before your first dry week",
      subheadline:
        "Clear answers on sensitive skin safety, nighttime routine timing, clothing transfer, and our 100% Dry-Guarantee.",
      items: [
        {
          id: "aq1",
          category: "Routine",
          question: "Why do I apply the clinical activator at night instead of morning?",
          answer:
            "Sweat glands naturally slow down while you sleep. Applying Aera to clean, dry skin before bed lets the buffered micro-barrier settle gently inside the pore without getting washed away by morning sweat.",
        },
        {
          id: "aq2",
          category: "Skin",
          question: "Is Aera safe for sensitive skin or freshly shaved underarms?",
          answer:
            "Yes. Our formula buffers the clinical active with soothing niacinamide, bisabolol, and aloe so it never stings like raw alcohol roll-ons. If you shave, simply wait 12 hours before applying.",
        },
        {
          id: "aq3",
          category: "Clothes",
          question: "Will it leave white streaks or yellow stains on my shirts?",
          answer:
            "No. Because the overnight activator absorbs cleanly in under 45 seconds and the daytime stick uses a clear matte dry-touch base, dark fabrics stay streak-free and white shirts resist yellowing.",
        },
        {
          id: "aq4",
          category: "Offer",
          question: "How does the scratch-card discount and bonus gift work?",
          answer:
            "Once you scratch the offer card at the top of the page, code DRY40 automatically unlocks reduced bundle pricing inside the kit selector. Multi-month kits also include the complimentary bonus gift you flip.",
        },
        {
          id: "aq5",
          category: "Guarantee",
          question: "What does the 100% Dry-Guarantee cover?",
          answer:
            "Every order is protected for 60 days from delivery. If Aera doesn't keep you noticeably drier and more confident, reply to your order email and we refund 100% of your purchase.",
        },
      ],
      bottomPrompt: "Ready to lock in your mystery discount?",
      ctaLabel: "Claim Unlocked Bundle",
      ctaHref: "#offer-box",
    },
    sticky: {
      productName: "Aera Clinical System",
      selectedPlanLabel: "3-Month Complete System",
      rating: "4.9 (19,420+)",
      priceFormatted: "$63.00",
      compareAtFormatted: "$114.00",
      savingsBadge: "Save 45%",
      guaranteeMicro: "100% Dry-Guarantee · Free Shipping",
      ctaLabel: "Claim Offer",
      ctaHref: "#offer-box",
    },
    footerDisclaimer:
      "*Synthetic EcommerceUI demo storefront for educational and component preview purposes. Individual perspiration control results vary.",
    footerCopyright: "Aera Clinical · Synthetic EcommerceUI Demo Template",
  },
  "pt-BR": {
    currency: "BRL",
    brandName: "Aera Clinical",
    brandTagline: "Controle Clinico de Suor Testado",
    navLinks: [
      { label: "Raspadinha", href: "#scratch-stage" },
      { label: "Escolher Kit", href: "#offer-box" },
      { label: "Como Funciona", href: "#how-it-works" },
      { label: "Resultados", href: "#confidence-timeline" },
      { label: "Avaliacoes", href: "#verified-reviews" },
      { label: "Duvidas", href: "#faq" },
    ],
    navCtaLabel: "Liberar Oferta",
    promo: {
      eyebrow: "OFERTA MISTERIOSA",
      message: "Raspe abaixo para liberar ate 45% OFF + Mini de Viagem Gratis",
      codeLabel: "Cupom",
      code: "DRY40",
      copiedLabel: "Copiado",
      timerLabel: "Expira em",
      initialSeconds: 4725,
      ctaLabel: "Raspar Agora",
      ctaHref: "#scratch-stage",
    },
    ratingScore: 4.9,
    ratingSummary: "4,9 de 5 · 19.420+ avaliacoes verificadas",
    heroHeadline: "Raspe Para Liberar Ate 45% OFF + Mini de Viagem Gratis",
    heroSubheadline:
      "Conheca o Sistema Clinico Antitranspirante Diario Aera: protecao dermatologicamente testada que mantem axilas e rotina intensa secas por ate 72h sem manchas brancas.",
    heroProofItems: [
      "Dermatologicamente testado para pele sensivel",
      "Barreira clinica de 72 horas contra suor",
      "Garantia 100% Pele Seca ou reembolso total",
    ],
    scratchPanelTitle: "Passo 1: Raspe Seu Cartao de Desconto",
    scratchPanelHint: "Arraste sobre o cartao ou toque uma vez para revelar seu desconto exclusivo.",
    scratchCoverLabel: "Raspe ou Toque Para Revelar Seu Desconto",
    scratchRewardTitle: "40% OFF + Mini de Viagem Liberados",
    scratchRewardDescription:
      "Cupom DRY40 aplicado automaticamente aos kits abaixo.",
    scratchCode: "DRY40",
    scratchLockedBadge: "ATE 45%",
    scratchCopyLabel: "Copiar cupom",
    scratchCopiedLabel: "Copiado",
    scratchLockedStatus: "Raspe o cartao acima para aplicar ate 45% de desconto nos kits abaixo.",
    scratchUnlockedStatus: "Desconto misterioso ativo — precos reduzidos aplicados em todos os kits.",
    scratchQuickUnlockLabel: "Revelar e Aplicar Cupom",
    prizeDeckHeading: "Passo 2: Vire 1 Carta Bonus Para Ganhar Seu Brinde",
    prizeDeckSub: "Cada carta virada guarda um brinde clinico exclusivo para kits de 3 e 6 meses.",
    prizeDeckAriaLabel: "Cartas misteriosas de brinde",
    prizes: [
      {
        id: "travel-mini",
        cardLabel: "Carta Bonus 1",
        faceDownLabel: "Carta Bonus 1 virada para baixo, toque para revelar o brinde",
        title: "Mini de Viagem",
        status: "Brinde Liberado",
        giftTag: "Mini de Viagem Gratis",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Mini antitranspirante de viagem Aera",
      },
      {
        id: "prep-wipes",
        cardLabel: "Carta Bonus 2",
        faceDownLabel: "Carta Bonus 2 virada para baixo, toque para revelar o brinde",
        title: "15 Lencos Secos",
        status: "Brinde Liberado",
        giftTag: "Pacote 15 Lencos Antissuor Gratis",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Pacote de lencos secos Aera",
      },
      {
        id: "exfoliating-wash",
        cardLabel: "Carta Bonus 3",
        faceDownLabel: "Carta Bonus 3 virada para baixo, toque para revelar o brinde",
        title: "Sabonete Prep Mini",
        status: "Brinde Liberado",
        giftTag: "Mini Sabonete Preparador Gratis",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Mini sabonete preparador Aera",
      },
    ],
    buyBoxTitle: "Sistema Clinico Antitranspirante Diario Aera",
    buyBoxSubtitle:
      "Locao noturna clinica + bastao toque seco diurno com niacinamida calmante e eucalipto suave.",
    mediaSlides: [
      {
        id: "starter-kit",
        label: "Sistema Completo",
        caption: "Ativador noturno clinico + bastao toque seco matinal",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Sistema completo antitranspirante Aera",
      },
      {
        id: "texture",
        label: "Zero Manchas",
        caption: "Acabamento matte seco sem marcas brancas em camisetas escuras",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Textura matte sem residuos Aera",
      },
      {
        id: "clinical",
        label: "Formula Clinica",
        caption: "Ativo tamponado com niacinamida calmante para uso diario",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Formula dermatologica Aera",
      },
      {
        id: "travel-bonus",
        label: "Mini Gratis",
        caption: "Versao de bolso inclusa nos kits de 3 e 6 meses",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Brinde mini de viagem Aera",
      },
    ],
    tiers: [
      {
        id: "kit-1",
        title: "Kit Inicial 1 Mes",
        subtitle: "1 Sistema · 30 dias",
        quantity: 1,
        servings: 30,
        standardPriceCents: 17900,
        unlockedPriceCents: 12900,
        compareAtCents: 21900,
        includesGift: false,
      },
      {
        id: "kit-3",
        title: "Sistema Completo 3 Meses",
        subtitle: "3 Sistemas · 90 dias",
        quantity: 3,
        servings: 90,
        standardPriceCents: 41900,
        unlockedPriceCents: 31400,
        compareAtCents: 56900,
        badge: "Mais Popular",
        defaultSelected: true,
        includesGift: true,
      },
      {
        id: "kit-6",
        title: "Reserva Seca 6 Meses",
        subtitle: "6 Sistemas · 180 dias",
        quantity: 6,
        servings: 180,
        standardPriceCents: 73900,
        unlockedPriceCents: 55900,
        compareAtCents: 101900,
        badge: "Melhor Valor",
        includesGift: true,
      },
    ],
    subscribeDiscountPct: 10,
    subscribeLabel: "Assinar Refil e Ganhar +10% OFF",
    subscribeSub: "Pule entregas ou cancele em 1 clique quando quiser",
    ctaLabel: "Garantir Kit Com Desconto",
    ctaAddedLabel: "Adicionado a Sacola",
    assurances: [
      "Garantia 100% Pele Seca (60 Dias)",
      "Frete Rastreado Gratis",
      "Testado Por Dermatologistas",
    ],
    dispatchNote: "Despacho em ate 24h uteis · Embalagem discreta sem identificacao externa",
    howItWorksTitle: "Como o Sistema Aera Controla o Suor Antes de Comecar",
    howItWorksSub:
      "Tres passos simples alinhados ao ciclo noturno natural das glandulas sudoriparas.",
    howSteps: [
      {
        step: "01",
        title: "Aplique Antes de Dormir",
        description:
          "Use uma pequena camada na pele seca a noite, quando as glandulas estao em repouso.",
        caption: "Preparo Noturno · 15 Segundos",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Passo 1 aplicacao noturna",
      },
      {
        step: "02",
        title: "Microbarreira Durante o Sono",
        description:
          "Ativos clinicos tamponados acalmam os poros enquanto a niacinamida protege a pele.",
        caption: "Bloqueio Clinico Noturno",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Passo 2 microbarreira noturna",
      },
      {
        step: "03",
        title: "Dia Inteiro Seco Sob Calor",
        description:
          "Acorde protegido para reunioes, transporte e dias quentes sem marcas na camisa.",
        caption: "Confianca Seca Por 72h",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Passo 3 confianca seca o dia todo",
      },
    ],
    timelineTitle: "Sua Linha do Tempo de Confianca em 30 Dias",
    timelineSub:
      "Arraste o comparador para ver a evolucao da umidade diaria com o uso noturno continuo de Aera.",
    beforeLabel: "Dia 1 Inicial",
    afterLabel: "Dia 30 Com Aera",
    beforeAfterAriaLabel: "Comparar dia 1 e dia 30 de uso clinico",
    timelineMilestones: [
      {
        stage: "NOITES 1–3",
        metric: "68% Menos Umidade",
        headline: "Alivio perceptivel ja nas primeiras manhas",
        detail:
          "Trajetos e reunioes visivelmente mais secos desde os primeiros dias, sem ardencia.",
      },
      {
        stage: "SEMANA 2",
        metric: "91% Dias Sem Marcas",
        headline: "Picos de suor por estresse sob controle",
        detail:
          "A aplicacao consistente consolida a barreira mesmo em dias de pressao e calor.",
      },
      {
        stage: "DIA 30+",
        metric: "96% Usam Qualquer Cor",
        headline: "Camisas claras de volta ao guarda-roupa",
        detail:
          "A manutencao cai para 2 a 3 noites por semana mantendo frescor continuo.",
      },
    ],
    timelineCtaLabel: "Garantir Meu Desconto Liberado",
    reviewsHeadline: "Alivio Real Para 19.420+ Clientes Verificados",
    reviewsAverage: 4.9,
    reviewsCountLabel: "Baseado em 19.420 compras verificadas",
    reviewsRecommendLabel: "97% recomendariam Aera para um amigo",
    reviewsAllLabel: "Todas",
    reviewsBreakdown: [
      { stars: 5, pct: 90 },
      { stars: 4, pct: 7 },
      { stars: 3, pct: 2 },
      { stars: 2, pct: 1 },
      { stars: 1, pct: 0 },
    ],
    reviews: [
      {
        id: "ar1",
        author: "Henrique M.",
        location: "Sao Paulo, SP",
        rating: 5,
        outcomeTag: "Trabalho",
        title: "Usei camisa azul clara numa apresentacao sem me preocupar",
        body: "Durante anos so comprava camisetas pretas. Na quarta noite com Aera passei o evento inteiro seco e tranquilo.",
        dateLabel: "ha 3 dias",
        verifiedLabel: "Compra Verificada",
        purchasedTier: "Sistema Completo 3 Meses",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Foto de avaliacao verificada",
      },
      {
        id: "ar2",
        author: "Beatriz K.",
        location: "Recife, PE",
        rating: 5,
        outcomeTag: "Pele Sensivel",
        title: "Forca clinica sem coceira nem vermelhidao",
        body: "Antitranspirantes fortes de farmacia sempre irritavam minha pele. A base com niacinamida e suave e aguenta calor de 35 graus.",
        dateLabel: "ha 1 semana",
        verifiedLabel: "Compra Verificada",
        purchasedTier: "Sistema Completo 3 Meses",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Foto de avaliacao pele sensivel",
      },
      {
        id: "ar3",
        author: "Thiago P.",
        location: "Rio de Janeiro, RJ",
        rating: 5,
        outcomeTag: "Rotina Urbana",
        title: "O mini de viagem da raspadinha virou item fixo na mochila",
        body: "Zero manchas amarelas em camisetas brancas e o kit de 3 meses durou quase quatro meses comigo.",
        dateLabel: "ha 2 semanas",
        verifiedLabel: "Compra Verificada",
        purchasedTier: "Reserva Seca 6 Meses",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Foto de avaliacao rotina urbana",
      },
    ],
    guarantee: {
      sealDays: "100%",
      sealSub: "GARANTIA SECA",
      eyebrow: "PROMESSA CLINICA SEM RISCO",
      headline: "Fique visivelmente mais seco por 60 dias — ou devolvemos 100%.",
      body: "Teste o sistema Aera no calor, no trabalho e na academia. Se voce nao notar diferenca real em ate 60 dias, envie um unico e-mail para receber reembolso integral sem burocracia.",
      steps: [
        { step: "01", title: "Use Por 14+ Noites", detail: "Construa a barreira noturna sem irritar a pele." },
        { step: "02", title: "Teste Qualquer Camisa", detail: "Use tecidos claros nos dias mais corridos." },
        { step: "03", title: "Reembolso em 48h", detail: "Um e-mail para care@aeraclinical.example resolve rapido." },
      ],
      ctaLabel: "Testar Aera Sem Risco",
      ctaHref: "#offer-box",
      supportNote: "97,4% dos clientes mantem o sistema · Sem contratos ocultos",
    },
    faq: {
      eyebrow: "DUVIDAS FREQUENTES",
      headline: "Tudo o que saber antes da sua primeira semana seca",
      subheadline: "Respostas diretas sobre pele sensivel, aplicacao noturna, roupas e garantia.",
      items: [
        {
          id: "aq1",
          category: "Rotina",
          question: "Por que aplicar o ativador clinico a noite em vez de pela manha?",
          answer:
            "As glandulas sudoriparas desaceleram naturalmente durante o sono, permitindo que a microbarreira se forme com eficiencia sem ser lavada pelo suor diurno.",
        },
        {
          id: "aq2",
          category: "Pele",
          question: "Posso usar em pele sensivel ou apos depilacao?",
          answer:
            "Sim. A formula tamponada combina niacinamida e bisabolol calmante. Apos depilacao, aguarde apenas 12 horas antes de aplicar.",
        },
        {
          id: "aq3",
          category: "Roupas",
          question: "Deixa marcas brancas ou manchas amarelas nas camisetas?",
          answer:
            "Nao. O ativador absorve em menos de 45 segundos e o bastao diurno tem base seca transparente que preserva tecidos escuros e brancos.",
        },
        {
          id: "aq4",
          category: "Oferta",
          question: "Como funciona o desconto da raspadinha e o brinde?",
          answer:
            "Ao raspar o cartao no topo da pagina, o cupom DRY40 aplica o desconto automaticamente no seletor de kits, somado ao brinde virado nos kits de 3 e 6 meses.",
        },
      ],
      bottomPrompt: "Pronto para garantir seu desconto misterioso?",
      ctaLabel: "Escolher Kit Com Desconto",
      ctaHref: "#offer-box",
    },
    sticky: {
      productName: "Aera Clinical System",
      selectedPlanLabel: "Sistema Completo 3 Meses",
      rating: "4,9 (19.420+)",
      priceFormatted: "R$ 314,00",
      compareAtFormatted: "R$ 569,00",
      savingsBadge: "Economize 45%",
      guaranteeMicro: "Garantia 100% Seca · Frete Gratis",
      ctaLabel: "Garantir Oferta",
      ctaHref: "#offer-box",
    },
    footerDisclaimer:
      "*Loja demonstrativa sintetica EcommerceUI para preview de componentes. Resultados individuais variam.",
    footerCopyright: "Aera Clinical · Template Demo EcommerceUI",
  },
  es: {
    currency: "EUR",
    brandName: "Aera Clinical",
    brandTagline: "Control Clinico Del Sudor Testado",
    navLinks: [
      { label: "Rasca y Gana", href: "#scratch-stage" },
      { label: "Elegir Pack", href: "#offer-box" },
      { label: "Como Funciona", href: "#how-it-works" },
      { label: "Resultados", href: "#confidence-timeline" },
      { label: "Resenas", href: "#verified-reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Desbloquear Oferta",
    promo: {
      eyebrow: "OFERTA MISTERIOSA",
      message: "Rasca abajo para desbloquear hasta 45% DTO + Mini de Viaje Gratis",
      codeLabel: "Codigo",
      code: "DRY40",
      copiedLabel: "Copiado",
      timerLabel: "Termina en",
      initialSeconds: 4725,
      ctaLabel: "Rascar Ahora",
      ctaHref: "#scratch-stage",
    },
    ratingScore: 4.9,
    ratingSummary: "4,9 de 5 · 19.420+ resenas verificadas",
    heroHeadline: "Rasca y Desbloquea Hasta 45% DTO + Mini de Viaje Gratis",
    heroSubheadline:
      "Descubre el Sistema Clinico Antitranspirante Diario Aera: proteccion testada dermatologicamente para mantener axilas y dias de presion completamente secos sin manchas blancas.",
    heroProofItems: [
      "Testado dermatologicamente en piel sensible",
      "Barrera clinica de 72 horas contra el sudor",
      "Garantia 100% Seco o reembolso completo",
    ],
    scratchPanelTitle: "Paso 1: Rasca Tu Tarjeta de Oferta Misteriosa",
    scratchPanelHint: "Desliza sobre la lamina o toca una vez para revelar tu descuento privado.",
    scratchCoverLabel: "Rasca o Toca Para Revelar Tu Descuento",
    scratchRewardTitle: "40% DTO + Mini de Viaje Desbloqueados",
    scratchRewardDescription:
      "Codigo DRY40 aplicado automaticamente a tu pack abajo.",
    scratchCode: "DRY40",
    scratchLockedBadge: "HASTA 45%",
    scratchCopyLabel: "Copiar codigo",
    scratchCopiedLabel: "Copiado",
    scratchLockedStatus: "Rasca la tarjeta de arriba para aplicar hasta 45% de descuento en tu pack.",
    scratchUnlockedStatus: "Descuento misterioso activo — precios rebajados aplicados en cada pack.",
    scratchQuickUnlockLabel: "Revelar y Aplicar Codigo",
    prizeDeckHeading: "Paso 2: Voltea 1 Carta Extra Para Anadir Tu Regalo",
    prizeDeckSub: "Cada carta boca abajo esconde un extra clinico gratuito para packs multimensuales.",
    prizeDeckAriaLabel: "Cartas misteriosas de regalo",
    prizes: [
      {
        id: "travel-mini",
        cardLabel: "Carta Extra 1",
        faceDownLabel: "Carta Extra 1 boca abajo, toca para revelar tu regalo",
        title: "Mini de Viaje",
        status: "Regalo Ganado",
        giftTag: "Mini de Viaje Gratis",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Mini antitranspirante de viaje Aera",
      },
      {
        id: "prep-wipes",
        cardLabel: "Carta Extra 2",
        faceDownLabel: "Carta Extra 2 boca abajo, toca para revelar tu regalo",
        title: "15 Toallitas Secas",
        status: "Regalo Ganado",
        giftTag: "Pack 15 Toallitas Secas Gratis",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Pack de toallitas secas Aera",
      },
      {
        id: "exfoliating-wash",
        cardLabel: "Carta Extra 3",
        faceDownLabel: "Carta Extra 3 boca abajo, toca para revelar tu regalo",
        title: "Gel Prep Mini",
        status: "Regalo Ganado",
        giftTag: "Mini Gel Preparador Gratis",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Mini gel preparador Aera",
      },
    ],
    buyBoxTitle: "Sistema Clinico Antitranspirante Diario Aera",
    buyBoxSubtitle:
      "Locion nocturna clinica + stick tacto seco diurno con niacinamida calmante y eucalipto.",
    mediaSlides: [
      {
        id: "starter-kit",
        label: "Sistema Completo",
        caption: "Activador nocturno clinico + stick tacto seco diurno",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Sistema completo antitranspirante Aera",
      },
      {
        id: "texture",
        label: "Cero Manchas",
        caption: "Acabado mate rapido sin marcas blancas en ropa oscura",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Textura mate sin residuos Aera",
      },
      {
        id: "clinical",
        label: "Formula Clinica",
        caption: "Activo tamponado al 15% con niacinamida calmante",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Formula clinica dermatologica Aera",
      },
      {
        id: "travel-bonus",
        label: "Mini Gratis",
        caption: "Formato cabina incluido en packs de 3 y 6 meses",
        src: "/placeholders/portrait-4x5.svg",
        thumbSrc: "/placeholders/square-1x1.svg",
        alt: "Regalo mini de viaje Aera",
      },
    ],
    tiers: [
      {
        id: "kit-1",
        title: "Pack Inicial 1 Mes",
        subtitle: "1 Sistema · 30 dias",
        quantity: 1,
        servings: 30,
        standardPriceCents: 3400,
        unlockedPriceCents: 2400,
        compareAtCents: 4100,
        includesGift: false,
      },
      {
        id: "kit-3",
        title: "Sistema Completo 3 Meses",
        subtitle: "3 Sistemas · 90 dias",
        quantity: 3,
        servings: 90,
        standardPriceCents: 7800,
        unlockedPriceCents: 5800,
        compareAtCents: 10600,
        badge: "Mas Popular",
        defaultSelected: true,
        includesGift: true,
      },
      {
        id: "kit-6",
        title: "Reserva Seca 6 Meses",
        subtitle: "6 Sistemas · 180 dias",
        quantity: 6,
        servings: 180,
        standardPriceCents: 13800,
        unlockedPriceCents: 10400,
        compareAtCents: 18900,
        badge: "Mejor Valor",
        includesGift: true,
      },
    ],
    subscribeDiscountPct: 10,
    subscribeLabel: "Suscribete y Anade +10% DTO",
    subscribeSub: "Salta envios o cancela en 1 clic cuando quieras",
    ctaLabel: "Reclamar Pack Desbloqueado",
    ctaAddedLabel: "Anadido a Tu Bolsa",
    assurances: [
      "Garantia 100% Seco (60 Dias)",
      "Envio Rastreado Gratis",
      "Testado Dermatologicamente",
    ],
    dispatchNote: "Envio en 24h laborables · Caja discreta sin logotipos externos",
    howItWorksTitle: "Como El Sistema Aera Frena El Sudor Antes De Empezar",
    howItWorksSub:
      "Tres pasos rapidos disenados alrededor del ciclo nocturno natural de tu piel.",
    howSteps: [
      {
        step: "01",
        title: "Aplica Antes De Dormir",
        description:
          "Extiende una pequena cantidad sobre piel seca por la noche cuando las glandulas descansan.",
        caption: "Rutina Nocturna · 15 Segundos",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Paso 1 aplicacion nocturna",
      },
      {
        step: "02",
        title: "Microbarrera Durante La Noche",
        description:
          "El activo clinico tamponado calma los poros mientras la niacinamida cuida la barrera cutanea.",
        caption: "Bloqueo Clinico Nocturno",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Paso 2 microbarrera nocturna",
      },
      {
        step: "03",
        title: "Seco Todo El Dia Sin Estres",
        description:
          "Despierta protegido para reuniones, viajes y calor sin cercos en tus camisas.",
        caption: "Confianza Seca 72 Horas",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Paso 3 confianza seca todo el dia",
      },
    ],
    timelineTitle: "Tu Linea De Confianza En 30 Dias",
    timelineSub:
      "Desliza el comparador para contrastar la humedad habitual con 30 dias de noches clinicas Aera.",
    beforeLabel: "Dia 1 Inicial",
    afterLabel: "Dia 30 Con Aera",
    beforeAfterAriaLabel: "Comparar dia 1 y dia 30 de proteccion clinica",
    timelineMilestones: [
      {
        stage: "NOCHES 1–3",
        metric: "68% Menos Humedad",
        headline: "Alivio notable desde las primeras mananas",
        detail:
          "Trayectos y reuniones mucho mas secos desde el inicio, sin escozor ni residuos.",
      },
      {
        stage: "SEMANA 2",
        metric: "91% Dias Sin Cercos",
        headline: "Picos por estres bajo control",
        detail:
          "La constancia nocturna crea una barrera fiable incluso bajo presion laboral.",
      },
      {
        stage: "DIA 30+",
        metric: "96% Visten Cualquier Color",
        headline: "Camisas grises y claras de vuelta",
        detail:
          "El mantenimiento baja a 2 o 3 noches por semana manteniendo frescura diaria.",
      },
    ],
    timelineCtaLabel: "Asegurar Mi Descuento Desbloqueado",
    reviewsHeadline: "Alivio Real Para 19.420+ Clientes Verificados",
    reviewsAverage: 4.9,
    reviewsCountLabel: "Basado en 19.420 compradores verificados",
    reviewsRecommendLabel: "97% recomendaria Aera a un amigo",
    reviewsAllLabel: "Todas",
    reviewsBreakdown: [
      { stars: 5, pct: 90 },
      { stars: 4, pct: 7 },
      { stars: 3, pct: 2 },
      { stars: 2, pct: 1 },
      { stars: 1, pct: 0 },
    ],
    reviews: [
      {
        id: "ar1",
        author: "Javier M.",
        location: "Madrid",
        rating: 5,
        outcomeTag: "Trabajo",
        title: "Lleve camisa azul celeste a una ponencia sin preocuparme",
        body: "Durante anos solo usaba negro. En la cuarta noche con Aera pase toda la conferencia seco y comodo.",
        dateLabel: "hace 3 dias",
        verifiedLabel: "Compra Verificada",
        purchasedTier: "Sistema Completo 3 Meses",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Foto de resena verificada",
      },
      {
        id: "ar2",
        author: "Lucia K.",
        location: "Sevilla",
        rating: 5,
        outcomeTag: "Piel Sensible",
        title: "Eficacia clinica sin irritacion ni picor",
        body: "Los roll-on fuertes de farmacia siempre me irritaban. La base con niacinamida es suavicima y aguanta el calor de verano.",
        dateLabel: "hace 1 semana",
        verifiedLabel: "Compra Verificada",
        purchasedTier: "Sistema Completo 3 Meses",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Foto de resena piel sensible",
      },
      {
        id: "ar3",
        author: "Carlos P.",
        location: "Barcelona",
        rating: 5,
        outcomeTag: "Dia a Dia",
        title: "El mini de viaje del rasca va siempre en mi mochila",
        body: "Cero manchas amarillas en camisetas blancas y el pack de 3 meses me duro casi cuatro meses.",
        dateLabel: "hace 2 semanas",
        verifiedLabel: "Compra Verificada",
        purchasedTier: "Reserva Seca 6 Meses",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Foto de resena diaria",
      },
    ],
    guarantee: {
      sealDays: "100%",
      sealSub: "GARANTIA SECA",
      eyebrow: "PROMESA CLINICA SIN RIESGO",
      headline: "Mantente visiblemente mas seco 60 dias — o te devolvemos el 100%.",
      body: "Pon a prueba Aera en dias de calor, reuniones y entrenamientos. Si no notas una mejora clara en 60 dias, escribenos una sola vez y te reembolsamos el 100% sin trabas.",
      steps: [
        { step: "01", title: "Aplica 14+ Noches", detail: "Construye la barrera clinica nocturna sin irritacion." },
        { step: "02", title: "Prueba Cualquier Camisa", detail: "Vuelve a vestir tonos claros con tranquilidad." },
        { step: "03", title: "Reembolso En 48h", detail: "Un correo a care@aeraclinical.example lo resuelve." },
      ],
      ctaLabel: "Probar Aera Sin Riesgo",
      ctaHref: "#offer-box",
      supportNote: "El 97,4% de clientes mantiene su sistema · Sin permanencias",
    },
    faq: {
      eyebrow: "PREGUNTAS FRECUENTES",
      headline: "Todo lo que conviene saber antes de tu primera semana seca",
      subheadline: "Respuestas claras sobre piel sensible, rutina nocturna, ropa y garantia.",
      items: [
        {
          id: "aq1",
          category: "Rutina",
          question: "Por que se aplica el activador clinico por la noche?",
          answer:
            "Las glandulas sudoriparas descansan mientras duermes, permitiendo que la microbarrera se asiente con suavidad sin diluirse por el sudor matinal.",
        },
        {
          id: "aq2",
          category: "Piel",
          question: "Es apto para piel sensible o tras depilarse?",
          answer:
            "Si. Nuestra formula tamponada incorpora niacinamida y bisabolol calmante. Tras depilarte, espera solo 12 horas antes de aplicarlo.",
        },
        {
          id: "aq3",
          category: "Ropa",
          question: "Deja cercos blancos o manchas amarillas en la ropa?",
          answer:
            "No. El activador nocturno se absorbe en menos de 45 segundos y el stick diurno tiene base mate transparente que protege prendas oscuras y blancas.",
        },
        {
          id: "aq4",
          category: "Oferta",
          question: "Como funciona el descuento del rasca y el regalo extra?",
          answer:
            "Al rascar la tarjeta superior, el codigo DRY40 aplica automaticamente el precio rebajado en el selector, junto con el regalo volteado en packs de 3 y 6 meses.",
        },
      ],
      bottomPrompt: "Listo para bloquear tu descuento misterioso?",
      ctaLabel: "Elegir Pack Desbloqueado",
      ctaHref: "#offer-box",
    },
    sticky: {
      productName: "Aera Clinical System",
      selectedPlanLabel: "Sistema Completo 3 Meses",
      rating: "4,9 (19.420+)",
      priceFormatted: "58,00€",
      compareAtFormatted: "106,00€",
      savingsBadge: "Ahorra 45%",
      guaranteeMicro: "Garantia 100% Seco · Envio Gratis",
      ctaLabel: "Reclamar Oferta",
      ctaHref: "#offer-box",
    },
    footerDisclaimer:
      "*Tienda demostrativa sintetica de EcommerceUI para previsualizacion de componentes. Los resultados individuales varian.",
    footerCopyright: "Aera Clinical · Plantilla Demo EcommerceUI",
  },
};

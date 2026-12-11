import type { TierOption } from "../../../selectors/tier-selector";

export type StarterKitLocale = "en" | "pt-BR" | "es";

export interface StarterKitSlide {
  id: string;
  label: string;
  caption: string;
  src: string;
  thumbSrc: string;
  alt: string;
}

export interface StarterKitFlavor {
  id: string;
  name: string;
  tastingNote: string;
}

export interface StarterKitGiftSpec {
  key: string;
  minBags: number;
  label: string;
  shortMilestone: string;
  description: string;
  valueCents: number;
  unlockedStatus: string;
  lockedStatus: string;
  unlockedEligibility: string;
  lockedEligibility: string;
  valueNoteUnlocked: string;
  valueNoteLocked: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StarterKitInsideItem {
  id: string;
  name: string;
  detail: string;
  retailCents: number;
  isFreeGift: boolean;
  includedTag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StarterKitMacro {
  value: string;
  label: string;
}

export interface StarterKitIngredient {
  number: string;
  name: string;
  source: string;
}

export interface StarterKitCleanCheck {
  label: string;
  usValue: string;
  otherValue: string;
}

export interface StarterKitReview {
  id: string;
  author: string;
  location: string;
  verifiedLabel: string;
  flavorTag: string;
  rating: number;
  title: string;
  body: string;
  avatarSrc: string;
}

export interface StarterKitFaq {
  id: string;
  question: string;
  answer: string;
}

export interface StarterKitOffer01Data {
  currency: "USD" | "BRL" | "EUR";
  banner: {
    tag: string;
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
    headline: string;
    subheadline: string;
    gallery: StarterKitSlide[];
    flavorLabel: string;
    flavors: StarterKitFlavor[];
    milestoneAriaLabel: string;
    milestoneCompleteLabel: string;
    milestoneUpcomingLabel: string;
    giftHintAllUnlocked: string;
    giftHintPartialPrefix: string;
    giftEyebrow: string;
    giftDismissLabel: string;
    giftCloseLabel: string;
    giftDetailsLabel: string;
    valueSuffix: string;
    gifts: StarterKitGiftSpec[];
    tiers: TierOption[];
    subscribeDiscountPct: number;
    assurances: string[];
    addedToastPrefix: string;
  };
  whatsInside: {
    headline: string;
    subheadline: string;
    freeBadge: string;
    items: StarterKitInsideItem[];
    totalValueLabel: string;
    todayPriceLabel: string;
    ctaLabel: string;
  };
  ingredientsSection: {
    headline: string;
    subheadline: string;
    macros: StarterKitMacro[];
    ingredientsTitle: string;
    ingredients: StarterKitIngredient[];
    imageSrc: string;
    imageAlt: string;
    neverTitle: string;
    usColLabel: string;
    otherColLabel: string;
    cleanChecks: StarterKitCleanCheck[];
  };
  reviews: {
    headline: string;
    summaryScore: number;
    summarySrLabel: string;
    summaryCount: string;
    items: StarterKitReview[];
  };
  guarantee: {
    sealNumber: string;
    sealUnit: string;
    headline: string;
    body: string;
    ctaLabel: string;
    note: string;
  };
  faq: {
    headline: string;
    subheadline: string;
    items: StarterKitFaq[];
  };
  stickyBar: {
    productName: string;
    ctaLabel: string;
    giftsUnlockedSuffix: string;
    note: string;
  };
  footerDisclaimer: string;
  footerCopyright: string;
}

export const STARTER_KIT_OFFER_01_DEMO: Record<
  StarterKitLocale,
  StarterKitOffer01Data
> = {
  en: {
    currency: "USD",
    banner: {
      tag: "STARTER KIT OFFER",
      message: "Unlock up to 3 free kitchen tools & express shipping with your first Solis bundle",
      ctaLabel: "Build My Kit",
    },
    brandName: "Solis Nutrition",
    brandTagline: "5-Ingredient Organic Plant Protein",
    navLinks: [
      { label: "What's Inside", href: "#whats-inside" },
      { label: "5 Ingredients", href: "#ingredients" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Claim Starter Kit",
    hero: {
      ratingScore: 4.9,
      ratingCount: "(6,420)",
      ratingSrLabel: "Rated 4.9 out of 5 from 6,420 verified reviews",
      headline: "The 5-Ingredient Organic Plant Protein Starter Kit",
      subheadline:
        "20g complete plant protein, 0g added sugar, and silky mixability — bundled with our stainless shaker, handheld frother, and recipe guide.",
      gallery: [
        {
          id: "bundle",
          label: "Full Kit",
          caption: "Complete Solis Starter Kit with pouch, stainless shaker, steel frother, and digital guide.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Solis Plant Protein Starter Kit full bundle spread",
        },
        {
          id: "pouch",
          label: "Protein Pouch",
          caption: "20 full scoops of USDA organic pea, pumpkin seed, and chia protein.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Solis organic plant protein pouch front view",
        },
        {
          id: "tools",
          label: "Free Tools",
          caption: "Double-wall brushed stainless shaker + high-torque steel frother.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Stainless steel shaker bottle and handheld frother",
        },
        {
          id: "label",
          label: "5 Ingredients",
          caption: "Zero gums, zero stevia aftertaste, zero seed oils or synthetic thickeners.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Clean 5-ingredient nutrition label close-up",
        },
      ],
      flavorLabel: "1. Choose your flavor",
      flavors: [
        {
          id: "vanilla-bean",
          name: "Vanilla Bean",
          tastingNote: "Madagascar organic vanilla bean — smooth, light bakery finish with zero chalkiness.",
        },
        {
          id: "dutch-chocolate",
          name: "Dutch Chocolate",
          tastingNote: "Single-origin alkalized cacao — rich dark cocoa that blends effortlessly in cold milk.",
        },
        {
          id: "matcha-ceremonial",
          name: "Matcha Ceremonial",
          tastingNote: "Shade-grown ceremonial green tea — clean earthy notes with gentle natural L-theanine.",
        },
        {
          id: "unflavored",
          name: "Unflavored",
          tastingNote: "Pure 3-ingredient organic protein base — zero sweetener for smoothies, oats, or baking.",
        },
      ],
      milestoneAriaLabel: "Starter kit free gift milestones",
      milestoneCompleteLabel: "Unlocked",
      milestoneUpcomingLabel: "Locked",
      giftHintAllUnlocked: "All 3 Starter Kit gifts unlocked — tap any tile to inspect details.",
      giftHintPartialPrefix: "Select 2 or 3 bags below to unlock all 3 free Starter Kit gifts.",
      giftEyebrow: "Starter Kit Bonus",
      giftDismissLabel: "Got it",
      giftCloseLabel: "Close bonus details",
      giftDetailsLabel: "Inspect bonus details",
      valueSuffix: "value",
      gifts: [
        {
          key: "stainless-shaker",
          minBags: 1,
          label: "Stainless Shaker",
          shortMilestone: "1+ Bag",
          description:
            "24oz double-wall brushed stainless steel shaker with silent mixing grate and leak-proof sport lid.",
          valueCents: 2800,
          unlockedStatus: "Unlocked",
          lockedStatus: "1+ bag",
          unlockedEligibility: "Included free with your Starter Kit.",
          lockedEligibility: "Add 1 bag to unlock this free gift.",
          valueNoteUnlocked: "Free in your kit",
          valueNoteLocked: "Unlocks at 1 bag",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Brushed stainless steel shaker bottle",
        },
        {
          key: "steel-frother",
          minBags: 2,
          label: "Steel Frother",
          shortMilestone: "2+ Bags",
          description:
            "USB-C rechargeable stainless steel handheld frother for cafe-smooth iced shakes in 15 seconds.",
          valueCents: 2400,
          unlockedStatus: "Unlocked",
          lockedStatus: "2+ bags",
          unlockedEligibility: "Included free with your 2+ bag bundle.",
          lockedEligibility: "Choose 2 or 3 bags below to unlock the Steel Frother.",
          valueNoteUnlocked: "Free in your kit",
          valueNoteLocked: "Unlocks at 2+ bags",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Stainless steel handheld milk and protein frother",
        },
        {
          key: "express-shipping",
          minBags: 3,
          label: "Express Shipping",
          shortMilestone: "3 Bags",
          description:
            "Priority 2-day tracked US delivery plus our 30-Day Clean Smoothie digital recipe guide.",
          valueCents: 1500,
          unlockedStatus: "Unlocked",
          lockedStatus: "3 bags",
          unlockedEligibility: "Priority Express Shipping unlocked free on your 3-bag kit.",
          lockedEligibility: "Choose the 3-Bag Starter Kit below to unlock free Express Shipping.",
          valueNoteUnlocked: "Free in your kit",
          valueNoteLocked: "Unlocks at 3 bags",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Express priority delivery and digital recipe guide",
        },
      ],
      tiers: [
        {
          id: "kit-1",
          title: "1-Bag Starter Kit",
          subtitle: "20 servings · Includes Free Shaker",
          quantity: 1,
          servings: 20,
          priceCents: 4995,
          compareAtCents: 7795,
          freeGiftLabel: "Includes Free Stainless Shaker + Recipe Guide",
        },
        {
          id: "kit-2",
          title: "2-Bag Duo Kit",
          subtitle: "40 servings · Shaker + Frother Free",
          quantity: 2,
          servings: 40,
          priceCents: 8990,
          compareAtCents: 15190,
          badge: "Most Popular",
          defaultSelected: true,
          freeGiftLabel: "Includes Free Shaker + Steel Frother + Recipe Guide",
        },
        {
          id: "kit-3",
          title: "3-Bag Ritual Kit",
          subtitle: "60 servings · All 3 Gifts Unlocked",
          quantity: 3,
          servings: 60,
          priceCents: 12485,
          compareAtCents: 21685,
          badge: "Best Value",
          freeGiftLabel: "Includes Free Shaker + Frother + Free Express Shipping",
        },
      ],
      subscribeDiscountPct: 15,
      assurances: [
        "30-day empty-bag taste guarantee",
        "USDA Organic & heavy-metal tested",
        "Skip or cancel anytime",
      ],
      addedToastPrefix: "Starter Kit added to bag",
    },
    whatsInside: {
      headline: "What's inside your Starter Kit",
      subheadline:
        "Everything you need to blend a creamy, clean-label shake in 15 seconds — with zero plastic shakers or chalky clumps.",
      freeBadge: "FREE",
      items: [
        {
          id: "inside-protein",
          name: "Organic 5-Ingredient Plant Protein",
          detail: "20 full scoops · 20g complete protein · 0g added sugar",
          retailCents: 5400,
          isFreeGift: false,
          includedTag: "INCLUDED",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Solis organic plant protein bag",
        },
        {
          id: "inside-shaker",
          name: "Brushed Stainless Shaker Bottle",
          detail: "24oz BPA-free insulated steel with quiet mixing grid",
          retailCents: 2800,
          isFreeGift: true,
          includedTag: "FREE",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Brushed stainless steel protein shaker",
        },
        {
          id: "inside-frother",
          name: "Rechargeable Steel Frother",
          detail: "High-RPM stainless whisk for lump-free cold shakes",
          retailCents: 2400,
          isFreeGift: true,
          includedTag: "FREE",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Steel handheld frother tool",
        },
        {
          id: "inside-recipes",
          name: "30-Day Clean Shake Recipe Guide",
          detail: "30 nutritionist-tested smoothies, iced lattes & overnight oats",
          retailCents: 1900,
          isFreeGift: true,
          includedTag: "FREE",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Clean smoothie recipe digital booklet",
        },
      ],
      totalValueLabel: "Total retail value",
      todayPriceLabel: "Your Starter Kit price today",
      ctaLabel: "Customize Your Starter Kit",
    },
    ingredientsSection: {
      headline: "5 recognizable organic ingredients. Nothing hidden.",
      subheadline:
        "Most plant proteins hide behind 18-line labels stuffed with gums, stevia extracts, and seed-oil creamers. We print every whole-food ingredient on the front.",
      macros: [
        { value: "20g", label: "Complete Protein" },
        { value: "1g", label: "Net Carbs" },
        { value: "0g", label: "Added Sugar" },
        { value: "5", label: "Whole Ingredients" },
      ],
      ingredientsTitle: "Exact 5-Ingredient Formula",
      ingredients: [
        {
          number: "01",
          name: "Organic Yellow Pea Protein",
          source: "North American water-extracted isolate — clean amino profile",
        },
        {
          number: "02",
          name: "Organic Pumpkin Seed Protein",
          source: "Cold-milled seeds for creamy texture and natural zinc",
        },
        {
          number: "03",
          name: "Organic Chia Seed Protein",
          source: "Smooth mouthfeel plus naturally occurring omega-3 fiber",
        },
        {
          number: "04",
          name: "Organic Flavoring (Vanilla / Cacao / Matcha)",
          source: "Real ground botanicals — never synthetic 'natural flavors'",
        },
        {
          number: "05",
          name: "Organic Monk Fruit Extract",
          source: "Pure fruit sweetness with zero stevia bitterness or sugar alcohols",
        },
      ],
      imageSrc: "/placeholders/landscape-4x3.svg",
      imageAlt: "Five whole organic plant ingredients arranged on stone surface",
      neverTitle: "What we never put in your scoop",
      usColLabel: "Solis",
      otherColLabel: "Typical Shake",
      cleanChecks: [
        {
          label: "No Gums or Thickeners (Xanthan / Guar)",
          usValue: "0mg gums",
          otherValue: "Uses 2–3 gums",
        },
        {
          label: "No Stevia Aftertaste or Erythritol",
          usValue: "Monk fruit only",
          otherValue: "Stevia / sucralose",
        },
        {
          label: "No Seed Oils or Creamer Fillers",
          usValue: "Zero oils",
          otherValue: "Sunflower oil",
        },
        {
          label: "Independent Heavy-Metal Lab Testing",
          usValue: "Every batch COA",
          otherValue: "Rarely disclosed",
        },
      ],
    },
    reviews: {
      headline: "Real buyers who ditched chalky plant shakes",
      summaryScore: 4.9,
      summarySrLabel: "Rated 4.9 out of 5 from 6,420 reviews",
      summaryCount: "6,420 verified Starter Kit reviews",
      items: [
        {
          id: "sk-rev-1",
          author: "Hannah R.",
          location: "Denver, CO",
          verifiedLabel: "Verified Buyer",
          flavorTag: "Vanilla Bean",
          rating: 5,
          title: "Actually tastes like real vanilla bean — zero bloat",
          body: "Every protein powder with xanthan gum wrecked my stomach. Five clean ingredients made an immediate difference, and the stainless shaker feels twice as sturdy as plastic ones.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "sk-rev-2",
          author: "Marcus P.",
          location: "Chicago, IL",
          verifiedLabel: "Verified Buyer",
          flavorTag: "Dutch Chocolate",
          rating: 5,
          title: "The handheld frother turns cold oat milk into a cafe mocha",
          body: "Grabbed the 2-Bag Duo Kit to unlock the steel frother. Ten seconds in cold oat milk and there are zero clumps — no stevia burn at the end either.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "sk-rev-3",
          author: "Nina S.",
          location: "San Diego, CA",
          verifiedLabel: "Verified Buyer",
          flavorTag: "Matcha Ceremonial",
          rating: 5,
          title: "Replaced my $7 morning iced matcha latte",
          body: "Smooth ceremonial flavor with 20g of clean protein before work. My 3-bag kit arrived in two days and the recipe guide gave me three new weekday breakfasts.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
      ],
    },
    guarantee: {
      sealNumber: "30",
      sealUnit: "DAY TASTE PROMISE",
      headline: "30-Day Empty-Bag Taste Guarantee",
      body: "Blend it with almond milk, water, or your morning espresso. If Solis isn't the cleanest, smoothest plant protein you have ever tasted, email us within 30 days for a full refund — and keep the free tools.",
      ctaLabel: "Try the Starter Kit Risk-Free",
      note: "Keep the stainless shaker even if you request a refund.",
    },
    faq: {
      headline: "Starter Kit questions",
      subheadline: "Everything about flavors, allergens, free tools, and refills.",
      items: [
        {
          id: "sk-faq-0",
          question: "Does it mix smoothly with just water and the stainless shaker?",
          answer:
            "Yes. Cold-milled pea, pumpkin seed, and chia proteins disperse quickly in cold water or plant milk. Using the included shaker grate or steel frother gives a creamy shake in 10–15 seconds.",
        },
        {
          id: "sk-faq-1",
          question: "Is Solis completely free of stevia, erythritol, and gums?",
          answer:
            "100%. We never use stevia leaf extract, sugar alcohols, xanthan gum, guar gum, or artificial flavoring. Flavored pouches use only pure organic monk fruit extract, and Unflavored has zero sweetener.",
        },
        {
          id: "sk-faq-2",
          question: "Can I swap flavors on future subscription deliveries?",
          answer:
            "Yes. You can switch between Vanilla Bean, Dutch Chocolate, Matcha Ceremonial, and Unflavored, delay a shipment, or cancel anytime with one click.",
        },
        {
          id: "sk-faq-3",
          question: "Are the free shaker and frother included automatically?",
          answer:
            "Yes — as soon as you pick your tier above, unlocked gifts automatically attach to your order at $0 with no coupon code needed.",
        },
        {
          id: "sk-faq-4",
          question: "Is it tested for heavy metals and certified organic?",
          answer:
            "Every production lot is USDA Organic certified and tested by an accredited third-party lab for lead, cadmium, arsenic, mercury, and microbial safety.",
        },
      ],
    },
    stickyBar: {
      productName: "Solis Starter Kit",
      ctaLabel: "Claim Kit",
      giftsUnlockedSuffix: "free gifts unlocked",
      note: "30-day empty-bag taste guarantee",
    },
    footerDisclaimer:
      "*These statements have not been evaluated by the FDA. Synthetic EcommerceUI demo storefront.",
    footerCopyright: "Solis Organic Nutrition · Synthetic EcommerceUI Demo",
  },
  "pt-BR": {
    currency: "BRL",
    banner: {
      tag: "OFERTA KIT INICIAL",
      message: "Desbloqueie ate 3 brindes de cozinha e envio expresso gratis no seu kit Solis",
      ctaLabel: "Montar Meu Kit",
    },
    brandName: "Solis Nutrition",
    brandTagline: "Proteina Vegetal Organica de 5 Ingredientes",
    navLinks: [
      { label: "O Que Vem", href: "#whats-inside" },
      { label: "5 Ingredientes", href: "#ingredients" },
      { label: "Avaliacoes", href: "#reviews" },
      { label: "Duvidas", href: "#faq" },
    ],
    navCtaLabel: "Garantir Kit",
    hero: {
      ratingScore: 4.9,
      ratingCount: "(6.420)",
      ratingSrLabel: "Nota 4,9 de 5 em 6.420 avaliacoes verificadas",
      headline: "Kit Inicial Proteina Vegetal Organica de 5 Ingredientes",
      subheadline:
        "20g de proteina completa, 0g acucar adicionado e textura cremosa — com coqueteleira inox, mixer portatil e guia de receitas.",
      gallery: [
        {
          id: "bundle",
          label: "Kit Completo",
          caption: "Kit Solis com proteina organica, coqueteleira inox, mixer e guia digital.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Kit Inicial Solis Proteina Vegetal completo",
        },
        {
          id: "pouch",
          label: "Pacote Proteina",
          caption: "20 doses completas de proteina organica de ervilha, abobora e chia.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Pacote de proteina vegetal organica Solis",
        },
        {
          id: "tools",
          label: "Brindes Inox",
          caption: "Coqueteleira termica de aco inox + mixer eletrico recarregavel.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Coqueteleira inox e mixer portatil Solis",
        },
        {
          id: "label",
          label: "5 Ingredientes",
          caption: "Zero gomas, zero retrogosto de stevia e zero oleos refinados.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Rotulo limpo de 5 ingredientes organicos",
        },
      ],
      flavorLabel: "1. Escolha seu sabor",
      flavors: [
        {
          id: "vanilla-bean",
          name: "Baunilha Natural",
          tastingNote: "Fava de baunilha organica — perfil suave e cremoso sem textura arenosa.",
        },
        {
          id: "dutch-chocolate",
          name: "Cacau Holandes",
          tastingNote: "Cacau alcalinizado puro — dissolve instantaneamente em bebidas geladas.",
        },
        {
          id: "matcha-ceremonial",
          name: "Matcha Cerimonial",
          tastingNote: "Cha verde sombreado — notas frescas com L-teanina natural.",
        },
        {
          id: "unflavored",
          name: "Sem Sabor",
          tastingNote: "Base pura de 3 ingredientes organicos — ideal para vitaminas e receitas.",
        },
      ],
      milestoneAriaLabel: "Progresso de brindes gratis do Kit Inicial",
      milestoneCompleteLabel: "Liberado",
      milestoneUpcomingLabel: "Bloqueado",
      giftHintAllUnlocked: "Todos os 3 brindes liberados — toque em cada item para ver detalhes.",
      giftHintPartialPrefix: "Escolha 2 ou 3 pacotes abaixo para liberar todos os 3 brindes.",
      giftEyebrow: "Brinde do Kit Inicial",
      giftDismissLabel: "Entendi",
      giftCloseLabel: "Fechar detalhes do brinde",
      giftDetailsLabel: "Ver detalhes do brinde",
      valueSuffix: "de valor",
      gifts: [
        {
          key: "stainless-shaker",
          minBags: 1,
          label: "Coqueteleira Inox",
          shortMilestone: "1+ Pacote",
          description:
            "Coqueteleira termica de 700ml em aco inox escovado com grade misturadora silenciosa.",
          valueCents: 13900,
          unlockedStatus: "Liberado",
          lockedStatus: "1+ pacote",
          unlockedEligibility: "Incluso gratis no seu Kit Inicial.",
          lockedEligibility: "Selecione 1 pacote para liberar.",
          valueNoteUnlocked: "Gratis no kit",
          valueNoteLocked: "Libera em 1 pacote",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Coqueteleira termica em aco inox",
        },
        {
          key: "steel-frother",
          minBags: 2,
          label: "Mixer Inox",
          shortMilestone: "2+ Pacotes",
          description:
            "Mixer eletrico USB-C em aco inox para shakes gelados e cremosos em 15 segundos.",
          valueCents: 11900,
          unlockedStatus: "Liberado",
          lockedStatus: "2+ pacotes",
          unlockedEligibility: "Incluso gratis no kit a partir de 2 pacotes.",
          lockedEligibility: "Escolha 2 ou 3 pacotes abaixo para liberar o Mixer Inox.",
          valueNoteUnlocked: "Gratis no kit",
          valueNoteLocked: "Libera em 2+ pacotes",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Mixer eletrico portatil de inox",
        },
        {
          key: "express-shipping",
          minBags: 3,
          label: "Envio Expresso",
          shortMilestone: "3 Pacotes",
          description:
            "Entrega expressa prioritaria com rastreio + guia digital de 30 receitas saudaveis.",
          valueCents: 6900,
          unlockedStatus: "Liberado",
          lockedStatus: "3 pacotes",
          unlockedEligibility: "Envio Expresso gratis desbloqueado no kit de 3 pacotes.",
          lockedEligibility: "Escolha o Kit 3 Pacotes abaixo para liberar Envio Expresso.",
          valueNoteUnlocked: "Gratis no kit",
          valueNoteLocked: "Libera em 3 pacotes",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Envio expresso prioritario e guia digital",
        },
      ],
      tiers: [
        {
          id: "kit-1",
          title: "Kit Inicial 1 Pacote",
          subtitle: "20 doses · Coqueteleira Gratis",
          quantity: 1,
          servings: 20,
          priceCents: 24900,
          compareAtCents: 38800,
          freeGiftLabel: "Inclui Coqueteleira Inox + Guia de Receitas Gratis",
        },
        {
          id: "kit-2",
          title: "Kit Duplo 2 Pacotes",
          subtitle: "40 doses · Coqueteleira + Mixer Gratis",
          quantity: 2,
          servings: 40,
          priceCents: 44900,
          compareAtCents: 75600,
          badge: "Mais Popular",
          defaultSelected: true,
          freeGiftLabel: "Inclui Coqueteleira + Mixer Inox + Guia Gratis",
        },
        {
          id: "kit-3",
          title: "Kit Ritual 3 Pacotes",
          subtitle: "60 doses · Todos os 3 Brindes",
          quantity: 3,
          servings: 60,
          priceCents: 61900,
          compareAtCents: 107400,
          badge: "Melhor Valor",
          freeGiftLabel: "Inclui Coqueteleira + Mixer + Envio Expresso Gratis",
        },
      ],
      subscribeDiscountPct: 15,
      assurances: [
        "Garantia de sabor 30 dias",
        "Organica certificada e testada",
        "Pule ou cancele quando quiser",
      ],
      addedToastPrefix: "Kit Inicial adicionado",
    },
    whatsInside: {
      headline: "O que vem no seu Kit Inicial",
      subheadline:
        "Tudo para preparar um shake cremoso e limpo em 15 segundos — sem plastico barato nem grumos.",
      freeBadge: "GRATIS",
      items: [
        {
          id: "inside-protein",
          name: "Proteina Vegetal Organica 5 Ingredientes",
          detail: "20 doses completas · 20g proteina · 0g acucar",
          retailCents: 26900,
          isFreeGift: false,
          includedTag: "INCLUSO",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Pacote proteina vegetal Solis",
        },
        {
          id: "inside-shaker",
          name: "Coqueteleira de Aco Inox",
          detail: "700ml termica sem BPA com grade silenciosa",
          retailCents: 13900,
          isFreeGift: true,
          includedTag: "GRATIS",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Coqueteleira em aco inox escovado",
        },
        {
          id: "inside-frother",
          name: "Mixer Portatil em Inox",
          detail: "Alta rotacao USB-C para shakes gelados lisos",
          retailCents: 11900,
          isFreeGift: true,
          includedTag: "GRATIS",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Mixer eletrico portatil Solis",
        },
        {
          id: "inside-recipes",
          name: "Guia 30 Dias de Shakes Limpos",
          detail: "30 receitas de smoothies, cafes proteicos e aveia",
          retailCents: 8900,
          isFreeGift: true,
          includedTag: "GRATIS",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Guia digital de receitas saudaveis",
        },
      ],
      totalValueLabel: "Valor total separado",
      todayPriceLabel: "Seu preco no Kit Inicial hoje",
      ctaLabel: "Personalizar Meu Kit",
    },
    ingredientsSection: {
      headline: "5 ingredientes organicos reais. Nada escondido.",
      subheadline:
        "A maioria das proteinas vegetais usa rotulos extensos com gomas, stevia amarga e oleos refinados. Aqui voce reconhece cada ingrediente.",
      macros: [
        { value: "20g", label: "Proteina Completa" },
        { value: "1g", label: "Carbo Liquido" },
        { value: "0g", label: "Acucar Adicionado" },
        { value: "5", label: "Ingredientes Reais" },
      ],
      ingredientsTitle: "Formula Exata de 5 Ingredientes",
      ingredients: [
        {
          number: "01",
          name: "Proteina Organica de Ervilha Amarela",
          source: "Extracao em agua com perfil completo de aminoacidos",
        },
        {
          number: "02",
          name: "Proteina Organica de Semente de Abobora",
          source: "Moagem a frio para cremosidade natural e zinco",
        },
        {
          number: "03",
          name: "Proteina Organica de Chia",
          source: "Textura sedosa com fibras e omega-3 naturais",
        },
        {
          number: "04",
          name: "Saborizacao Real (Baunilha / Cacau / Matcha)",
          source: "Ingredientes moidos puros — sem aromatizantes artificiais",
        },
        {
          number: "05",
          name: "Extrato Organico de Monk Fruit",
          source: "Docura limpa da fruta sem retrogosto amargo de stevia",
        },
      ],
      imageSrc: "/placeholders/landscape-4x3.svg",
      imageAlt: "Cinco ingredientes vegetais organicos sobre bancada",
      neverTitle: "O que nunca entra na sua dose",
      usColLabel: "Solis",
      otherColLabel: "Comum",
      cleanChecks: [
        {
          label: "Sem Gomas ou Espessantes (Xantana / Guar)",
          usValue: "0mg gomas",
          otherValue: "2 a 3 gomas",
        },
        {
          label: "Sem Retrogosto de Stevia ou Eritritol",
          usValue: "So monk fruit",
          otherValue: "Stevia / sucralose",
        },
        {
          label: "Sem Oleos de Semente ou Cremes",
          usValue: "Zero oleos",
          otherValue: "Oleo de girassol",
        },
        {
          label: "Laudo Independente de Metais Pesados",
          usValue: "Todo lote COA",
          otherValue: "Raramente mostra",
        },
      ],
    },
    reviews: {
      headline: "Quem trocou shakes pesados por 5 ingredientes",
      summaryScore: 4.9,
      summarySrLabel: "Nota 4,9 de 5 em 6.420 avaliacoes",
      summaryCount: "6.420 avaliacoes verificadas do Kit Inicial",
      items: [
        {
          id: "sk-rev-1",
          author: "Helena R.",
          location: "Rio de Janeiro, RJ",
          verifiedLabel: "Compra Verificada",
          flavorTag: "Baunilha Natural",
          rating: 5,
          title: "Sabor real de baunilha e zero estufamento",
          body: "Qualquer proteina com goma xantana pesava no meu estomago. Com 5 ingredientes limpos a digestao ficou super leve e a coqueteleira inox e excelente.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "sk-rev-2",
          author: "Mateus P.",
          location: "Florianopolis, SC",
          verifiedLabel: "Compra Verificada",
          flavorTag: "Cacau Holandes",
          rating: 5,
          title: "O mixer transforma bebida de aveia em chocolate cremoso",
          body: "Peguei o Kit Duplo para ganhar o mixer de inox. Em dez segundos fica lisinho sem nenhum gosto artificial no final.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "sk-rev-3",
          author: "Nina S.",
          location: "Porto Alegre, RS",
          verifiedLabel: "Compra Verificada",
          flavorTag: "Matcha Cerimonial",
          rating: 5,
          title: "Substituiu meu matcha gelado da cafeteria",
          body: "Sabor equilibrado com 20g de proteina antes do trabalho. O guia de receitas rendeu varias opcoes praticas de cafe da manha.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
      ],
    },
    guarantee: {
      sealNumber: "30",
      sealUnit: "DIAS GARANTIA SABOR",
      headline: "Garantia de 30 Dias Mesmo com o Pacote Vazio",
      body: "Bata com leite vegetal, agua ou cafe gelado. Se Solis nao for a proteina vegetal mais limpa e saborosa que voce ja provou, devolvemos 100% em ate 30 dias — e os brindes ficam com voce.",
      ctaLabel: "Testar Kit Inicial Sem Risco",
      note: "Voce fica com a coqueteleira inox mesmo se pedir reembolso.",
    },
    faq: {
      headline: "Duvidas sobre o Kit Inicial",
      subheadline: "Tudo sobre sabores, alergenos, brindes gratis e assinatura.",
      items: [
        {
          id: "sk-faq-0",
          question: "Dissolve bem apenas com agua na coqueteleira?",
          answer:
            "Sim. As proteinas moidas a frio dissolvem rapido em agua gelada ou leite vegetal. Com a grade inox ou mixer fica cremoso em 15 segundos.",
        },
        {
          id: "sk-faq-1",
          question: "Realmente nao tem stevia, eritritol nem gomas?",
          answer:
            "100% livre. Usamos apenas extrato puro de monk fruit nas versoes com sabor e zero adocante na versao Sem Sabor.",
        },
        {
          id: "sk-faq-2",
          question: "Posso trocar o sabor nas proximas entregas?",
          answer:
            "Sim. Voce alterna entre Baunilha, Cacau, Matcha e Sem Sabor, pausa ou cancela em um clique.",
        },
        {
          id: "sk-faq-3",
          question: "Os brindes entram automaticamente no pedido?",
          answer:
            "Sim — ao selecionar seu kit acima, os brindes liberados sao incluidos por R$ 0 sem precisar de cupom.",
        },
        {
          id: "sk-faq-4",
          question: "Possui teste de metais pesados?",
          answer:
            "Cada lote e certificado organico e auditado por laboratorio independente para pureza e seguranca.",
        },
      ],
    },
    stickyBar: {
      productName: "Kit Inicial Solis",
      ctaLabel: "Garantir Kit",
      giftsUnlockedSuffix: "brindes gratis liberados",
      note: "Garantia de sabor de 30 dias",
    },
    footerDisclaimer:
      "*Produto demonstrativo sintetico para preview EcommerceUI.",
    footerCopyright: "Solis Nutricao Organica · Demo Sintetico EcommerceUI",
  },
  es: {
    currency: "EUR",
    banner: {
      tag: "OFERTA KIT INICIAL",
      message: "Desbloquea hasta 3 regalos de cocina y envio expres gratis con tu kit Solis",
      ctaLabel: "Crear Mi Kit",
    },
    brandName: "Solis Nutrition",
    brandTagline: "Proteina Vegetal Ecologica de 5 Ingredientes",
    navLinks: [
      { label: "Que Incluye", href: "#whats-inside" },
      { label: "5 Ingredientes", href: "#ingredients" },
      { label: "Resenas", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Pedir Kit Inicial",
    hero: {
      ratingScore: 4.9,
      ratingCount: "(6.420)",
      ratingSrLabel: "Valorado con 4,9 sobre 5 en 6.420 resenas verificadas",
      headline: "Kit Inicial de Proteina Vegetal Ecologica de 5 Ingredientes",
      subheadline:
        "20g de proteina completa, 0g azucar anadido y textura sedosa — junto con agitador de acero, espumador portatil y recetario.",
      gallery: [
        {
          id: "bundle",
          label: "Kit Completo",
          caption: "Kit Solis con bolsa de proteina, agitador inoxidable, espumador y guia digital.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Kit Inicial completo Solis Proteina Vegetal",
        },
        {
          id: "pouch",
          label: "Bolsa Proteina",
          caption: "20 tomas completas de proteina ecologica de guisante, calabaza y chia.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Bolsa de proteina vegetal ecologica Solis",
        },
        {
          id: "tools",
          label: "Regalos Acero",
          caption: "Agitador termico de acero inoxidable + espumador recargable.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Agitador inoxidable y espumador electrico",
        },
        {
          id: "label",
          label: "5 Ingredientes",
          caption: "Sin gomas, sin regusto a stevia y sin aceites de semillas.",
          src: "/placeholders/landscape-4x3.svg",
          thumbSrc: "/placeholders/square-1x1.svg",
          alt: "Etiqueta limpia de 5 ingredientes ecologicos",
        },
      ],
      flavorLabel: "1. Elige tu sabor",
      flavors: [
        {
          id: "vanilla-bean",
          name: "Vainilla Natural",
          tastingNote: "Vaina de vainilla ecologica — sabor suave y cremoso sin textura terrosa.",
        },
        {
          id: "dutch-chocolate",
          name: "Cacao Holandes",
          tastingNote: "Cacao alcalinizado puro — mezcla instantanea en bebida fria o caliente.",
        },
        {
          id: "matcha-ceremonial",
          name: "Matcha Ceremonial",
          tastingNote: "Te verde ceremonial — notas limpias con L-teanina natural.",
        },
        {
          id: "unflavored",
          name: "Sin Sabor",
          tastingNote: "Base pura de 3 ingredientes — ideal para batidos, avena o reposteria.",
        },
      ],
      milestoneAriaLabel: "Progreso de regalos gratis del Kit Inicial",
      milestoneCompleteLabel: "Desbloqueado",
      milestoneUpcomingLabel: "Bloqueado",
      giftHintAllUnlocked: "Los 3 regalos desbloqueados — pulsa cada ficha para ver detalles.",
      giftHintPartialPrefix: "Elige 2 o 3 bolsas abajo para desbloquear los 3 regalos gratis.",
      giftEyebrow: "Regalo del Kit Inicial",
      giftDismissLabel: "Entendido",
      giftCloseLabel: "Cerrar detalles del regalo",
      giftDetailsLabel: "Ver detalles del regalo",
      valueSuffix: "valor",
      gifts: [
        {
          key: "stainless-shaker",
          minBags: 1,
          label: "Agitador Acero",
          shortMilestone: "1+ Bolsa",
          description:
            "Agitador termico de 700ml en acero inoxidable cepillado con rejilla silenciosa.",
          valueCents: 2600,
          unlockedStatus: "Desbloqueado",
          lockedStatus: "1+ bolsa",
          unlockedEligibility: "Incluido gratis en tu Kit Inicial.",
          lockedEligibility: "Elige 1 bolsa para desbloquearlo.",
          valueNoteUnlocked: "Gratis en tu kit",
          valueNoteLocked: "Desde 1 bolsa",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Agitador de acero inoxidable",
        },
        {
          key: "steel-frother",
          minBags: 2,
          label: "Espumador Acero",
          shortMilestone: "2+ Bolsas",
          description:
            "Espumador electrico USB-C en acero inoxidable para batidos frios sin grumos en 15s.",
          valueCents: 2200,
          unlockedStatus: "Desbloqueado",
          lockedStatus: "2+ bolsas",
          unlockedEligibility: "Incluido gratis en tu pack de 2 o 3 bolsas.",
          lockedEligibility: "Elige 2 o 3 bolsas abajo para desbloquear el Espumador.",
          valueNoteUnlocked: "Gratis en tu kit",
          valueNoteLocked: "Desde 2+ bolsas",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Espumador portatil de acero inoxidable",
        },
        {
          key: "express-shipping",
          minBags: 3,
          label: "Envio Expres",
          shortMilestone: "3 Bolsas",
          description:
            "Entrega prioritaria en 48h con seguimiento + guia digital de 30 batidos limpios.",
          valueCents: 1400,
          unlockedStatus: "Desbloqueado",
          lockedStatus: "3 bolsas",
          unlockedEligibility: "Envio Expres gratis activado con el Kit de 3 bolsas.",
          lockedEligibility: "Elige el Kit 3 Bolsas abajo para activar Envio Expres gratis.",
          valueNoteUnlocked: "Gratis en tu kit",
          valueNoteLocked: "Con 3 bolsas",
          imageSrc: "/placeholders/square-1x1.svg",
          imageAlt: "Envio expres prioritario y guia digital",
        },
      ],
      tiers: [
        {
          id: "kit-1",
          title: "Kit Inicial 1 Bolsa",
          subtitle: "20 tomas · Agitador Gratis",
          quantity: 1,
          servings: 20,
          priceCents: 4695,
          compareAtCents: 7295,
          freeGiftLabel: "Incluye Agitador de Acero + Recetario Gratis",
        },
        {
          id: "kit-2",
          title: "Kit Duo 2 Bolsas",
          subtitle: "40 tomas · Agitador + Espumador",
          quantity: 2,
          servings: 40,
          priceCents: 8490,
          compareAtCents: 14290,
          badge: "Mas Popular",
          defaultSelected: true,
          freeGiftLabel: "Incluye Agitador + Espumador + Recetario Gratis",
        },
        {
          id: "kit-3",
          title: "Kit Ritual 3 Bolsas",
          subtitle: "60 tomas · Los 3 Regalos Gratis",
          quantity: 3,
          servings: 60,
          priceCents: 11785,
          compareAtCents: 20385,
          badge: "Mejor Valor",
          freeGiftLabel: "Incluye Agitador + Espumador + Envio Expres Gratis",
        },
      ],
      subscribeDiscountPct: 15,
      assurances: [
        "Garantia de sabor de 30 dias",
        "Ecologica y testada en laboratorio",
        "Salta o cancela cuando quieras",
      ],
      addedToastPrefix: "Kit Inicial anadido",
    },
    whatsInside: {
      headline: "Que incluye tu Kit Inicial",
      subheadline:
        "Todo lo necesario para preparar un batido cremoso en 15 segundos sin agitadores de plastico ni grumos.",
      freeBadge: "GRATIS",
      items: [
        {
          id: "inside-protein",
          name: "Proteina Vegetal Ecologica 5 Ingredientes",
          detail: "20 tomas · 20g proteina completa · 0g azucar",
          retailCents: 4995,
          isFreeGift: false,
          includedTag: "INCLUIDO",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Bolsa proteina vegetal ecologica Solis",
        },
        {
          id: "inside-shaker",
          name: "Agitador de Acero Inoxidable",
          detail: "700ml termico sin BPA con rejilla silenciosa",
          retailCents: 2600,
          isFreeGift: true,
          includedTag: "GRATIS",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Agitador de acero cepillado",
        },
        {
          id: "inside-frother",
          name: "Espumador Recargable de Acero",
          detail: "Batidor USB-C de alta velocidad para mezclas frias",
          retailCents: 2200,
          isFreeGift: true,
          includedTag: "GRATIS",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Espumador electrico portatil",
        },
        {
          id: "inside-recipes",
          name: "Guia 30 Dias de Batidos Limpios",
          detail: "30 recetas de batidos, lattes proteicos y avena",
          retailCents: 1700,
          isFreeGift: true,
          includedTag: "GRATIS",
          imageSrc: "/placeholders/landscape-4x3.svg",
          imageAlt: "Guia digital de recetas saludables",
        },
      ],
      totalValueLabel: "Valor total por separado",
      todayPriceLabel: "Tu precio del Kit Inicial hoy",
      ctaLabel: "Configurar Mi Kit",
    },
    ingredientsSection: {
      headline: "5 ingredientes ecologicos reales. Cero trucos.",
      subheadline:
        "La mayoria de proteinas vegetales esconden 18 lineas de gomas, stevia amarga y aceites refinados. Nosotros imprimimos todo al frente.",
      macros: [
        { value: "20g", label: "Proteina Completa" },
        { value: "1g", label: "Carbo Neto" },
        { value: "0g", label: "Azucar Anadido" },
        { value: "5", label: "Ingredientes Reales" },
      ],
      ingredientsTitle: "Formula Exacta de 5 Ingredientes",
      ingredients: [
        {
          number: "01",
          name: "Proteina Ecologica de Guisante Amarillo",
          source: "Extraccion con agua y perfil completo de aminoacidos",
        },
        {
          number: "02",
          name: "Proteina Ecologica de Semilla de Calabaza",
          source: "Molida en frio para cremosidad natural y zinc",
        },
        {
          number: "03",
          name: "Proteina Ecologica de Chia",
          source: "Textura sedosa con fibra y omega-3 naturales",
        },
        {
          number: "04",
          name: "Sabor Real (Vainilla / Cacao / Matcha)",
          source: "Botanicos molidos puros — sin aromas artificiales",
        },
        {
          number: "05",
          name: "Extracto Ecologico de Fruta del Monje",
          source: "Dulzor limpio sin regusto metalico de stevia",
        },
      ],
      imageSrc: "/placeholders/landscape-4x3.svg",
      imageAlt: "Cinco ingredientes vegetales ecologicos sobre piedra",
      neverTitle: "Lo que nunca entra en tu batido",
      usColLabel: "Solis",
      otherColLabel: "Batido Comun",
      cleanChecks: [
        {
          label: "Sin Gomas ni Espesantes (Xantana / Guar)",
          usValue: "0mg gomas",
          otherValue: "Usa 2–3 gomas",
        },
        {
          label: "Sin Regusto a Stevia ni Eritritol",
          usValue: "Solo fruta del monje",
          otherValue: "Stevia / sucralosa",
        },
        {
          label: "Sin Aceites de Semillas ni Rellenos",
          usValue: "Cero aceites",
          otherValue: "Aceite de girasol",
        },
        {
          label: "Analisis Independiente de Metales Pesados",
          usValue: "COA cada lote",
          otherValue: "Rara vez publicado",
        },
      ],
    },
    reviews: {
      headline: "Compradores que dejaron los batidos pesados",
      summaryScore: 4.9,
      summarySrLabel: "Valoracion 4,9 sobre 5 en 6.420 resenas",
      summaryCount: "6.420 resenas verificadas del Kit Inicial",
      items: [
        {
          id: "sk-rev-1",
          author: "Elena R.",
          location: "Madrid, ES",
          verifiedLabel: "Compra Verificada",
          flavorTag: "Vainilla Natural",
          rating: 5,
          title: "Sabe a vainilla real y sienta ligerisima",
          body: "Todas las proteinas con goma xantana me hinchaban. Con 5 ingredientes limpios note la diferencia al primer dia y el agitador de acero es solidisimo.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "sk-rev-2",
          author: "Javier P.",
          location: "Barcelona, ES",
          verifiedLabel: "Compra Verificada",
          flavorTag: "Cacao Holandes",
          rating: 5,
          title: "El espumador convierte la bebida de avena en cacao cremoso",
          body: "Elegi el Kit Duo para recibir el espumador. Diez segundos en frio y cero grumos, sin ningun regusto a edulcorante.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
        {
          id: "sk-rev-3",
          author: "Clara S.",
          location: "Sevilla, ES",
          verifiedLabel: "Compra Verificada",
          flavorTag: "Matcha Ceremonial",
          rating: 5,
          title: "Reemplazo mi matcha frio diario de cafeteria",
          body: "Sabor suave y limpio con 20g de proteina antes de salir a trabajar. La guia de recetas me dio tres desayunos nuevos entre semana.",
          avatarSrc: "/placeholders/square-1x1.svg",
        },
      ],
    },
    guarantee: {
      sealNumber: "30",
      sealUnit: "DIAS GARANTIA SABOR",
      headline: "Garantia de 30 Dias Incluso con la Bolsa Vacia",
      body: "Mezclala con agua, leche vegetal o cafe frio. Si Solis no es la proteina vegetal mas limpia y rica que hayas probado, te reembolsamos el 100% en 30 dias y te quedas los regalos.",
      ctaLabel: "Probar Kit Inicial Sin Riesgo",
      note: "Conserva el agitador de acero incluso si solicitas reembolso.",
    },
    faq: {
      headline: "Preguntas sobre el Kit Inicial",
      subheadline: "Todo sobre sabores, alergenos, herramientas gratis y suscripcion.",
      items: [
        {
          id: "sk-faq-0",
          question: "Se disuelve bien solo con agua en el agitador?",
          answer:
            "Si. Nuestras proteinas molidas en frio se mezclan rapido en agua o bebida vegetal. Con la rejilla o el espumador queda cremosa en 15 segundos.",
        },
        {
          id: "sk-faq-1",
          question: "Es 100% libre de stevia, eritritol y gomas?",
          answer:
            "Si. Nunca anadimos stevia, polialcoholes ni goma xantana. Los sabores usan solo fruta del monje ecologica y la version Sin Sabor no lleva edulcorantes.",
        },
        {
          id: "sk-faq-2",
          question: "Puedo cambiar de sabor en futuras entregas?",
          answer:
            "Si. Puedes rotar entre Vainilla, Cacao, Matcha y Sin Sabor, saltar un mes o cancelar en un clic.",
        },
        {
          id: "sk-faq-3",
          question: "Los regalos se anaden automaticamente?",
          answer:
            "Si — segun el pack elegido arriba, cada herramienta desbloqueada se anade a 0 EUR sin codigo promocional.",
        },
        {
          id: "sk-faq-4",
          question: "Esta analizada frente a metales pesados?",
          answer:
            "Cada lote cuenta con certificacion ecologica y analisis independiente de laboratorio para metales pesados y seguridad microbiologica.",
        },
      ],
    },
    stickyBar: {
      productName: "Kit Inicial Solis",
      ctaLabel: "Pedir Kit",
      giftsUnlockedSuffix: "regalos gratis activos",
      note: "Garantia de sabor de 30 dias",
    },
    footerDisclaimer:
      "*Producto sintetico de demostracion para EcommerceUI.",
    footerCopyright: "Solis Nutricion Ecologica · Demo Sintetica EcommerceUI",
  },
};

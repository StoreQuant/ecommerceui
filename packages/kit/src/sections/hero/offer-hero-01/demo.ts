export type OfferHeroLocale = "en" | "pt-BR" | "es";

export type OfferMediaRatio =
  | "portrait-4x5"
  | "square-1x1"
  | "landscape-4x3"
  | "landscape-3x2"
  | "wide-16x9";

export interface OfferTier {
  id: string;
  title: string;
  supplyLabel: string;
  servings: number;
  packs: number;
  oneTimePrice: number;
  compareAtPrice: number;
  badge?: string;
  popular?: boolean;
  bonusGifts: string[];
}

export interface GiftMilestone {
  id: string;
  label: string;
  valueLabel: string;
  unlockPacks: number;
}

export interface OfferMediaSlide {
  id: string;
  label: string;
  caption: string;
  metricBadge: string;
  ratio?: OfferMediaRatio;
  src?: string;
  thumbSrc?: string;
  alt?: string;
}

export interface OfferHeroData {
  currency: string;
  intlLocale: string;
  rating: number;
  reviewCountLabel: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  trustPills: string[];
  trustOverlayBadge: string;
  trustOverlaySub: string;
  mediaSlides: OfferMediaSlide[];
  purchaseModes: {
    subscribeLabel: string;
    subscribeSub: string;
    subscribeDiscountPct: number;
    subscribeBadge: string;
    oneTimeLabel: string;
    oneTimeSub: string;
    deliveryIntervalLabel: string;
  };
  tiers: OfferTier[];
  giftProgressTitle: string;
  giftUnlockedLabel: string;
  giftLockedLabel: string;
  giftMilestones: GiftMilestone[];
  saveLabel: string;
  perServingLabel: string;
  ctaPrefix: string;
  ctaUrgencyLine: string;
  microBadges: string[];
}

export const OFFER_HERO_DEMO: Record<OfferHeroLocale, OfferHeroData> = {
  en: {
    currency: "USD",
    intlLocale: "en-US",
    rating: 4.9,
    reviewCountLabel: "4.9 (14,280+ Verified Reviews)",
    eyebrow: "TRIPLE-CHELATED NIGHT ELIXIR",
    headline: "Fall asleep faster, stay asleep deeper, and wake up clear.",
    subheadline:
      "Clinical-dose Magnesium Bisglycinate, L-Theanine, Tart Cherry & Apigenin in one evening scoop. Zero melatonin, zero sugar, zero morning fog.",
    trustPills: [
      "Melatonin-Free",
      "3rd-Party Lab COA",
      "0g Sugar",
      "60-Night Guarantee",
    ],
    trustOverlayBadge: "94% Deeper Sleep",
    trustOverlaySub: "8-Week Consumer Trial (n=118)",
    mediaSlides: [
      {
        id: "hero",
        label: "Formula Jar",
        caption: "30-serving amber glass jar with precision scoop",
        metricBadge: "300mg Mg Glycinate",
        ratio: "portrait-4x5",
        alt: "Product hero view",
      },
      {
        id: "ritual",
        label: "Evening Cup",
        caption: "Mix 1 scoop in warm or cold water 30 minutes before bed",
        metricBadge: "Fast 30-Min Calm",
        ratio: "portrait-4x5",
        alt: "Evening ritual preparation view",
      },
      {
        id: "ingredients",
        label: "Ingredients",
        caption: "Six disclosed clinical actives — zero fillers or proprietary blends",
        metricBadge: "99.4% Purity COA",
        ratio: "portrait-4x5",
        alt: "Clinical ingredient profile view",
      },
      {
        id: "bundle",
        label: "3-Month Kit",
        caption: "3-month supply includes electric frother + free priority shipping",
        metricBadge: "2 Free Gifts Included",
        ratio: "portrait-4x5",
        alt: "3-month bundle kit view",
      },
    ],
    purchaseModes: {
      subscribeLabel: "Subscribe & Save",
      subscribeSub: "Pause, skip, or cancel in 1 click anytime",
      subscribeDiscountPct: 20,
      subscribeBadge: "Save 20%",
      oneTimeLabel: "One-Time Purchase",
      oneTimeSub: "Standard delivery, no recurring billing",
      deliveryIntervalLabel: "Ships every 30 / 90 days · Cancel anytime",
    },
    tiers: [
      {
        id: "pack-1",
        title: "1-Month Supply",
        supplyLabel: "1 Jar · 30 servings",
        servings: 30,
        packs: 1,
        oneTimePrice: 49,
        compareAtPrice: 64,
        bonusGifts: ["Free Shipping"],
      },
      {
        id: "pack-3",
        title: "3-Month Supply",
        supplyLabel: "3 Jars · 90 servings",
        servings: 90,
        packs: 3,
        oneTimePrice: 117,
        compareAtPrice: 192,
        badge: "Most Popular",
        popular: true,
        bonusGifts: ["Free Shipping", "Stainless Frother ($24 value)"],
      },
      {
        id: "pack-6",
        title: "6-Month Reserve",
        supplyLabel: "6 Jars · 180 servings",
        servings: 180,
        packs: 6,
        oneTimePrice: 198,
        compareAtPrice: 384,
        badge: "Best Value",
        bonusGifts: ["Free Priority Shipping", "Stainless Frother", "Glass Vessel ($53 value)"],
      },
    ],
    giftProgressTitle: "Free Gifts Unlocked With Your Bundle",
    giftUnlockedLabel: "Unlocked",
    giftLockedLabel: "Add bundle to unlock",
    giftMilestones: [
      { id: "g1", label: "Free Shipping", valueLabel: "$9 Value", unlockPacks: 1 },
      { id: "g2", label: "Electric Frother", valueLabel: "$24 Value", unlockPacks: 3 },
      { id: "g3", label: "Borosilicate Glass", valueLabel: "$29 Value", unlockPacks: 6 },
    ],
    saveLabel: "Save",
    perServingLabel: "/ serving",
    ctaPrefix: "Add to Cart",
    ctaUrgencyLine: "In stock · Batch 409 ships within 24 hours",
    microBadges: [
      "60-Night Guarantee",
      "Free Tracked Shipping",
      "1-Click Cancel Anytime",
    ],
  },
  "pt-BR": {
    currency: "BRL",
    intlLocale: "pt-BR",
    rating: 4.9,
    reviewCountLabel: "4,9 (14.280+ Avaliacoes Verificadas)",
    eyebrow: "ELIXIR NOTURNO TRIPLO QUELADO",
    headline: "Durma mais rapido, aprofunde seu sono e acorde com a mente limpa.",
    subheadline:
      "Magnesio Bisglicinato clinico, L-Teanina, Cereja Acida e Apigenina em uma dose noturna. Sem melatonina, sem acucar e sem ressaca matinal.",
    trustPills: [
      "Sem Melatonina",
      "Laudo COA",
      "0g Acucar",
      "Garantia 60 Noites",
    ],
    trustOverlayBadge: "94% Sono Profundo",
    trustOverlaySub: "Estudo de 8 Semanas (n=118)",
    mediaSlides: [
      {
        id: "hero",
        label: "Pote Clinico",
        caption: "30 doses clinicas com dosador incluido",
        metricBadge: "300mg Mg Glicinato",
        ratio: "portrait-4x5",
        alt: "Imagem principal do produto",
      },
      {
        id: "ritual",
        label: "Ritual Noturno",
        caption: "Misture 1 dose em agua morna ou fria 30 min antes de deitar",
        metricBadge: "Calma em 30 Min",
        ratio: "portrait-4x5",
        alt: "Preparo do ritual noturno",
      },
      {
        id: "ingredients",
        label: "Formula",
        caption: "Seis ativos clinicos declarados — zero blends ocultos",
        metricBadge: "99,4% Pureza COA",
        ratio: "portrait-4x5",
        alt: "Perfil de ingredientes clinicos",
      },
      {
        id: "bundle",
        label: "Kit 3 Meses",
        caption: "Inclui mixer eletrico + frete rastreado gratis",
        metricBadge: "2 Brindes Gratis",
        ratio: "portrait-4x5",
        alt: "Kit completo para 3 meses",
      },
    ],
    purchaseModes: {
      subscribeLabel: "Assinar e Economizar",
      subscribeSub: "Pause, pule ou cancele em 1 clique quando quiser",
      subscribeDiscountPct: 20,
      subscribeBadge: "Economize 20%",
      oneTimeLabel: "Compra Unica",
      oneTimeSub: "Envio avulso sem cobranca recorrente",
      deliveryIntervalLabel: "Envio a cada 30 / 90 dias · Cancele quando quiser",
    },
    tiers: [
      {
        id: "pack-1",
        title: "Kit 1 Mes",
        supplyLabel: "1 Pote · 30 doses",
        servings: 30,
        packs: 1,
        oneTimePrice: 249,
        compareAtPrice: 329,
        bonusGifts: ["Frete Gratis"],
      },
      {
        id: "pack-3",
        title: "Kit 3 Meses",
        supplyLabel: "3 Potes · 90 doses",
        servings: 90,
        packs: 3,
        oneTimePrice: 589,
        compareAtPrice: 987,
        badge: "Mais Popular",
        popular: true,
        bonusGifts: ["Frete Gratis", "Mixer Inox (R$ 119)"],
      },
      {
        id: "pack-6",
        title: "Reserva 6 Meses",
        supplyLabel: "6 Potes · 180 doses",
        servings: 180,
        packs: 6,
        oneTimePrice: 990,
        compareAtPrice: 1974,
        badge: "Melhor Valor",
        bonusGifts: ["Frete Expresso", "Mixer Inox", "Copo Vidro (R$ 268)"],
      },
    ],
    giftProgressTitle: "Brindes Liberados no Seu Kit",
    giftUnlockedLabel: "Liberado",
    giftLockedLabel: "Selecione kit maior",
    giftMilestones: [
      { id: "g1", label: "Frete Gratis", valueLabel: "R$39 Valor", unlockPacks: 1 },
      { id: "g2", label: "Mixer Eletrico", valueLabel: "R$119 Valor", unlockPacks: 3 },
      { id: "g3", label: "Copo Borossilicato", valueLabel: "R$149 Valor", unlockPacks: 6 },
    ],
    saveLabel: "Economize",
    perServingLabel: "/ dose",
    ctaPrefix: "Adicionar ao Carrinho",
    ctaUrgencyLine: "Em estoque · Lote 409 enviado em ate 24h",
    microBadges: [
      "Garantia 60 Noites",
      "Frete Rastreado Gratis",
      "Cancele em 1 Clique",
    ],
  },
  es: {
    currency: "EUR",
    intlLocale: "es-ES",
    rating: 4.9,
    reviewCountLabel: "4,9 (14.280+ Resenas Verificadas)",
    eyebrow: "ELIXIR NOCTURNO TRIPLE QUELADO",
    headline: "Duermete mas rapido, descansa profundo y despierta despejado.",
    subheadline:
      "Magnesio Bisglicinato clinico, L-Teanina, Cereza Acida y Apigenina en una toma nocturna. Sin melatonina, sin azucar y sin pesadez matinal.",
    trustPills: [
      "Sin Melatonina",
      "COA de Laboratorio",
      "0g Azucar",
      "Garantia 60 Noches",
    ],
    trustOverlayBadge: "94% Sueno Profundo",
    trustOverlaySub: "Estudio de 8 Semanas (n=118)",
    mediaSlides: [
      {
        id: "hero",
        label: "Envase Clinico",
        caption: "30 dosis clinicas con dosificador incluido",
        metricBadge: "300mg Mg Glicinato",
        ratio: "portrait-4x5",
        alt: "Vista principal del producto",
      },
      {
        id: "ritual",
        label: "Ritual Nocturno",
        caption: "Mezcla 1 dosis en agua tibia o fria 30 min antes de dormir",
        metricBadge: "Calma en 30 Min",
        ratio: "portrait-4x5",
        alt: "Preparacion del ritual nocturno",
      },
      {
        id: "ingredients",
        label: "Ingredientes",
        caption: "Seis activos clinicos declarados — sin mezclas ocultas",
        metricBadge: "99,4% Pureza COA",
        ratio: "portrait-4x5",
        alt: "Perfil de ingredientes",
      },
      {
        id: "bundle",
        label: "Pack 3 Meses",
        caption: "Incluye espumador electrico + envio rastreado gratis",
        metricBadge: "2 Regalos Gratis",
        ratio: "portrait-4x5",
        alt: "Pack completo para 3 meses",
      },
    ],
    purchaseModes: {
      subscribeLabel: "Suscribete y Ahorra",
      subscribeSub: "Pausa, salta o cancela en 1 clic cuando quieras",
      subscribeDiscountPct: 20,
      subscribeBadge: "Ahorra 20%",
      oneTimeLabel: "Compra Unica",
      oneTimeSub: "Envio puntual sin pagos recurrentes",
      deliveryIntervalLabel: "Envio cada 30 / 90 dias · Cancela cuando quieras",
    },
    tiers: [
      {
        id: "pack-1",
        title: "Pack 1 Mes",
        supplyLabel: "1 Envase · 30 dosis",
        servings: 30,
        packs: 1,
        oneTimePrice: 46,
        compareAtPrice: 60,
        bonusGifts: ["Envio Gratis"],
      },
      {
        id: "pack-3",
        title: "Pack 3 Meses",
        supplyLabel: "3 Envases · 90 dosis",
        servings: 90,
        packs: 3,
        oneTimePrice: 109,
        compareAtPrice: 180,
        badge: "Mas Popular",
        popular: true,
        bonusGifts: ["Envio Gratis", "Espumador Acero (22€)"],
      },
      {
        id: "pack-6",
        title: "Reserva 6 Meses",
        supplyLabel: "6 Envases · 180 dosis",
        servings: 180,
        packs: 6,
        oneTimePrice: 184,
        compareAtPrice: 360,
        badge: "Mejor Valor",
        bonusGifts: ["Envio Prioritario", "Espumador", "Vaso Cristal (48€)"],
      },
    ],
    giftProgressTitle: "Regalos Gratis Desbloqueados Con Tu Pack",
    giftUnlockedLabel: "Desbloqueado",
    giftLockedLabel: "Sube de pack",
    giftMilestones: [
      { id: "g1", label: "Envio Gratis", valueLabel: "8€ Valor", unlockPacks: 1 },
      { id: "g2", label: "Espumador Electrico", valueLabel: "22€ Valor", unlockPacks: 3 },
      { id: "g3", label: "Vaso Borosilicato", valueLabel: "26€ Valor", unlockPacks: 6 },
    ],
    saveLabel: "Ahorra",
    perServingLabel: "/ dosis",
    ctaPrefix: "Anadir al Carrito",
    ctaUrgencyLine: "En stock · Lote 409 se envia en 24 horas",
    microBadges: [
      "Garantia 60 Noches",
      "Envio Gratis",
      "Cancela en 1 Clic",
    ],
  },
};

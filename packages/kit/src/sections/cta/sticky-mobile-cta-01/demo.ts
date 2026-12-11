export type StickyCtaLocale = "en" | "pt-BR" | "es";

export interface StickyMobileCtaData {
  productName: string;
  selectedPlanLabel: string;
  rating: string;
  priceFormatted: string;
  compareAtFormatted: string;
  savingsBadge: string;
  guaranteeMicro: string;
  ctaLabel: string;
  ctaHref: string;
}

export const STICKY_MOBILE_CTA_DEMO: Record<
  StickyCtaLocale,
  StickyMobileCtaData
> = {
  en: {
    productName: "NoraCalm Night Elixir",
    selectedPlanLabel: "3-Month Supply + 2 Free Gifts",
    rating: "4.9 (14,280)",
    priceFormatted: "$99.45",
    compareAtFormatted: "$192",
    savingsBadge: "Save 48%",
    guaranteeMicro: "60-Night Guarantee · Free Shipping",
    ctaLabel: "Claim Offer Now",
    ctaHref: "#offer-box",
  },
  "pt-BR": {
    productName: "NoraCalm Elixir Noturno",
    selectedPlanLabel: "Kit 3 Meses + 2 Brindes Gratis",
    rating: "4,9 (14.280)",
    priceFormatted: "R$ 500,65",
    compareAtFormatted: "R$ 987",
    savingsBadge: "Economize 49%",
    guaranteeMicro: "Garantia 60 Noites · Frete Gratis",
    ctaLabel: "Garantir Oferta",
    ctaHref: "#offer-box",
  },
  es: {
    productName: "NoraCalm Elixir Nocturno",
    selectedPlanLabel: "Pack 3 Meses + 2 Regalos Gratis",
    rating: "4,9 (14.280)",
    priceFormatted: "92,65€",
    compareAtFormatted: "180€",
    savingsBadge: "Ahorra 49%",
    guaranteeMicro: "Garantia 60 Noches · Envio Gratis",
    ctaLabel: "Reclamar Oferta",
    ctaHref: "#offer-box",
  },
};

export type OfferPdpLocale = "en" | "pt-BR" | "es";

export interface OfferPdpTemplateData {
  brandName: string;
  brandTagline: string;
  navLinks: Array<{ label: string; href: string }>;
  navCtaLabel: string;
  pressTitle: string;
  pressLogos: Array<{ name: string; quote: string }>;
  footerDisclaimer: string;
  footerCopyright: string;
}

export const OFFER_PDP_TEMPLATE_DEMO: Record<
  OfferPdpLocale,
  OfferPdpTemplateData
> = {
  en: {
    brandName: "NoraCalm Labs",
    brandTagline: "Melatonin-Free Night Elixir",
    navLinks: [
      { label: "8-Week Data", href: "#clinical-results" },
      { label: "Formula", href: "#clinical-ingredients" },
      { label: "Compare", href: "#comparison-matrix" },
      { label: "Reviews", href: "#verified-reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Pick Your Supply",
    pressTitle: "REVIEWED BY NUTRITION EDITORS & NIGHT-ROUTINE TESTERS",
    pressLogos: [
      {
        name: "SLEEP REVIEW LAB",
        quote: "300mg chelated glycinate, 0mg melatonin",
      },
      {
        name: "VITALITY JOURNAL",
        quote: "Zero 7 AM fog across 8-week tracking",
      },
      {
        name: "MODERN HEALTH",
        quote: "One warm scoop replaces four chalky pills",
      },
      {
        name: "RECOVERY WEEKLY",
        quote: "Every batch ships with a public COA",
      },
    ],
    footerDisclaimer:
      "*These statements have not been evaluated by the FDA. This synthetic demo product is not intended to diagnose, treat, cure, or prevent any disease. Individual results vary.",
    footerCopyright: "NoraCalm Labs · Synthetic EcommerceUI Demo Storefront",
  },
  "pt-BR": {
    brandName: "NoraCalm Labs",
    brandTagline: "Elixir Noturno Sem Melatonina",
    navLinks: [
      { label: "Dados 8 Semanas", href: "#clinical-results" },
      { label: "Formula", href: "#clinical-ingredients" },
      { label: "Comparativo", href: "#comparison-matrix" },
      { label: "Avaliacoes", href: "#verified-reviews" },
      { label: "Duvidas", href: "#faq" },
    ],
    navCtaLabel: "Escolher Meu Kit",
    pressTitle: "AVALIADO POR EDITORES DE NUTRICAO E ESPECIALISTAS EM ROTINA NOTURNA",
    pressLogos: [
      {
        name: "REVISTA SONO",
        quote: "300mg de bisglicinato quelado, 0mg melatonina",
      },
      {
        name: "JORNAL VITAL",
        quote: "Zero peso matinal em 8 semanas de uso",
      },
      {
        name: "SAUDE MODERNA",
        quote: "Uma dose morna substitui quatro capsulas",
      },
      {
        name: "PERFORMANCE LAB",
        quote: "Todo lote publicado com laudo COA",
      },
    ],
    footerDisclaimer:
      "*Produto demonstrativo sintetico para preview EcommerceUI. Nao se destina a diagnosticar, tratar, curar ou prevenir doencas. Resultados individuais variam.",
    footerCopyright: "NoraCalm Labs · Demo Sintetico EcommerceUI",
  },
  es: {
    brandName: "NoraCalm Labs",
    brandTagline: "Elixir Nocturno Sin Melatonina",
    navLinks: [
      { label: "Datos 8 Semanas", href: "#clinical-results" },
      { label: "Formula", href: "#clinical-ingredients" },
      { label: "Comparativa", href: "#comparison-matrix" },
      { label: "Resenas", href: "#verified-reviews" },
      { label: "FAQ", href: "#faq" },
    ],
    navCtaLabel: "Elegir Mi Pack",
    pressTitle: "ANALIZADO POR EDITORES DE NUTRICION Y ESPECIALISTAS EN DESCANSO",
    pressLogos: [
      {
        name: "SLEEP REVIEW LAB",
        quote: "300mg bisglicinato quelado, 0mg melatonina",
      },
      {
        name: "VITALITY JOURNAL",
        quote: "Cero pesadez a las 7 AM en 8 semanas",
      },
      {
        name: "SALUD MODERNA",
        quote: "Una taza tibia reemplaza cuatro capsulas",
      },
      {
        name: "RECOVERY WEEKLY",
        quote: "Cada lote incluye certificado COA publico",
      },
    ],
    footerDisclaimer:
      "*Producto sintetico de demostracion para EcommerceUI. No esta destinado a diagnosticar, tratar, curar ni prevenir enfermedades. Los resultados individuales varian.",
    footerCopyright: "NoraCalm Labs · Demo Sintetica EcommerceUI",
  },
};

export type PromoBarLocale = "en" | "pt-BR" | "es";

export interface PromoBarData {
  eyebrow: string;
  message: string;
  codeLabel: string;
  code: string;
  copiedLabel: string;
  timerLabel: string;
  initialSeconds: number;
  ctaLabel?: string;
  ctaHref?: string;
}

export const PROMO_BAR_DEMO: Record<PromoBarLocale, PromoBarData> = {
  en: {
    eyebrow: "FLASH OFFER",
    message: "Save up to 48% on 3 & 6-month bundles + 2 Free Gifts",
    codeLabel: "Code",
    code: "REST35",
    copiedLabel: "Copied",
    timerLabel: "Ends in",
    initialSeconds: 5142,
    ctaLabel: "Claim Offer",
    ctaHref: "#offer-box",
  },
  "pt-BR": {
    eyebrow: "OFERTA RELAMPAGO",
    message: "Economize ate 48% nos kits de 3 e 6 meses + 2 Brindes Gratis",
    codeLabel: "Cupom",
    code: "REST35",
    copiedLabel: "Copiado",
    timerLabel: "Termina em",
    initialSeconds: 5142,
    ctaLabel: "Garantir Oferta",
    ctaHref: "#offer-box",
  },
  es: {
    eyebrow: "OFERTA FLASH",
    message: "Ahorra hasta un 48% en packs de 3 y 6 meses + 2 Regalos Gratis",
    codeLabel: "Codigo",
    code: "REST35",
    copiedLabel: "Copiado",
    timerLabel: "Termina en",
    initialSeconds: 5142,
    ctaLabel: "Reclamar Oferta",
    ctaHref: "#offer-box",
  },
};

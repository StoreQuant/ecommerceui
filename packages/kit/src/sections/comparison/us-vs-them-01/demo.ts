export type UsVsThemLocale = "en" | "pt-BR" | "es";

export type ComparisonCellState = "yes" | "no" | "partial";

export interface ComparisonRow {
  feature: string;
  detail?: string;
  us: { state: ComparisonCellState; label?: string };
  competitorA: { state: ComparisonCellState; label?: string };
  competitorB: { state: ComparisonCellState; label?: string };
}

export interface UsVsThemData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  winnerBadge: string;
  columns: {
    featureLabel: string;
    usName: string;
    usSub: string;
    competitorAName: string;
    competitorASub: string;
    competitorBName: string;
    competitorBSub: string;
  };
  rows: ComparisonRow[];
  priceSummary: {
    label: string;
    usPrice: string;
    competitorAPrice: string;
    competitorBPrice: string;
  };
  ctaLabel: string;
  ctaHref: string;
  guaranteeNote: string;
}

export const US_VS_THEM_DEMO: Record<UsVsThemLocale, UsVsThemData> = {
  en: {
    eyebrow: "SIDE-BY-SIDE COMPARISON",
    headline: "Why 14,200+ buyers switched from standard sleep aids",
    subheadline:
      "Most nighttime products rely on synthetic melatonin spikes or under-dosed oxide blends. Compare every clinical metric before you buy.",
    winnerBadge: "Top Rated",
    columns: {
      featureLabel: "Formula Criteria",
      usName: "NoraCalm Elixir",
      usSub: "Triple-Chelated",
      competitorAName: "Melatonin Gummies",
      competitorASub: "Retail Standard",
      competitorBName: "Generic Mg Pills",
      competitorBSub: "Oxide / Citrate",
    },
    rows: [
      {
        feature: "Zero Morning Grogginess (Melatonin-Free)",
        detail: "Supports natural sleep architecture without hormone overload",
        us: { state: "yes", label: "0mg Melatonin" },
        competitorA: { state: "no", label: "5-10mg Spike" },
        competitorB: { state: "yes" },
      },
      {
        feature: "Clinical 300mg Chelated Magnesium Glycinate",
        detail: "High bioavailability, gentle on digestion",
        us: { state: "yes", label: "300mg Full Dose" },
        competitorA: { state: "no" },
        competitorB: { state: "partial", label: "Low Absorption" },
      },
      {
        feature: "200mg L-Theanine + 50mg Apigenin Synergy",
        detail: "Quiets racing thoughts in 30 minutes",
        us: { state: "yes" },
        competitorA: { state: "no" },
        competitorB: { state: "no" },
      },
      {
        feature: "Zero Added Sugar or Artificial Dyes",
        us: { state: "yes", label: "0g Sugar" },
        competitorA: { state: "no", label: "4-6g Sugar" },
        competitorB: { state: "partial" },
      },
      {
        feature: "Published 3rd-Party Lab COA Per Batch",
        us: { state: "yes", label: "Every Batch" },
        competitorA: { state: "no" },
        competitorB: { state: "no" },
      },
      {
        feature: "60-Night Empty-Jar Money-Back Guarantee",
        us: { state: "yes", label: "60 Nights" },
        competitorA: { state: "no", label: "Unopened Only" },
        competitorB: { state: "partial", label: "30 Days" },
      },
    ],
    priceSummary: {
      label: "Cost Per Clinical Serving",
      usPrice: "$1.10 / night",
      competitorAPrice: "$1.65 / night",
      competitorBPrice: "$1.40 / night",
    },
    ctaLabel: "Claim 48% Off Bundle Now",
    ctaHref: "#offer-box",
    guaranteeNote: "Backed by our 60-Night Sleep Deeper Guarantee",
  },
  "pt-BR": {
    eyebrow: "COMPARATIVO LADO A LADO",
    headline: "Por que 14.200+ clientes trocaram os suplementos comuns",
    subheadline:
      "A maioria das formulas usa picos sinteticos de melatonina ou oxido de magnesio de baixa absorcao. Compare cada criterio clinico.",
    winnerBadge: "Melhor Avaliado",
    columns: {
      featureLabel: "Criterio da Formula",
      usName: "NoraCalm Elixir",
      usSub: "Triplo Quelado",
      competitorAName: "Gomas Melatonina",
      competitorASub: "Padrao Varejo",
      competitorBName: "Magnesio Comum",
      competitorBSub: "Oxido / Citrato",
    },
    rows: [
      {
        feature: "Zero Sonolencia Matinal (Sem Melatonina)",
        detail: "Respeita o ciclo natural do sono sem sobrecarga hormonal",
        us: { state: "yes", label: "0mg Melatonina" },
        competitorA: { state: "no", label: "Pico Sintetico" },
        competitorB: { state: "yes" },
      },
      {
        feature: "300mg de Magnesio Glicinato Quelado",
        detail: "Alta biodisponibilidade e suave para o estomago",
        us: { state: "yes", label: "300mg Dose Plena" },
        competitorA: { state: "no" },
        competitorB: { state: "partial", label: "Baixa Absorcao" },
      },
      {
        feature: "Sinergia 200mg L-Teanina + 50mg Apigenina",
        detail: "Desacelera pensamentos acelerados em 30 minutos",
        us: { state: "yes" },
        competitorA: { state: "no" },
        competitorB: { state: "no" },
      },
      {
        feature: "Zero Acucar Adicionado ou Corantes",
        us: { state: "yes", label: "0g Acucar" },
        competitorA: { state: "no", label: "4-6g Acucar" },
        competitorB: { state: "partial" },
      },
      {
        feature: "Laudo Laboratorial Publico Por Lote",
        us: { state: "yes", label: "Todo Lote" },
        competitorA: { state: "no" },
        competitorB: { state: "no" },
      },
      {
        feature: "Garantia de 60 Noites Mesmo Pote Vazio",
        us: { state: "yes", label: "60 Noites" },
        competitorA: { state: "no", label: "So Lacrado" },
        competitorB: { state: "partial", label: "30 Dias" },
      },
    ],
    priceSummary: {
      label: "Custo Por Dose Clinica",
      usPrice: "R$ 5,50 / noite",
      competitorAPrice: "R$ 8,20 / noite",
      competitorBPrice: "R$ 6,90 / noite",
    },
    ctaLabel: "Garantir Kit Com 48% Off",
    ctaHref: "#offer-box",
    guaranteeNote: "Protegido pela nossa Garantia de 60 Noites",
  },
  es: {
    eyebrow: "COMPARATIVA CARA A CARA",
    headline: "Por que 14.200+ personas dejaron las formulas tradicionales",
    subheadline:
      "La mayoria recurre a picos sinteticos de melatonina o magnesio oxido mal absorbido. Compara cada criterio clinico antes de elegir.",
    winnerBadge: "Mejor Valorado",
    columns: {
      featureLabel: "Criterio Clinico",
      usName: "NoraCalm Elixir",
      usSub: "Triple Quelado",
      competitorAName: "Gominolas Melatonina",
      competitorASub: "Estandar Tienda",
      competitorBName: "Magnesio Generico",
      competitorBSub: "Oxido / Citrato",
    },
    rows: [
      {
        feature: "Cero Pesadez Matinal (Sin Melatonina)",
        detail: "Respeta la arquitectura natural del sueno sin sobrecarga",
        us: { state: "yes", label: "0mg Melatonina" },
        competitorA: { state: "no", label: "Pico 5-10mg" },
        competitorB: { state: "yes" },
      },
      {
        feature: "300mg de Magnesio Glicinato Quelado",
        detail: "Alta biodisponibilidad, suave para la digestion",
        us: { state: "yes", label: "300mg Dosis Real" },
        competitorA: { state: "no" },
        competitorB: { state: "partial", label: "Baja Absorcion" },
      },
      {
        feature: "Sinergia 200mg L-Teanina + 50mg Apigenina",
        detail: "Calma la mente acelerada en 30 minutos",
        us: { state: "yes" },
        competitorA: { state: "no" },
        competitorB: { state: "no" },
      },
      {
        feature: "Cero Azucar Anadido ni Colorantes",
        us: { state: "yes", label: "0g Azucar" },
        competitorA: { state: "no", label: "4-6g Azucar" },
        competitorB: { state: "partial" },
      },
      {
        feature: "Certificado COA Independiente Por Lote",
        us: { state: "yes", label: "Cada Lote" },
        competitorA: { state: "no" },
        competitorB: { state: "no" },
      },
      {
        feature: "Garantia de 60 Noches Incluso Envase Vacio",
        us: { state: "yes", label: "60 Noches" },
        competitorA: { state: "no", label: "Solo Cerrado" },
        competitorB: { state: "partial", label: "30 Dias" },
      },
    ],
    priceSummary: {
      label: "Coste Por Dosis Clinica",
      usPrice: "1,02€ / noche",
      competitorAPrice: "1,55€ / noche",
      competitorBPrice: "1,30€ / noche",
    },
    ctaLabel: "Reclamar Pack Con 48% Dto",
    ctaHref: "#offer-box",
    guaranteeNote: "Respaldado por nuestra Garantia de 60 Noches",
  },
};

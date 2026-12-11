export type ClinicalStatsLocale = "en" | "pt-BR" | "es";

export interface ClinicalStatItem {
  percent: number;
  headline: string;
  detail: string;
  timeframe: string;
}

export interface ClinicalStatsData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  studyBadge: string;
  studyMeta: {
    participants: string;
    duration: string;
    methodology: string;
  };
  stats: ClinicalStatItem[];
  footnote: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const CLINICAL_STATS_DEMO: Record<ClinicalStatsLocale, ClinicalStatsData> = {
  en: {
    eyebrow: "MEASURED OUTCOMES",
    headline: "Real nightly results backed by consumer perception data",
    subheadline:
      "In an independent 8-week consumer study tracking sleep onset, night awakenings, and morning alertness across 118 adults taking 1 scoop nightly.",
    studyBadge: "8-Week Study · n=118 Adults",
    studyMeta: {
      participants: "118 Verified Adults",
      duration: "56 Consecutive Nights",
      methodology: "Self-Reported + Wearable Sleep Tracking",
    },
    stats: [
      {
        percent: 94,
        headline: "Reported falling asleep faster",
        detail: "Noticed a calmer transition to sleep within the first 7 nights.",
        timeframe: "Week 1",
      },
      {
        percent: 91,
        headline: "Woke up without morning grogginess",
        detail: "Zero melatonin hangover compared to their previous sleep aid.",
        timeframe: "Week 2",
      },
      {
        percent: 88,
        headline: "Experienced deeper, uninterrupted rest",
        detail: "Fewer 3 AM wake-ups and higher restorative deep-sleep scores.",
        timeframe: "Week 4",
      },
      {
        percent: 96,
        headline: "Would recommend NoraCalm to a friend",
        detail: "Continued using the nightly ritual past the 8-week checkpoint.",
        timeframe: "Week 8",
      },
    ],
    footnote:
      "*Based on an 8-week independent consumer perception study (n=118) using 1 daily serving. Individual results vary.",
    ctaLabel: "Experience The 60-Night Guarantee",
    ctaHref: "#offer-box",
  },
  "pt-BR": {
    eyebrow: "RESULTADOS MEDIDOS",
    headline: "Resultados reais acompanhados em estudo de percepcao",
    subheadline:
      "Em um estudo independente de 8 semanas acompanhando inicio do sono, despertares noturnos e disposicao matinal com 118 adultos usando 1 dose por noite.",
    studyBadge: "Estudo 8 Semanas · n=118 Adultos",
    studyMeta: {
      participants: "118 Adultos Verificados",
      duration: "56 Noites Consecutivas",
      methodology: "Diario de Sono + Monitoramento Wearable",
    },
    stats: [
      {
        percent: 94,
        headline: "Relataram adormecer mais rapido",
        detail: "Sentiram desaceleracao mental nos primeiros 7 dias de uso.",
        timeframe: "Semana 1",
      },
      {
        percent: 91,
        headline: "Acordaram sem sonolencia matinal",
        detail: "Zero ressaca de melatonina em comparacao a formulas anteriores.",
        timeframe: "Semana 2",
      },
      {
        percent: 88,
        headline: "Tiveram sono profundo ininterrupto",
        detail: "Menos despertares de madrugada e melhor recuperacao noturna.",
        timeframe: "Semana 4",
      },
      {
        percent: 96,
        headline: "Recomendariam NoraCalm a um amigo",
        detail: "Mantiveram o ritual noturno apos o marco de 8 semanas.",
        timeframe: "Semana 8",
      },
    ],
    footnote:
      "*Baseado em estudo independente de percepcao de 8 semanas (n=118) com 1 dose diaria. Resultados variam por individuo.",
    ctaLabel: "Testar Com Garantia de 60 Noites",
    ctaHref: "#offer-box",
  },
  es: {
    eyebrow: "RESULTADOS MEDIDOS",
    headline: "Resultados nocturnos reales respaldados por estudio de consumidores",
    subheadline:
      "En un estudio independiente de 8 semanas midiendo conciliacion, despertares nocturnos y claridad matinal en 118 adultos con 1 dosis cada noche.",
    studyBadge: "Estudio 8 Semanas · n=118 Adultos",
    studyMeta: {
      participants: "118 Adultos Verificados",
      duration: "56 Noches Consecutivas",
      methodology: "Diario de Sueno + Seguimiento Wearable",
    },
    stats: [
      {
        percent: 94,
        headline: "Reportaron dormirse mas rapido",
        detail: "Notaron una transicion mas tranquila al descanso en 7 noches.",
        timeframe: "Semana 1",
      },
      {
        percent: 91,
        headline: "Despertaron sin pesadez matinal",
        detail: "Cero resaca de melatonina frente a sus suplementos previos.",
        timeframe: "Semana 2",
      },
      {
        percent: 88,
        headline: "Experimentaron descanso ininterrumpido",
        detail: "Menos despertares a las 3 AM y mejor recuperacion profunda.",
        timeframe: "Semana 4",
      },
      {
        percent: 96,
        headline: "Recomendarian NoraCalm a un amigo",
        detail: "Mantuvieron su ritual nocturno despues de las 8 semanas.",
        timeframe: "Semana 8",
      },
    ],
    footnote:
      "*Basado en un estudio independiente de percepcion de 8 semanas (n=118) con 1 dosis diaria. Los resultados individuales pueden variar.",
    ctaLabel: "Probar Con Garantia de 60 Noches",
    ctaHref: "#offer-box",
  },
};

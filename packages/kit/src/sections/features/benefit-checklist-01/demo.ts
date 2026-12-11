export type BenefitChecklistLocale = "en" | "pt-BR" | "es";

export interface BenefitChecklistItem {
  title: string;
  description: string;
}

export interface BenefitChecklistData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  visualBadge: string;
  visualTitle: string;
  imageSrc?: string;
  imageAlt?: string;
  visualMetrics: Array<{ label: string; value: string }>;
  benefits: BenefitChecklistItem[];
  ctaLabel: string;
  ctaHref: string;
  reassuranceLine: string;
}

export const BENEFIT_CHECKLIST_DEMO: Record<
  BenefitChecklistLocale,
  BenefitChecklistData
> = {
  en: {
    eyebrow: "WHY THIS EVENING RITUAL WORKS",
    headline: "One 30-second nightly drink replaces four pill bottles",
    subheadline:
      "Formulated with clinical nutritionists to support all four stages of restorative sleep — without synthetic hormones or morning fog.",
    visualBadge: "30-Minute Wind-Down",
    visualTitle: "How 1 Scoop Works Overnight",
    imageAlt: "Evening ritual product lifestyle view",
    visualMetrics: [
      { label: "Min 15–30", value: "Alpha-wave calm" },
      { label: "Hours 1–5", value: "Deep slow-wave" },
      { label: "6:30 AM", value: "Clear wake-up" },
    ],
    benefits: [
      {
        title: "Fall asleep naturally without racing thoughts",
        description:
          "200mg L-Theanine + 50mg Apigenin quiet evening stress signals in under 30 minutes.",
      },
      {
        title: "Stay asleep past the dreaded 3 AM wake-up",
        description:
          "1,500mg free-form Glycine supports core temperature drop for unbroken deep sleep.",
      },
      {
        title: "Wake up clear-headed with zero melatonin hangover",
        description:
          "100% hormone-free formula never suppresses your body's natural morning cortisol rise.",
      },
      {
        title: "Gentle on sensitive stomachs every single night",
        description:
          "Triple-chelated Magnesium Bisglycinate avoids the digestive upset of cheap oxide or citrate.",
      },
      {
        title: "Mixes smoothly in warm or cold water in 5 seconds",
        description:
          "Light botanical tart-cherry flavor with 0g sugar, 0 artificial sweeteners, and 10 calories.",
      },
    ],
    ctaLabel: "Unlock Up To 48% Off Today",
    ctaHref: "#offer-box",
    reassuranceLine: "60-Night Guarantee · Free Tracked Shipping",
  },
  "pt-BR": {
    eyebrow: "POR QUE ESTE RITUAL FUNCIONA",
    headline: "Uma bebida de 30 segundos substitui quatro frascos de capsulas",
    subheadline:
      "Desenvolvido com nutricionistas clinicos para apoiar todas as fases do sono reparador — sem hormonios sinteticos ou peso ao acordar.",
    visualBadge: "Relaxamento em 30 Min",
    visualTitle: "Como 1 Dose Age Durante a Noite",
    imageAlt: "Ritual noturno na bancada",
    visualMetrics: [
      { label: "Min 15–30", value: "Calma ondas alfa" },
      { label: "Horas 1–5", value: "Sono profundo" },
      { label: "6h30", value: "Despertar limpo" },
    ],
    benefits: [
      {
        title: "Adormeca naturalmente sem mente acelerada",
        description:
          "200mg de L-Teanina + 50mg de Apigenina acalmam o estresse noturno em menos de 30 minutos.",
      },
      {
        title: "Durma direto sem os despertares das 3h da manha",
        description:
          "1.500mg de Glicina livre apoiam o ajuste termico corporal para sono profundo continuo.",
      },
      {
        title: "Acorde lucido com zero ressaca de melatonina",
        description:
          "Formula 100% livre de hormonios que preserva sua energia natural logo ao acordar.",
      },
      {
        title: "Suave para estomagos sensiveis todas as noites",
        description:
          "Magnesio Bisglicinato triplo quelado evita o desconforto de oxidos e citratos comuns.",
      },
      {
        title: "Dissolve em agua morna ou gelada em 5 segundos",
        description:
          "Sabor suave de cereja acida com 0g acucar, zero adocantes artificiais e apenas 10 calorias.",
      },
    ],
    ctaLabel: "Desbloquear Ate 48% Off Hoje",
    ctaHref: "#offer-box",
    reassuranceLine: "Garantia de 60 Noites · Frete Rastreado Gratis",
  },
  es: {
    eyebrow: "POR QUE FUNCIONA ESTE RITUAL",
    headline: "Una bebida de 30 segundos reemplaza cuatro botes de capsulas",
    subheadline:
      "Formulado con nutricionistas clinicos para apoyar cada fase del sueno reparador — sin hormonas sinteticas ni pesadez matinal.",
    visualBadge: "Calma en 30 Min",
    visualTitle: "Como Actua 1 Dosis Por La Noche",
    imageAlt: "Ritual nocturno de preparacion",
    visualMetrics: [
      { label: "Min 15–30", value: "Calma ondas alfa" },
      { label: "Horas 1–5", value: "Sueno profundo" },
      { label: "6:30 AM", value: "Despertar lucido" },
    ],
    benefits: [
      {
        title: "Duermete sin dar vueltas ni mente acelerada",
        description:
          "200mg de L-Teanina + 50mg de Apigenina calman las senales de estres en menos de 30 minutos.",
      },
      {
        title: "Descansa de tiron sin despertar a las 3 AM",
        description:
          "1.500mg de Glicina libre favorecen el descenso termico clave para el descanso profundo.",
      },
      {
        title: "Despierta despejado con cero resaca de melatonina",
        description:
          "Formula 100% libre de hormonas que respeta tu energia natural desde el primer minuto.",
      },
      {
        title: "Suave con estomagos sensibles cada noche",
        description:
          "Magnesio Bisglicinato triple quelado sin las molestias del oxido o citrato generico.",
      },
      {
        title: "Se disuelve en agua tibia o fria en 5 segundos",
        description:
          "Delicioso toque de cereza acida con 0g azucar, cero edulcorantes artificiales y 10 kcal.",
      },
    ],
    ctaLabel: "Desbloquear Hasta 48% Dto Hoy",
    ctaHref: "#offer-box",
    reassuranceLine: "Garantia de 60 Noches · Envio Gratis",
  },
};

export type RiskReversalLocale = "en" | "pt-BR" | "es";

export interface RiskReversalData {
  sealDays: string;
  sealSub: string;
  eyebrow: string;
  headline: string;
  body: string;
  steps: Array<{ step: string; title: string; detail: string }>;
  ctaLabel: string;
  ctaHref: string;
  supportNote: string;
}

export const RISK_REVERSAL_DEMO: Record<RiskReversalLocale, RiskReversalData> = {
  en: {
    sealDays: "60",
    sealSub: "NIGHT GUARANTEE",
    eyebrow: "ZERO-RISK PROMISE",
    headline: "Sleep noticeably deeper within 60 nights—or every penny back.",
    body: "Put NoraCalm through two full months of real nights. Even if you finish the entire jar and don't wake up feeling calmer and sharper, email our team once and we refund 100% within 48 hours. No hoops, no restocking fees.",
    steps: [
      {
        step: "01",
        title: "Try It For 60 Full Nights",
        detail: "Take 1 scoop nightly and watch your sleep quality climb.",
      },
      {
        step: "02",
        title: "Even Empty Jars Qualify",
        detail: "No awkward return shipping required on your first opened jar.",
      },
      {
        step: "03",
        title: "Full Refund In 48 Hours",
        detail: "One short message to support@noracalm.example settles it fast.",
      },
    ],
    ctaLabel: "Try Risk-Free Today",
    ctaHref: "#offer-box",
    supportNote: "98.7% of first-time customers keep their ritual · Zero hidden auto-bill traps",
  },
  "pt-BR": {
    sealDays: "60",
    sealSub: "NOITES DE GARANTIA",
    eyebrow: "PROMESSA RISCO ZERO",
    headline: "Durma profundamente em ate 60 noites—ou devolvemos 100% do valor.",
    body: "Teste NoraCalm por dois meses inteiros na sua rotina real. Mesmo que voce use o pote ate o fim e nao acorde mais descansado, envie um unico e-mail e reembolsamos 100% em ate 48 horas. Sem burocracia.",
    steps: [
      {
        step: "01",
        title: "Teste Por 60 Noites Inteiras",
        detail: "Tome 1 dose por noite e acompanhe a evolucao do seu descanso.",
      },
      {
        step: "02",
        title: "Ate Potes Vazios Contam",
        detail: "Voce nao precisa devolver o primeiro pote aberto.",
      },
      {
        step: "03",
        title: "Reembolso Em 48 Horas",
        detail: "Uma mensagem simples para suporte@noracalm.example resolve tudo.",
      },
    ],
    ctaLabel: "Testar Sem Risco Agora",
    ctaHref: "#offer-box",
    supportNote: "98,7% dos clientes mantem o ritual · Cancelamento em 1 clique",
  },
  es: {
    sealDays: "60",
    sealSub: "NOCHES DE GARANTIA",
    eyebrow: "PROMESA SIN RIESGO",
    headline: "Descansa mas profundo en 60 noches—o te devolvemos cada centimo.",
    body: "Pon a prueba NoraCalm durante dos meses completos. Incluso si terminas el envase entero y no despiertas mas despejado, escribenos una sola vez y te reembolsamos el 100% en 48 horas. Sin preguntas.",
    steps: [
      {
        step: "01",
        title: "Pruebalo 60 Noches Completas",
        detail: "Toma 1 dosis cada noche y observa tu recuperacion.",
      },
      {
        step: "02",
        title: "Incluso Envases Vacios",
        detail: "Sin devoluciones incomodas en tu primer envase abierto.",
      },
      {
        step: "03",
        title: "Reembolso En 48 Horas",
        detail: "Un mensaje breve a soporte@noracalm.example lo resuelve al instante.",
      },
    ],
    ctaLabel: "Probar Sin Riesgo Hoy",
    ctaHref: "#offer-box",
    supportNote: "El 98,7% de clientes mantiene su ritual · Sin permanencias ocultas",
  },
};

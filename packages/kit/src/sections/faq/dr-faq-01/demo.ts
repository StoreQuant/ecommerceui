export type DrFaqLocale = "en" | "pt-BR" | "es";

export interface DrFaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface DrFaqData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  items: DrFaqItem[];
  bottomPrompt: string;
  ctaLabel: string;
  ctaHref: string;
}

export const DR_FAQ_DEMO: Record<DrFaqLocale, DrFaqData> = {
  en: {
    eyebrow: "COMMON QUESTIONS",
    headline: "Everything you want to know before your first night",
    subheadline:
      "Clear, straight answers on ingredients, taste, shipping speed, and our 60-night money-back promise.",
    items: [
      {
        id: "q1",
        category: "Results",
        question: "How quickly will I notice a difference in my sleep?",
        answer:
          "Most buyers feel the L-Theanine and Apigenin calm within 25 to 40 minutes on Night 1. Deeper, uninterrupted slow-wave sleep scores typically build over nights 5 to 14 as your cellular magnesium levels replenish.",
      },
      {
        id: "q2",
        category: "Formula",
        question: "Will this make me feel groggy or sedated in the morning?",
        answer:
          "No. NoraCalm contains 0mg of melatonin and zero sedatives. Because it supports your body's natural GABA and temperature-drop mechanisms instead of overriding your hormones, 91% of trial participants reported waking up sharper.",
      },
      {
        id: "q3",
        category: "Taste",
        question: "What does it taste like and how do I mix it?",
        answer:
          "It has a light, naturally tart Montmorency cherry and chamomile finish with 0g added sugar. Stir or froth 1 scoop into 8 oz of warm or cold water 30 minutes before bed.",
      },
      {
        id: "q4",
        category: "Subscription",
        question: "How easy is it to cancel or pause Subscribe & Save?",
        answer:
          "Takes under 10 seconds with zero phone calls. Every order confirmation includes a direct magic link to skip a month, swap frequency, or cancel in one click.",
      },
      {
        id: "q5",
        category: "Guarantee",
        question: "How does the 60-Night Money-Back Guarantee work?",
        answer:
          "Try it for up to 60 nights from delivery. If you are not thrilled with how deeply you rest—even if the jar is completely empty—reply to your receipt email and we refund 100% within 48 hours.",
      },
      {
        id: "q6",
        category: "Shipping",
        question: "How fast does my order ship?",
        answer:
          "Orders placed before 2 PM dispatch the same business day from our climate-controlled US fulfillment hub. Standard tracked delivery arrives in 2 to 4 business days.",
      },
    ],
    bottomPrompt: "Still deciding which supply fits your routine?",
    ctaLabel: "Choose Your Risk-Free Bundle",
    ctaHref: "#offer-box",
  },
  "pt-BR": {
    eyebrow: "DUVIDAS FREQUENTES",
    headline: "Tudo o que voce precisa saber antes da primeira noite",
    subheadline:
      "Respostas diretas sobre ativos, sabor, prazo de envio e nossa garantia total de 60 noites.",
    items: [
      {
        id: "q1",
        category: "Resultados",
        question: "Em quanto tempo percebo diferenca no meu sono?",
        answer:
          "A maioria sente o relaxamento da L-Teanina e Apigenina em 25 a 40 minutos ja na primeira noite. O aumento do sono profundo continuo se consolida entre as noites 5 e 14 conforme o magnesio e reposto.",
      },
      {
        id: "q2",
        category: "Formula",
        question: "Vou acordar com sono pesado ou sensacao de sedacao?",
        answer:
          "Nao. NoraCalm tem 0mg de melatonina e zero sedativos. Por apoiar o ciclo natural do organismo sem sobrecarga hormonal, 91% dos participantes relataram acordar com a mente mais limpa.",
      },
      {
        id: "q3",
        category: "Sabor",
        question: "Qual e o sabor e como devo preparar?",
        answer:
          "Sabor leve e refrescante de cereja acida com toque de camomila e 0g de acucar. Misture 1 dose em 240ml de agua morna ou gelada 30 minutos antes de deitar.",
      },
      {
        id: "q4",
        category: "Assinatura",
        question: "Posso pausar ou cancelar a assinatura facilmente?",
        answer:
          "Sim, em menos de 10 segundos e sem ligacoes. Todo pedido inclui um link direto para pular o mes, alterar a frequencia ou cancelar em 1 clique.",
      },
      {
        id: "q5",
        category: "Garantia",
        question: "Como funciona a Garantia de 60 Noites?",
        answer:
          "Voce tem 60 dias apos o recebimento para testar na sua rotina. Mesmo com o primeiro pote vazio, basta responder ao e-mail do pedido para receber 100% de reembolso em ate 48h.",
      },
      {
        id: "q6",
        category: "Envio",
        question: "Qual o prazo de despacho e entrega?",
        answer:
          "Pedidos confirmados ate as 14h sao despachados no mesmo dia util com codigo de rastreio completo.",
      },
    ],
    bottomPrompt: "Ainda em duvida sobre qual kit escolher?",
    ctaLabel: "Escolher Meu Kit Sem Risco",
    ctaHref: "#offer-box",
  },
  es: {
    eyebrow: "PREGUNTAS FRECUENTES",
    headline: "Todo lo que quieres saber antes de tu primera noche",
    subheadline:
      "Respuestas directas sobre ingredientes, sabor, envio y nuestra promesa de garantia de 60 noches.",
    items: [
      {
        id: "q1",
        category: "Resultados",
        question: "Cuanto tardare en notar cambios en mi descanso?",
        answer:
          "La mayoria siente la calma de la L-Teanina y la Apigenina en 25 a 40 minutos desde la primera noche. El descanso profundo sostenido suele consolidarse entre las noches 5 y 14.",
      },
      {
        id: "q2",
        category: "Formula",
        question: "Me dejara pesado o sedado por la manana?",
        answer:
          "No. NoraCalm contiene 0mg de melatonina y cero sedantes. Al trabajar con tus mecanismos naturales de descanso, el 91% de los participantes desperto mas lucido.",
      },
      {
        id: "q3",
        category: "Sabor",
        question: "A que sabe y como se prepara?",
        answer:
          "Tiene un perfil suave de cereza acida y manzanilla con 0g de azucar anadido. Disuelve 1 dosis en 240 ml de agua tibia o fria 30 minutos antes de acostarte.",
      },
      {
        id: "q4",
        category: "Suscripcion",
        question: "Es facil pausar o cancelar Suscribete y Ahorra?",
        answer:
          "Tarda menos de 10 segundos y sin llamadas. Cada confirmacion incluye un enlace directo para saltar un envio o cancelar en un solo clic.",
      },
      {
        id: "q5",
        category: "Garantia",
        question: "Como funciona la Garantia de 60 Noches?",
        answer:
          "Pruebalo hasta 60 noches desde la entrega. Incluso si terminas el envase, responde al correo de tu pedido y te devolvemos el 100% en 48 horas.",
      },
      {
        id: "q6",
        category: "Envio",
        question: "Cuanto tarda en llegar mi pedido?",
        answer:
          "Los pedidos antes de las 14:00 salen el mismo dia laborable con seguimiento completo y entrega habitual en 2 a 4 dias.",
      },
    ],
    bottomPrompt: "Listo para elegir el pack ideal para tu rutina?",
    ctaLabel: "Elegir Mi Pack Sin Riesgo",
    ctaHref: "#offer-box",
  },
};

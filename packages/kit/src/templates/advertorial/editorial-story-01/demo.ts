import type { TierOption } from "../../../selectors/tier-selector";

export type AdvertorialLocale = "en" | "pt-BR" | "es";

export interface AdvertorialChapter {
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
}

export interface AdvertorialComment {
  id: string;
  author: string;
  avatarSrc: string;
  verifiedLabel: string;
  timeAgo: string;
  body: string;
  likes: number;
}

export interface EditorialStoryData {
  currency: string;
  disclosureTag: string;
  mastheadName: string;
  mastheadSub: string;
  breadcrumb: string;
  headlinePrefix: string;
  headlineAccent: string;
  deck: string;
  authorName: string;
  authorCredentials: string;
  authorAvatarSrc: string;
  readMeta: string;
  heroImage: {
    src: string;
    alt: string;
    caption: string;
  };
  openingChapters: AdvertorialChapter[];
  problemSplit: {
    kicker: string;
    heading: string;
    symptoms: string[];
    takeawayBold: string;
    takeawayRest: string;
    imageSrc: string;
    imageAlt: string;
  };
  solutionSplit: {
    kicker: string;
    heading: string;
    benefits: string[];
    takeawayBold: string;
    takeawayRest: string;
    imageSrc: string;
    imageAlt: string;
  };
  closingChapters: AdvertorialChapter[];
  clinicalQuote: {
    quote: string;
    attribution: string;
    credentials: string;
  };
  studyBox: {
    badge: string;
    title: string;
    body: string;
    metrics: Array<{ value: string; label: string }>;
  };
  stickyCard: {
    badge: string;
    productImageSrc: string;
    productImageAlt: string;
    productName: string;
    rating: string;
    priceLine: string;
    compareAtLine: string;
    perks: string[];
    ctaLabel: string;
    guaranteeNote: string;
  };
  endOffer: {
    badge: string;
    title: string;
    subtitle: string;
    ratingLine: string;
    productImageSrc: string;
    productImageAlt: string;
    lifestyleImageSrc: string;
    lifestyleImageAlt: string;
    perks: string[];
    tiers: TierOption[];
    assurances: string[];
    addedMessage: string;
  };
  commentsTitle: string;
  helpfulLabel: string;
  comments: AdvertorialComment[];
  disclaimer: string;
}

export const EDITORIAL_STORY_DEMO: Record<
  AdvertorialLocale,
  EditorialStoryData
> = {
  en: {
    currency: "USD",
    disclosureTag: "ADVERTORIAL · SPONSORED BY SOLERA BOTANICALS",
    mastheadName: "THE DAILY VITALITY JOURNAL",
    mastheadSub: "Applied Nutrition & Circadian Energy Reporting",
    breadcrumb: "Daily Energy › Adaptogen Nutrition › Afternoon Fatigue",
    headlinePrefix: "Why Does Afternoon Fatigue Hit So Hard",
    headlineAccent: "After 35?",
    deck: "You reach for a second cup of coffee just to feel like yourself again — but nutrition researchers say that exact midday caffeine spike may be the reason your energy collapses by 3 PM.",
    authorName: "Claire Holloway, RD",
    authorCredentials: "Senior Nutrition Correspondent · Fact-Checked",
    authorAvatarSrc: "/placeholders/square-1x1.svg",
    readMeta: "5 min read · 61,400 readers",
    heroImage: {
      src: "/placeholders/wide-16x9.svg",
      alt: "Hands pouring golden botanical adaptogen tonic over ice and dried citrus in a ribbed glass on a sunlit wooden table",
      caption:
        "A growing wave of busy adults over 35 are swapping their harsh afternoon caffeine refill for a non-crash botanical tonic built around L-theanine, rhodiola, and chelated minerals.",
    },
    openingChapters: [
      {
        heading: "The 3 PM Wall Nobody Warns You About",
        paragraphs: [
          "In your twenties, a single morning espresso carried you cleanly past dinner. Then somewhere past 35, the math quietly changes.",
          "You start the morning motivated. By 1:30 PM your focus turns fuzzy. By 3 PM you are rereading the same email three times, craving something sweet, and wondering how you still have half a day left.",
          "The instinct is always the same: pour a heavier coffee, grab a sugary energy drink, and push through. It buys you forty-five minutes of jittery momentum — followed by a deeper crash and a wired, restless brain when your head finally hits the pillow at 11 PM.",
        ],
      },
    ],
    problemSplit: {
      kicker: "Does this sound familiar?",
      heading: "By noon, you're already running on empty",
      symptoms: [
        "Crashing at 3 PM right in the middle of your workday",
        "Waking up wired at 2 AM even after an exhausting day",
        "Reaching for sugar or a third coffee just to stay sharp",
        "A heavy afternoon fog that no weekend nap seems to fix",
      ],
      takeawayBold: "She woke up already drained.",
      takeawayRest:
        "Then changing one daily cup reset her entire afternoon rhythm.",
      imageSrc: "/placeholders/portrait-4x5.svg",
      imageAlt:
        "Woman in her late 30s resting her cheek in her hand by a sunlit window next to a half-empty coffee mug in mid-afternoon",
    },
    solutionSplit: {
      kicker: "But what if...",
      heading: "Your daily ritual could restore steady clarity",
      benefits: [
        "Calm, even 8-hour focus — zero jitters, zero 3 PM drop-off",
        "2,000mg clinical adaptogen, L-theanine & mineral complex",
        "Gentle on sensitive stomachs with 0g added sugar",
        "Crisp sunlit citrus-botanical pour ready in 15 seconds",
      ],
      takeawayBold: "You didn't give up your favorite ritual.",
      takeawayRest:
        "You simply gave your nervous system the cellular fuel harsh stimulants strip away.",
      imageSrc: "/placeholders/portrait-4x5.svg",
      imageAlt:
        "Refreshed smiling woman in clear-framed glasses enjoying an iced golden botanical tonic by a bright sunlit window",
    },
    closingChapters: [
      {
        heading: "Why Harsh Stimulants Backfire After 35",
        paragraphs: [
          "Caffeine does not create energy — it temporarily blocks adenosine fatigue receptors while nudging cortisol higher. When daily stress, late screens, and poor mineral reserves stack up, those cortisol spikes burn through intracellular magnesium and leave your afternoon focus flat.",
          "That is why nutritionists reviewing modern energy routines look beyond caffeine milligrams. They pair gentle botanical stimulation with 200mg pure L-theanine to smooth beta-wave tension, standardized Rhodiola rosea for stress resilience, and bioavailable chelated magnesium to support steady cellular ATP production.",
        ],
      },
      {
        heading: "Four Back-Label Checks Before Choosing Any Daily Tonic",
        paragraphs: [
          "Skip the front-label promises and inspect the Supplement Facts panel. First: exact milligram disclosure on every active with zero proprietary blends. Second: 200mg L-theanine alongside adaptogenic roots so energy feels calm rather than frantic.",
          "Third: zero added sugar and zero artificial dyes that trigger a blood-sugar rollercoaster two hours later. Fourth: a published third-party Certificate of Analysis verifying purity on every batch.",
          "That four-point checklist is what led our editorial team to Solera Daily Adaptogen Tonic. One golden pour over ice or warm water each morning — and mornings stop borrowing energy from your afternoons.",
        ],
      },
    ],
    clinicalQuote: {
      quote:
        "\"Borrowing tomorrow's energy with heavier caffeine is the fastest way to lock in a 3 PM crash and 2 AM restlessness. When you replenish L-theanine, adaptogens, and chelated minerals together, steady clarity stops feeling like a miracle.\"",
      attribution: "Dr. Elena Vance, PhD",
      credentials: "Nutritional Biochemistry Advisor · Independent Editorial Review",
    },
    studyBox: {
      badge: "CONSUMER PERCEPTION TRACKING · N=124",
      title: "6 Weeks After Upgrading Their Daily Cup",
      body: "Self-reported outcomes from 124 adults aged 35–58 who replaced their second daily coffee with 1 serving of Solera Daily Adaptogen Tonic. Individual results vary.",
      metrics: [
        { value: "93%", label: "Reported steadier focus past 3 PM within 14 days" },
        { value: "90%", label: "Noticed zero afternoon jitters or crash" },
        { value: "87%", label: "Reported calmer evening wind-down by Week 4" },
      ],
    },
    stickyCard: {
      badge: "READER ALLOCATION · UP TO 40% OFF",
      productImageSrc: "/placeholders/landscape-4x3.svg",
      productImageAlt:
        "Amber glass Solera apothecary supplement jar beside a ribbed glass of iced golden botanical tonic and brass scoop",
      productName: "Solera Daily Adaptogen Tonic",
      rating: "4.9/5 · 14,280+ Verified Reviews",
      priceLine: "From $1.16 / serving",
      compareAtLine: "Reg. $1.95 / serving",
      perks: [
        "L-Theanine + Rhodiola + Chelated Magnesium Complex",
        "0g Added Sugar · Third-Party Batch COA",
        "Free Brass Scoop + Frother on 3 & 6-Month Kits",
        "60-Day Empty-Jar Money-Back Guarantee",
      ],
      ctaLabel: "Check Reader Pricing",
      guaranteeNote: "60-day empty-jar guarantee · Ships in 24h",
    },
    endOffer: {
      badge: "READER OFFER · DIRECT ALLOCATION",
      title: "Run Your Own 60-Day Afternoon Energy Test",
      subtitle:
        "Select your supply below. Every kit is backed by our 60-day empty-jar guarantee with one-click subscription control.",
      ratingLine: "4.9 / 5 · 14,280+ Verified Customers",
      productImageSrc: "/placeholders/landscape-4x3.svg",
      productImageAlt:
        "Solera Daily Adaptogen Tonic amber jar with ribbed glass of golden tonic and brass scoop",
      lifestyleImageSrc: "/placeholders/landscape-3x2.svg",
      lifestyleImageAlt:
        "Pouring golden botanical tonic over ice and citrus on a sunlit wooden table",
      perks: [
        "Full open-label dosing with zero proprietary blends",
        "Ships free on 3-month and 6-month reader kits",
        "Skip, pause, or cancel online in one click anytime",
      ],
      tiers: [
        {
          id: "solera-1",
          title: "1-Month Supply",
          subtitle: "30 daily servings",
          quantity: 1,
          servings: 30,
          priceCents: 4900,
          compareAtCents: 5900,
        },
        {
          id: "solera-3",
          title: "3-Month Ritual",
          subtitle: "90 daily servings",
          quantity: 3,
          servings: 90,
          priceCents: 11900,
          compareAtCents: 17700,
          badge: "Most popular",
          freeGiftLabel: "Includes free brass scoop + electric frother",
          defaultSelected: true,
        },
        {
          id: "solera-6",
          title: "6-Month Supply",
          subtitle: "180 daily servings",
          quantity: 6,
          servings: 180,
          priceCents: 20900,
          compareAtCents: 35400,
          badge: "Best value",
          freeGiftLabel: "Includes free brass scoop, frother + priority shipping",
        },
      ],
      assurances: [
        "60-day empty-jar guarantee",
        "Free US shipping on 3 & 6-month kits",
      ],
      addedMessage: "Reader allocation reserved — ready for checkout.",
    },
    commentsTitle: "Reader Discussion (4)",
    helpfulLabel: "Helpful",
    comments: [
      {
        id: "c1",
        author: "Rachel B.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Verified Reader",
        timeAgo: "3 hours ago",
        body: "The 3 PM wall plus waking up wired at 2 AM described my entire past year. Ordered the 3-month kit after reading this. Week one felt calmer, and by week three I realized I hadn't reached for an afternoon iced coffee once.",
        likes: 42,
      },
      {
        id: "c2",
        author: "Tom H.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Verified Reader",
        timeAgo: "7 hours ago",
        body: "Skeptical at first because most energy powders taste artificial and wreck my stomach. This actually tastes like crisp citrus tea over ice and keeps me sharp through 5 PM client calls without the shaky hands.",
        likes: 29,
      },
      {
        id: "c3",
        author: "Sandra L.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Verified Reader",
        timeAgo: "14 hours ago",
        body: "Just checked the selector at the bottom — the brass scoop and frother unlocked automatically on the 3-month ritual kit. Love that you can toggle Subscribe & Save off if you prefer a single purchase.",
        likes: 21,
      },
      {
        id: "c4",
        author: "David K.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Verified Reader",
        timeAgo: "1 day ago",
        body: "Turned 41 last fall and couldn't figure out why my second espresso made me more tired instead of awake. Swapping to this at 10 AM fixed both my afternoon slump and my evening wind-down.",
        likes: 18,
      },
    ],
    disclaimer:
      "ADVERTORIAL AND NOT AN INDEPENDENT NEWS ARTICLE. Synthetic EcommerceUI Demo Content. Not medical advice and not intended to diagnose, treat, cure, or prevent any disease. Individual results vary.",
  },
  "pt-BR": {
    currency: "BRL",
    disclosureTag: "PUBLIEEDITORIAL · PATROCINADO POR SOLERA BOTANICALS",
    mastheadName: "JORNAL DE VITALIDADE DIARIA",
    mastheadSub: "Nutricao Aplicada e Energia Circadiana",
    breadcrumb: "Energia Diaria › Nutricao Adaptogena › Fadiga da Tarde",
    headlinePrefix: "Por Que a Fadiga da Tarde Bate Tao Forte",
    headlineAccent: "Depois dos 35?",
    deck: "Voce recorre ao segundo cafe so para voltar a se sentir produtivo — mas pesquisadores em nutricao apontam que esse pico de cafeina pode ser o motivo da sua energia despencar as 15h.",
    authorName: "Clara Holloway, CRN",
    authorCredentials: "Correspondente Senior de Nutricao · Revisao Editorial",
    authorAvatarSrc: "/placeholders/square-1x1.svg",
    readMeta: "5 min de leitura · 61.400 leitores",
    heroImage: {
      src: "/placeholders/wide-16x9.svg",
      alt: "Maos servindo tonico botanico dourado sobre gelo e citrico seco em copo canelado sob luz natural",
      caption:
        "Cada vez mais adultos acima dos 35 estao trocando a recarga agressiva de cafeina da tarde por um tonico botanico estavel com L-teanina, rhodiola e minerais quelados.",
    },
    openingChapters: [
      {
        heading: "O Muro das 15h Sobre o Qual Ninguem Avisa",
        paragraphs: [
          "Aos vinte anos, um unico espresso de manha carregava voce com folga ate o jantar. Depois dos 35, a conta muda silenciosamente.",
          "Voce comeca a manha focado. Por volta das 13h30 a clareza diminui. As 15h voce rele o mesmo e-mail tres vezes, sente vontade de doce e se pergunta como ainda falta metade do dia.",
          "O reflexo e sempre o mesmo: passar um cafe mais forte ou abrir um energetico acucarado. Isso compra quarenta e cinco minutos de agitacao — seguidos por uma queda mais funda e uma mente acelerada as 2h da madrugada.",
        ],
      },
    ],
    problemSplit: {
      kicker: "Isso parece familiar?",
      heading: "Ao meio-dia, voce ja esta no limite da reserva",
      symptoms: [
        "Queda brusca de energia as 15h no meio do expediente",
        "Acordar ligado as 2h da manha mesmo apos um dia exaustivo",
        "Buscar acucar ou o terceiro cafe so para manter o foco",
        "Um cansaco profundo que nenhuma soneca no fim de semana resolve",
      ],
      takeawayBold: "Ela ja acordava drenada.",
      takeawayRest:
        "Ate que trocar uma unica xicara diaria mudou completamente suas tardes.",
      imageSrc: "/placeholders/portrait-4x5.svg",
      imageAlt:
        "Mulher perto dos 40 anos apoiando o rosto na mao perto de janela iluminada ao lado de xicara de cafe",
    },
    solutionSplit: {
      kicker: "Mas e se...",
      heading: "Seu ritual diario pudesse restaurar energia estavel",
      benefits: [
        "Clareza constante por 8 horas — sem tremor, sem queda as 15h",
        "2.000mg de complexo clinico de adaptogenos, L-teanina e minerais",
        "Suave para o estomago com 0g de acucar adicionado",
        "Sabor citrico botanico refrescante pronto em 15 segundos",
      ],
      takeawayBold: "Voce nao abriu mao do seu ritual favorito.",
      takeawayRest:
        "Apenas entregou ao sistema nervoso o suporte celular que estimulantes agressivos consomem.",
      imageSrc: "/placeholders/portrait-4x5.svg",
      imageAlt:
        "Mulher sorridente de oculos claros aproveitando um copo de tonico botanico dourado gelado na luz da manha",
    },
    closingChapters: [
      {
        heading: "Por Que Estimulantes Fortes Cobram Juros Depois dos 35",
        paragraphs: [
          "Cafeina nao cria energia real — ela bloqueia temporariamente receptores de fadiga enquanto eleva o cortisol. Quando rotina intensa, telas noturnas e baixas reservas minerais se acumulam, esses picos esgotam o magnesio intracelular e derrubam seu rendimento vespertino.",
          "Por isso nutricionistas combinam estimulo botanico suave com 200mg de L-teanina pura para estabilizar o foco, Rhodiola rosea padronizada para resiliencia ao estresse e magnesio quelado biodisponivel.",
        ],
      },
      {
        heading: "Quatro Checagens de Rotulo Antes de Escolher Seu Tonico",
        paragraphs: [
          "Ignore promessas na frente do pote e leia o verso. Primeiro: miligramas exatos publicados sem blends proprietarios. Segundo: 200mg de L-teanina junto aos adaptogenos para energia limpa sem agitacao.",
          "Terceiro: zero acucar adicionado e zero corantes artificiais. Quarto: laudo COA de laboratorio independente publicado por lote.",
          "Foi esse checklist de quatro pontos que levou nossa redacao ao Solera Tonico Adaptogeno Diario. Uma medida dourada sobre gelo ou agua morna toda manha.",
        ],
      },
    ],
    clinicalQuote: {
      quote:
        "\"Pegar energia emprestada do amanha com cafeina mais pesada e o caminho mais rapido para travar a queda das 15h e a insonia das 2h. Quando voce repoe L-teanina, adaptogenos e minerais quelados juntos, clareza estavel volta a ser natural.\"",
      attribution: "Dra. Elena Vance, PhD",
      credentials: "Consultora em Bioquimica Nutricional · Revisao Editorial",
    },
    studyBox: {
      badge: "ACOMPANHAMENTO DE PERCEPCAO · N=124",
      title: "6 Semanas Apos Atualizar a Xicara Diaria",
      body: "Relatos de 124 adultos de 35 a 58 anos que trocaram o segundo cafe diario por 1 dose de Solera Tonico Adaptogeno Diario. Resultados individuais variam.",
      metrics: [
        { value: "93%", label: "Relataram foco estavel apos as 15h em 14 dias" },
        { value: "90%", label: "Notaram zero tremor ou queda vespertina" },
        { value: "87%", label: "Desligamento noturno mais sereno na Semana 4" },
      ],
    },
    stickyCard: {
      badge: "ALOCACAO LEITOR · ATE 40% OFF",
      productImageSrc: "/placeholders/landscape-4x3.svg",
      productImageAlt:
        "Frasco ambar Solera ao lado de copo canelado com tonico botanico dourado e medidor dourado",
      productName: "Solera Tonico Adaptogeno",
      rating: "4,9/5 · 14.280+ Avaliacoes Verificadas",
      priceLine: "A partir de R$ 5,80 / dose",
      compareAtLine: "De R$ 9,75 / dose",
      perks: [
        "L-Teanina + Rhodiola + Magnesio Quelado",
        "0g Acucar Adicionado · Laudo COA por Lote",
        "Medidor + Mixer Gratis nos Kits 3 e 6 Meses",
        "Garantia de 60 Dias Mesmo Pote Vazio",
      ],
      ctaLabel: "Ver Precos de Leitor",
      guaranteeNote: "Garantia de 60 dias pote vazio · Envio em 24h",
    },
    endOffer: {
      badge: "OFERTA DE LEITOR · ALOCACAO DIRETA",
      title: "Faca Seu Proprio Teste de 60 Dias de Energia Vespertina",
      subtitle:
        "Escolha seu kit abaixo. Todo pedido conta com garantia de 60 dias em pote vazio e controle da assinatura em 1 clique.",
      ratingLine: "4,9 / 5 · 14.280+ Clientes Verificados",
      productImageSrc: "/placeholders/landscape-4x3.svg",
      productImageAlt:
        "Frasco ambar Solera com copo de tonico dourado e medidor de latao",
      lifestyleImageSrc: "/placeholders/landscape-3x2.svg",
      lifestyleImageAlt:
        "Servindo tonico botanico dourado sobre gelo e citrico em mesa iluminada",
      perks: [
        "Rotulo 100% aberto sem blends proprietarios",
        "Frete gratis nos kits de 3 e 6 meses",
        "Pause, pule ou cancele online em 1 clique",
      ],
      tiers: [
        {
          id: "solera-1",
          title: "Kit 1 Mes",
          subtitle: "30 doses diarias",
          quantity: 1,
          servings: 30,
          priceCents: 24500,
          compareAtCents: 29500,
        },
        {
          id: "solera-3",
          title: "Ritual 3 Meses",
          subtitle: "90 doses diarias",
          quantity: 3,
          servings: 90,
          priceCents: 59400,
          compareAtCents: 88500,
          badge: "Mais popular",
          freeGiftLabel: "Inclui medidor dourado + mixer eletrico gratis",
          defaultSelected: true,
        },
        {
          id: "solera-6",
          title: "Kit 6 Meses",
          subtitle: "180 doses diarias",
          quantity: 6,
          servings: 180,
          priceCents: 104400,
          compareAtCents: 177000,
          badge: "Melhor valor",
          freeGiftLabel: "Inclui medidor, mixer eletrico + envio prioritario",
        },
      ],
      assurances: [
        "Garantia de 60 dias pote vazio",
        "Frete gratis nos kits de 3 e 6 meses",
      ],
      addedMessage: "Alocacao de leitor reservada — pronta para finalizar.",
    },
    commentsTitle: "Comentarios dos Leitores (4)",
    helpfulLabel: "Util",
    comments: [
      {
        id: "c1",
        author: "Raquel B.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Leitora Verificada",
        timeAgo: "ha 3 horas",
        body: "O muro das 15h junto com acordar ligada as 2h descreveu exatamente meu ultimo ano. Pedi o kit de 3 meses. Na terceira semana percebi que nao precisei do cafe gelado da tarde nenhuma vez.",
        likes: 42,
      },
      {
        id: "c2",
        author: "Tomas H.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Leitor Verificado",
        timeAgo: "ha 7 horas",
        body: "Estava cetico porque quase todo suplemento energetico tem gosto artificial. Este lembra um cha citrico fresco sobre gelo e segura minha concentracao ate as 17h sem agitacao.",
        likes: 29,
      },
      {
        id: "c3",
        author: "Sandra L.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Leitora Verificada",
        timeAgo: "ha 14 horas",
        body: "Conferi no seletor abaixo: o medidor e o mixer entraram automaticamente no kit de 3 meses. Otimo poder escolher compra unica se preferir.",
        likes: 21,
      },
      {
        id: "c4",
        author: "Diego K.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Leitor Verificado",
        timeAgo: "ha 1 dia",
        body: "Fiz 41 anos recentemente e nao entendia por que o segundo espresso me deixava mais cansado. Trocar para este tonico as 10h resolveu minha tarde e minha noite.",
        likes: 18,
      },
    ],
    disclaimer:
      "ESTE E UM PUBLIEEDITORIAL PATROCINADO E NAO UMA MATERIA JORNALISTICA INDEPENDENTE. Demo Sintetico EcommerceUI. Nao substitui orientacao medica. Resultados individuais variam.",
  },
  es: {
    currency: "EUR",
    disclosureTag: "PUBLIRREPORTAJE · PATROCINADO POR SOLERA BOTANICALS",
    mastheadName: "DIARIO DE VITALIDAD DIARIA",
    mastheadSub: "Nutricion Aplicada y Energia Circadiana",
    breadcrumb: "Energia Diaria › Nutricion Adaptogena › Fatiga Vespertina",
    headlinePrefix: "Por Que La Fatiga De La Tarde Golpea Tan Fuerte",
    headlineAccent: "Despues De Los 35?",
    deck: "Buscas una segunda taza de cafe solo para volver a sentirte tu mismo — pero los investigadores en nutricion advierten que ese pico de cafeina puede ser la causa de tu bajon de las 3 PM.",
    authorName: "Clara Holloway, RD",
    authorCredentials: "Corresponsal Senior de Nutricion · Revisado",
    authorAvatarSrc: "/placeholders/square-1x1.svg",
    readMeta: "5 min de lectura · 61.400 lectores",
    heroImage: {
      src: "/placeholders/wide-16x9.svg",
      alt: "Manos sirviendo tonico botanico dorado sobre hielo y citrico seco en vaso estriado con luz natural",
      caption:
        "Cada vez mas adultos mayores de 35 estan cambiando su recarga agresiva de cafeina por un tonico botanico estable con L-teanina, rhodiola y minerales quelados.",
    },
    openingChapters: [
      {
        heading: "El Muro De Las 3 PM Del Que Nadie Habla",
        paragraphs: [
          "A los veinte anos, un solo espresso matinal te llevaba sin esfuerzo hasta la cena. Pasados los 35, la ecuacion cambia en silencio.",
          "Empiezas la manana con impulso. A la 1:30 PM la claridad se difumina. A las 3 PM relees el mismo correo tres veces, te apetece algo dulce y te preguntas como queda media jornada por delante.",
          "El reflejo siempre es el mismo: un cafe mas cargado o una bebida azucarada. Te da cuarenta y cinco minutos de tension nerviosa — seguidos de un bajon mas profundo y una mente acelerada a las 2 AM.",
        ],
      },
    ],
    problemSplit: {
      kicker: "Te resulta familiar?",
      heading: "Al mediodia ya vas en reserva",
      symptoms: [
        "Desplomarte a las 3 PM en plena jornada laboral",
        "Despertarte acelerado a las 2 AM incluso estando agotado",
        "Buscar azucar o un tercer cafe solo para mantener el foco",
        "Un cansancio profundo que ninguna siesta parece aliviar",
      ],
      takeawayBold: "Ya se levantaba agotada.",
      takeawayRest:
        "Hasta que cambiar una sola taza diaria transformo sus tardes.",
      imageSrc: "/placeholders/portrait-4x5.svg",
      imageAlt:
        "Mujer de casi 40 anos apoyando la mejilla en la mano junto a una ventana luminosa con taza de cafe",
    },
    solutionSplit: {
      kicker: "Pero y si...",
      heading: "Tu ritual diario pudiera devolver claridad estable",
      benefits: [
        "Enfoque sereno de 8 horas — cero nerviosismo, cero bajon a las 3 PM",
        "2.000mg de complejo clinico de adaptogenos, L-teanina y minerales",
        "Suave para el estomago con 0g de azucar anadido",
        "Sabor citrico botanico refrescante listo en 15 segundos",
      ],
      takeawayBold: "No renunciaste a tu ritual diario.",
      takeawayRest:
        "Simplemente diste a tu sistema nervioso el soporte celular que los estimulantes agotan.",
      imageSrc: "/placeholders/portrait-4x5.svg",
      imageAlt:
        "Mujer sonriente con gafas transparentes disfrutando un vaso de tonico botanico dorado con hielo junto a una ventana soleada",
    },
    closingChapters: [
      {
        heading: "Por Que Los Estimulantes Fuertes Fallan Pasados Los 35",
        paragraphs: [
          "La cafeina no fabrica energia real — bloquea temporalmente los receptores de adenosina mientras eleva el cortisol. Cuando el estres diario, las pantallas nocturnas y las bajas reservas minerales coinciden, esos picos agotan el magnesio intracelular.",
          "Por eso los nutricionistas combinan estimulacion botanica suave con 200mg de L-teanina pura, Rhodiola rosea estandarizada para resiliencia al estres y magnesio quelado de alta absorcion.",
        ],
      },
      {
        heading: "Cuatro Comprobaciones De Etiqueta Antes De Elegir",
        paragraphs: [
          "Ignora los reclamos frontales y revisa el dorso. Primero: miligramos exactos publicados sin mezclas propietarias. Segundo: 200mg de L-teanina junto a los adaptogenos para energia serena.",
          "Tercero: cero azucar anadido y cero colorantes artificiales. Cuarto: certificado COA de laboratorio externo publicado en cada lote.",
          "Esa lista de cuatro puntos llevo a nuestra redaccion a Solera Tonico Adaptogeno Diario. Una medida dorada sobre hielo o agua tibia cada manana.",
        ],
      },
    ],
    clinicalQuote: {
      quote:
        "\"Pedir prestada la energia de manana con cafeina mas fuerte es la forma mas rapida de fijar el bajon de las 3 PM y el insomnio de las 2 AM. Cuando repones L-teanina, adaptogenos y minerales quelados juntos, la claridad estable vuelve a ser normal.\"",
      attribution: "Dra. Elena Vance, PhD",
      credentials: "Asesora en Bioquimica Nutricional · Revision Editorial",
    },
    studyBox: {
      badge: "SEGUIMIENTO DE PERCEPCION · N=124",
      title: "6 Semanas Despues De Mejorar Su Taza Diaria",
      body: "Resultados autoinformados de 124 adultos de 35 a 58 anos que sustituyeron su segundo cafe diario por 1 dosis de Solera Tonico Adaptogeno Diario. Los resultados varian.",
      metrics: [
        { value: "93%", label: "Reportaron foco estable tras las 3 PM en 14 dias" },
        { value: "90%", label: "Notaron cero nerviosismo ni bajon vespertino" },
        { value: "87%", label: "Desconexion nocturna mas serena en la Semana 4" },
      ],
    },
    stickyCard: {
      badge: "ASIGNACION LECTOR · HASTA 40% DTO",
      productImageSrc: "/placeholders/landscape-4x3.svg",
      productImageAlt:
        "Frasco ambar Solera junto a vaso estriado de tonico botanico dorado y medidor de laton",
      productName: "Solera Tonico Adaptogeno",
      rating: "4,9/5 · 14.280+ Resenas Verificadas",
      priceLine: "Desde 1,08€ / dosis",
      compareAtLine: "Antes 1,85€ / dosis",
      perks: [
        "L-Teanina + Rhodiola + Magnesio Quelado",
        "0g Azucar Anadido · COA Externo Por Lote",
        "Medidor + Espumador Gratis en Packs 3 y 6 Meses",
        "Garantia de 60 Dias Incluso Envase Vacio",
      ],
      ctaLabel: "Ver Precios De Lector",
      guaranteeNote: "Garantia de 60 dias envase vacio · Envio en 24h",
    },
    endOffer: {
      badge: "OFERTA LECTOR · ASIGNACION DIRECTA",
      title: "Haz Tu Propia Prueba De 60 Dias De Energia Vespertina",
      subtitle:
        "Elige tu suministro abajo. Cada pack incluye garantia de 60 dias incluso envase vacio y control de suscripcion en 1 clic.",
      ratingLine: "4,9 / 5 · 14.280+ Clientes Verificados",
      productImageSrc: "/placeholders/landscape-4x3.svg",
      productImageAlt:
        "Frasco ambar Solera con vaso de tonico dorado y medidor de laton",
      lifestyleImageSrc: "/placeholders/landscape-3x2.svg",
      lifestyleImageAlt:
        "Sirviendo tonico botanico dorado sobre hielo y citrico en mesa soleada",
      perks: [
        "Etiqueta 100% abierta sin mezclas propietarias",
        "Envio gratis en packs de 3 y 6 meses",
        "Pausa, salta o cancela en 1 clic cuando quieras",
      ],
      tiers: [
        {
          id: "solera-1",
          title: "Pack 1 Mes",
          subtitle: "30 dosis diarias",
          quantity: 1,
          servings: 30,
          priceCents: 4500,
          compareAtCents: 5500,
        },
        {
          id: "solera-3",
          title: "Ritual 3 Meses",
          subtitle: "90 dosis diarias",
          quantity: 3,
          servings: 90,
          priceCents: 11100,
          compareAtCents: 16500,
          badge: "Mas popular",
          freeGiftLabel: "Incluye medidor de laton + espumador gratis",
          defaultSelected: true,
        },
        {
          id: "solera-6",
          title: "Pack 6 Meses",
          subtitle: "180 dosis diarias",
          quantity: 6,
          servings: 180,
          priceCents: 19500,
          compareAtCents: 33000,
          badge: "Mejor valor",
          freeGiftLabel: "Incluye medidor, espumador + envio prioritario",
        },
      ],
      assurances: [
        "Garantia de 60 dias envase vacio",
        "Envio gratis en packs de 3 y 6 meses",
      ],
      addedMessage: "Asignacion de lector reservada — lista para confirmar.",
    },
    commentsTitle: "Comentarios de Lectores (4)",
    helpfulLabel: "Util",
    comments: [
      {
        id: "c1",
        author: "Raquel B.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Lectora Verificada",
        timeAgo: "hace 3 horas",
        body: "El muro de las 3 PM junto con despertarme acelerada a las 2 AM resumia todo mi ultimo ano. Pedi el pack de 3 meses y en la tercera semana deje de necesitar el cafe de la tarde.",
        likes: 42,
      },
      {
        id: "c2",
        author: "Tomas H.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Lector Verificado",
        timeAgo: "hace 7 horas",
        body: "Dude al principio porque casi todos los polvos energeticos saben artificiales. Este sabe a te citrico fresco con hielo y mantiene mi claridad hasta las 5 PM sin temblores.",
        likes: 29,
      },
      {
        id: "c3",
        author: "Sandra L.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Lectora Verificada",
        timeAgo: "hace 14 horas",
        body: "Acabo de revisar el selector de abajo: el medidor y el espumador se desbloquean solos en el pack de 3 meses. Genial poder elegir compra unica si lo prefieres.",
        likes: 21,
      },
      {
        id: "c4",
        author: "David K.",
        avatarSrc: "/placeholders/square-1x1.svg",
        verifiedLabel: "Lector Verificado",
        timeAgo: "hace 1 dia",
        body: "Cumpli 41 el otono pasado y no entendia por que el segundo espresso me dejaba mas cansado. Cambiar a esto a las 10 AM arreglo mis tardes y mis noches.",
        likes: 18,
      },
    ],
    disclaimer:
      "ESTE ES UN PUBLIRREPORTAJE PATROCINADO Y NO UN ARTICULO PERIODISTICO INDEPENDIENTE. Contenido Sintetico de Demostracion EcommerceUI. No sustituye consejo medico. Los resultados individuales varian.",
  },
};

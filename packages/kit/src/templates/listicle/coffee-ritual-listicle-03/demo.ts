import type { PromoBarData } from "../../../sections/announcement/promo-bar-01/demo";
import type { RiskReversalData } from "../../../sections/guarantee/risk-reversal-01/demo";

export type CoffeeListicleLocale = "en" | "pt-BR" | "es";

export interface CoffeeReasonRow {
  number: string;
  captionLabel: string;
  headline: string;
  body: string;
  ctaLinkLabel: string;
  mediaRatio: "square" | "landscape";
  imageSrc: string;
  imageAlt: string;
}

export interface CoffeeFlavorOption {
  id: string;
  name: string;
  note: string;
}

export interface CoffeePackOption {
  id: string;
  title: string;
  subtitle: string;
  quantity: number;
  cups: number;
  unitLabel: string;
  priceCents: number;
  compareAtCents?: number;
  badge?: string;
  perks: string[];
  defaultSelected?: boolean;
}

export interface CoffeeRitualListicleData {
  currency: "USD" | "BRL" | "EUR";
  promo: PromoBarData;
  headlineStart: string;
  headlineHighlight: string;
  headlineEnd: string;
  bylineLead: string;
  authorName: string;
  authorRole: string;
  authorAvatarSrc: string;
  updatedLabel: string;
  readTimeLabel: string;
  summaryLabel: string;
  summaryText: string;
  calculator: {
    title: string;
    subtitle: string;
    cupsLabel: string;
    cupsUnit: string;
    cafeCupCents: number;
    miroCupCents: number;
    cafeMonthlyLabel: string;
    miroMonthlyLabel: string;
    annualSavingsLabel: string;
    perCupBadgeTemplate: string;
    hoursSavedTemplate: string;
    ctaLabel: string;
  };
  reasons: CoffeeReasonRow[];
  midCtaOne: {
    headline: string;
    sub: string;
    ctaLabel: string;
  };
  midCtaTwo: {
    headline: string;
    sub: string;
    ctaLabel: string;
  };
  offer: {
    headline: string;
    subheadline: string;
    productName: string;
    ratingLabel: string;
    flavorLabel: string;
    flavors: CoffeeFlavorOption[];
    packs: CoffeePackOption[];
    addToCartLabel: string;
    addedLabel: string;
    countdownLabel: string;
    countdownExpired: string;
    dispatchNote: string;
    galleryCaption: string;
  };
  guarantee: RiskReversalData;
  sticky: {
    ctaLabel: string;
    note: string;
    ariaLabel: string;
  };
  footerDisclaimer: string;
  footerCopyright: string;
}

export const COFFEE_RITUAL_LISTICLE_DEMO: Record<
  CoffeeListicleLocale,
  CoffeeRitualListicleData
> = {
  en: {
    currency: "USD",
    promo: {
      eyebrow: "ICED COFFEE DROP",
      message: "Save up to 42% on multi-bottle packs + Free Frother",
      codeLabel: "Code",
      code: "COLD98",
      copiedLabel: "Copied",
      timerLabel: "Batch closes in",
      initialSeconds: 5190,
      ctaLabel: "Build Pack",
      ctaHref: "#offer-box",
    },
    headlineStart: "7 Reasons Daily Iced-Coffee Drinkers Are Ditching ",
    headlineHighlight: "$7 Cafe Runs",
    headlineEnd: " for This 10-Second Micro-Lot Concentrate",
    bylineLead: "By",
    authorName: "Elena Brooks",
    authorRole: "Specialty Beverage Editor",
    authorAvatarSrc: "/placeholders/square-1x1.svg",
    updatedLabel: "Updated Recently",
    readTimeLabel: "5 min read",
    summaryLabel: "TL;DR:",
    summaryText:
      "Miro packs 35 barista-grade cold-brew cups into one sleek glass bottle. Pour 1 teaspoon over milk or water in 10 seconds — 0g sugar, ultra-smooth low acidity, and as low as $0.98 per iced latte.",
    calculator: {
      title: "Calculate Your Annual Iced-Coffee Savings",
      subtitle:
        "Slide to match how many iced coffees or lattes you buy per week and compare against Miro Cold-Brew Concentrate.",
      cupsLabel: "Weekly cafe drinks",
      cupsUnit: "cups / week",
      cafeCupCents: 675,
      miroCupCents: 98,
      cafeMonthlyLabel: "Cafe Spend / Mo",
      miroMonthlyLabel: "Miro Spend / Mo",
      annualSavingsLabel: "Estimated Yearly Savings",
      perCupBadgeTemplate: "Only {price} per iced latte",
      hoursSavedTemplate: "~{hours} hours/year saved skipping cafe lines",
      ctaLabel: "Lock In $0.98 / Cup Packs",
    },
    reasons: [
      {
        number: "1",
        captionLabel: "Ready in 10 Seconds",
        headline: "Barista Iced Coffee Faster Than Unlocking Your Delivery App",
        body: "No grinding, no soggy paper filters, and zero 14-minute drive-thru lines. Pour 1 teaspoon of Miro concentrate over ice and your favorite milk — stir twice and walk out the door.",
        ctaLinkLabel: "See How Fast Mornings Get",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "10-second iced coffee pour placeholder",
      },
      {
        number: "2",
        captionLabel: "$0.98 Per Cup Math",
        headline: "35 Iced Lattes Inside One Bottle — Under a Dollar a Cup",
        body: "A single daily coffee-shop run quietly drains $2,000+ a year. Each Miro bottle brews 35 full-strength cups with zero waste, cutting your morning ritual down to less than a buck per glass.",
        ctaLinkLabel: "Compare Multi-Bottle Savings",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "35 cups per bottle comparison placeholder",
      },
      {
        number: "3",
        captionLabel: "67% Lower Acidity",
        headline: "Cold-Steeped for 18 Hours So It Never Burns Your Stomach",
        body: "Hot espresso extraction pulls out bitter oils and harsh acids. Miro cold-steeps single-origin Colombian micro-lot beans in filtered spring water for 18 hours, delivering naturally chocolatey smoothness.",
        ctaLinkLabel: "Taste Low-Acid Smoothness",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "18-hour cold-steep extraction placeholder",
      },
      {
        number: "4",
        captionLabel: "0g Added Sugar",
        headline: "Zero Syrupy Sugar Bombs — Pure Flavor Control",
        body: "Chain iced lattes hide 28–42g of liquid sugar before 9 AM. Miro has 0g sugar, 5 calories, and natural botanical notes so you enjoy Madagascar Vanilla or Salted Caramel without the mid-morning crash.",
        ctaLinkLabel: "Explore 5 Zero-Sugar Flavors",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Zero sugar nutrition label placeholder",
      },
      {
        number: "5",
        captionLabel: "Hot, Iced, or Protein Proffee",
        headline: "Works With Oat Milk, Hot Water, or Morning Protein Shakes",
        body: "Because it dissolves instantaneously in cold liquid, Miro turns vanilla protein shakes into creamy proffee, blends into iced matchas, or pours into boiling water for an instant clean Americano.",
        ctaLinkLabel: "Pick Your Favorite Roast",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Protein coffee and iced latte recipes placeholder",
      },
      {
        number: "6",
        captionLabel: "80mg Clean Caffeine",
        headline: "Predictable Barista-Strength Lift Without the Jitters",
        body: "Every 1-teaspoon pour delivers a measured ~80mg of natural arabica caffeine. Dial up a double pour before heavy training or keep a crisp single cup for steady afternoon focus.",
        ctaLinkLabel: "Dial In Your Daily Strength",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Measured teaspoon strength placeholder",
      },
      {
        number: "7",
        captionLabel: "30-Day Taste Guarantee",
        headline: "Backed by 31,400+ Five-Star Reviews & a 30-Day Taste Promise",
        body: "Still skeptical a concentrate can beat your local cafe? Brew from your first bottle for 30 days at home. If you don't prefer the flavor and speed, our team refunds every penny — no questions asked.",
        ctaLinkLabel: "Try Miro Risk-Free Today",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "30-day taste guarantee bottle placeholder",
      },
    ],
    midCtaOne: {
      headline: "Stop paying $7 for watered-down ice.",
      sub: "Every 3-bottle and 6-bottle pack unlocks up to 42% off + free shipping.",
      ctaLabel: "Choose Your Pack",
    },
    midCtaTwo: {
      headline: "Five barista flavors, 0g sugar, 35 cups per bottle.",
      sub: "Fresh micro-lot cold-brew batch shipping now with 30-day taste guarantee.",
      ctaLabel: "Pick Flavors & Save",
    },
    offer: {
      headline: "Build Your Miro Cold-Brew Pack",
      subheadline:
        "Choose your signature flavor and bottle bundle below. Multi-bottle packs drop your cup cost to $0.98.",
      productName: "Miro Cold-Brew Concentrate",
      ratingLabel: "4.9 · 31,400+ verified iced-coffee switchers",
      flavorLabel: "Choose Flavor",
      flavors: [
        {
          id: "original",
          name: "Original Roast",
          note: "Rich cocoa, toasted hazelnut, and clean cold-brew finish (0g sugar).",
        },
        {
          id: "vanilla",
          name: "Madagascar Vanilla",
          note: "Warm Madagascar bean aroma with velvety smooth iced-latte balance.",
        },
        {
          id: "caramel",
          name: "Salted Caramel",
          note: "Buttery brown-sugar caramel notes with zero added sugar or syrups.",
        },
        {
          id: "mocha",
          name: "Mocha Fudge",
          note: "Dutch-process dark cacao paired with 18-hour single-origin arabica.",
        },
        {
          id: "decaf",
          name: "Swiss Water Decaf",
          note: "99.9% caffeine-free evening cold brew with full roasted depth.",
        },
      ],
      packs: [
        {
          id: "pack-1",
          title: "1 Bottle",
          subtitle: "35 cups",
          quantity: 1,
          cups: 35,
          unitLabel: "bottle",
          priceCents: 3800,
          compareAtCents: 4400,
          perks: ["35 iced cups", "30-day taste promise"],
        },
        {
          id: "pack-3",
          title: "3 Bottles",
          subtitle: "105 cups",
          quantity: 3,
          cups: 105,
          unitLabel: "bottle",
          priceCents: 9900,
          compareAtCents: 13200,
          badge: "Most Popular",
          defaultSelected: true,
          perks: ["Free US Shipping", "Free Handheld Frother"],
        },
        {
          id: "pack-6",
          title: "6 Bottles",
          subtitle: "210 cups",
          quantity: 6,
          cups: 210,
          unitLabel: "bottle",
          priceCents: 18600,
          compareAtCents: 26400,
          badge: "Best Value",
          perks: ["Free Priority Ship", "Frother + Glass Tumbler"],
        },
      ],
      addToCartLabel: "Add Pack to Cart",
      addedLabel: "Added to Your Cart",
      countdownLabel: "Fresh batch price reserved for",
      countdownExpired: "Batch reservation expired — refresh for current availability.",
      dispatchNote: "Shelf-stable until opened · Stays fresh 6 weeks refrigerated after opening",
      galleryCaption: "35 barista-strength servings per recyclable glass bottle",
    },
    guarantee: {
      sealDays: "30",
      sealSub: "DAY TASTE GUARANTEE",
      eyebrow: "SIP WITH ZERO RISK",
      headline: "Love every iced cup for 30 days — or every cent back.",
      body: "Pour Miro over ice, blend it with oat milk, or mix it into your morning protein shake. If you don't genuinely love how smooth and fast it tastes within 30 days, send one email and we refund 100%.",
      steps: [
        {
          step: "01",
          title: "Pour For 30 Mornings",
          detail: "One teaspoon + milk or water = cafe-level cold brew in 10 seconds.",
        },
        {
          step: "02",
          title: "Keep Free Accessories",
          detail: "No complicated return hoops on your first opened bottle.",
        },
        {
          step: "03",
          title: "Fast 48-Hour Refund",
          detail: "One quick note to hello@mirocoldbrew.example handles it.",
        },
      ],
      ctaLabel: "Claim 30-Day Risk-Free Pack",
      ctaHref: "#offer-box",
      supportNote: "98.2% of first-time buyers reorder within 45 days",
    },
    sticky: {
      ctaLabel: "Claim Offer",
      note: "30-day taste guarantee · Free shipping on 3+ bottles",
      ariaLabel: "Quick pack checkout bar",
    },
    footerDisclaimer:
      "Advertorial · Synthetic EcommerceUI Demo Content. Pricing and savings estimates compare typical US specialty coffee shop drinks against Miro multi-bottle bundle rates.",
    footerCopyright: "Miro Cold-Brew · Synthetic EcommerceUI Demo Template",
  },
  "pt-BR": {
    currency: "BRL",
    promo: {
      eyebrow: "LOTE CAFE GELADO",
      message: "Ate 42% OFF nos kits com varios frascos + Mixer Gratis",
      codeLabel: "Cupom",
      code: "COLD98",
      copiedLabel: "Copiado",
      timerLabel: "Lote fecha em",
      initialSeconds: 5190,
      ctaLabel: "Montar Kit",
      ctaHref: "#offer-box",
    },
    headlineStart: "7 Motivos Pelos Quais Quem Ama Cafe Gelado Esta Trocando ",
    headlineHighlight: "Cafeterias de R$ 20",
    headlineEnd: " Por Este Concentrado de 10 Segundos",
    bylineLead: "Por",
    authorName: "Elena Brooks",
    authorRole: "Editora de Bebidas Especiais",
    authorAvatarSrc: "/placeholders/square-1x1.svg",
    updatedLabel: "Atualizado Recentemente",
    readTimeLabel: "5 min de leitura",
    summaryLabel: "Resumo:",
    summaryText:
      "Miro concentra 35 doses de cold brew microlote em uma garrafa de vidro. Misture 1 colher de cha no leite ou agua em 10 segundos — 0g de acucar, baixa acidez e custo abaixo de R$ 5 por copo.",
    calculator: {
      title: "Calcule Sua Economia Anual Com Cafe Gelado",
      subtitle:
        "Ajuste quantos cafes gelados voce compra por semana e compare com o Concentrado Cold-Brew Miro.",
      cupsLabel: "Cafes de rua por semana",
      cupsUnit: "copos / semana",
      cafeCupCents: 1950,
      miroCupCents: 490,
      cafeMonthlyLabel: "Cafeteria / Mes",
      miroMonthlyLabel: "Miro / Mes",
      annualSavingsLabel: "Economia Anual Estimada",
      perCupBadgeTemplate: "Apenas {price} por copo gelado",
      hoursSavedTemplate: "~{hours} horas/ano economizadas sem fila",
      ctaLabel: "Garantir Kits Com Desconto",
    },
    reasons: [
      {
        number: "1",
        captionLabel: "Pronto em 10 Segundos",
        headline: "Cafe Gelado de Barista Mais Rapido Que Abrir o App de Delivery",
        body: "Sem moer graos, sem filtro de papel e sem fila. Misture 1 colher de cha de concentrado Miro sobre gelo e seu leite preferido e saia pronto.",
        ctaLinkLabel: "Ver Rapidez no Preparo",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Preparo de cafe gelado em 10 segundos",
      },
      {
        number: "2",
        captionLabel: "35 Copos Por Garrafa",
        headline: "35 Lattes Gelados Em Uma Garrafa Por Uma Fracao da Cafeteria",
        body: "Um cafe gelado diario na rua passa facilmente de R$ 5.000 por ano. Cada garrafa Miro rende 35 copos encorpados sem desperdicio.",
        ctaLinkLabel: "Comparar Kits de Garrafas",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Rendimento de 35 copos por garrafa",
      },
      {
        number: "3",
        captionLabel: "67% Menos Acidez",
        headline: "Extracao a Frio Por 18 Horas Que Cai Leve no Estomago",
        body: "Extracoes quentes liberam oleos amargos. Miro faz infusao fria lenta de graos arabica microlote por 18 horas, revelando notas suaves de cacau.",
        ctaLinkLabel: "Conhecer Sabor Baixa Acidez",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Extracao a frio por 18 horas",
      },
      {
        number: "4",
        captionLabel: "0g de Acucar Adicionado",
        headline: "Zero Xaropes Acucarados — Controle Total do Sabor",
        body: "Bebidas prontas escondem ate 35g de acucar logo cedo. Miro tem 0g de acucar e aromas naturais de Baunilha e Caramelo Salgado sem pico glicemico.",
        ctaLinkLabel: "Explorar 5 Sabores Zero Acucar",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Tabela zero acucar",
      },
      {
        number: "5",
        captionLabel: "Gelado, Quente ou Whey",
        headline: "Combina Com Leite Vegetal, Agua Quente ou Shake de Proteina",
        body: "Por dissolver instantaneamente em liquidos frios, Miro transforma shakes de whey em cafe proteico cremoso ou vira americano quente em segundos.",
        ctaLinkLabel: "Escolher Meu Sabor Favorito",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Receitas com cafe proteico e leite vegetal",
      },
      {
        number: "6",
        captionLabel: "80mg de Cafeina Limpa",
        headline: "Energia Na Medida Certa Sem Tremedeira",
        body: "Cada colher de cha entrega ~80mg de cafeina natural de arabica. Faca dose dupla antes do treino ou dose simples para foco constante a tarde.",
        ctaLinkLabel: "Ajustar Minha Intensidade",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Medicao exata de cafeina",
      },
      {
        number: "7",
        captionLabel: "Garantia de Sabor 30 Dias",
        headline: "Aprovado Por 31.400+ Avaliacoes 5 Estrelas Com Garantia de 30 Dias",
        body: "Teste sua primeira garrafa por 30 dias em casa. Se nao preferir o sabor e a praticidade, nossa equipe devolve 100% do valor sem burocracia.",
        ctaLinkLabel: "Testar Miro Sem Risco",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Garantia de sabor de 30 dias",
      },
    ],
    midCtaOne: {
      headline: "Pare de pagar caro por copo cheio de gelo.",
      sub: "Kits de 3 e 6 garrafas liberam ate 42% OFF + frete gratis.",
      ctaLabel: "Escolher Meu Kit",
    },
    midCtaTwo: {
      headline: "Cinco sabores de barista, 0g acucar e 35 copos por garrafa.",
      sub: "Lote fresco de cold brew com garantia de sabor de 30 dias.",
      ctaLabel: "Escolher Sabores",
    },
    offer: {
      headline: "Monte Seu Kit Miro Cold-Brew",
      subheadline:
        "Escolha seu sabor e quantidade de garrafas abaixo. Kits maiores reduzem o custo por copo em ate 42%.",
      productName: "Miro Cold-Brew Concentrado",
      ratingLabel: "4,9 · 31.400+ avaliacoes verificadas",
      flavorLabel: "Escolha o Sabor",
      flavors: [
        { id: "original", name: "Torra Original", note: "Notas de cacau, avela tostada e finalizacao limpa (0g acucar)." },
        { id: "vanilla", name: "Baunilha Madagascar", note: "Aroma natural de fava de baunilha com equilibrio cremoso." },
        { id: "caramel", name: "Caramelo Salgado", note: "Toque amanteigado de caramelo sem xarope nem acucar." },
        { id: "mocha", name: "Mocha Cacau", note: "Cacau escuro combinado com extracao fria de 18 horas." },
        { id: "decaf", name: "Descafeinado Suave", note: "99,9% sem cafeina com corpo completo para a noite." },
      ],
      packs: [
        {
          id: "pack-1",
          title: "1 Garrafa",
          subtitle: "35 copos",
          quantity: 1,
          cups: 35,
          unitLabel: "garrafa",
          priceCents: 18900,
          compareAtCents: 21900,
          perks: ["35 doses geladas", "Garantia de 30 dias"],
        },
        {
          id: "pack-3",
          title: "3 Garrafas",
          subtitle: "105 copos",
          quantity: 3,
          cups: 105,
          unitLabel: "garrafa",
          priceCents: 49500,
          compareAtCents: 65700,
          badge: "Mais Popular",
          defaultSelected: true,
          perks: ["Frete Gratis", "Mixer Portatil Gratis"],
        },
        {
          id: "pack-6",
          title: "6 Garrafas",
          subtitle: "210 copos",
          quantity: 6,
          cups: 210,
          unitLabel: "garrafa",
          priceCents: 93000,
          compareAtCents: 131400,
          badge: "Melhor Valor",
          perks: ["Frete Expresso", "Mixer + Copo de Vidro"],
        },
      ],
      addToCartLabel: "Adicionar Kit ao Carrinho",
      addedLabel: "Adicionado ao Carrinho",
      countdownLabel: "Preco do lote reservado por",
      countdownExpired: "Reserva encerrada — recarregue para consultar o lote atual.",
      dispatchNote: "Validade longa fechado · Conserva 6 semanas refrigerado apos aberto",
      galleryCaption: "35 doses de padrao cafeteria em garrafa de vidro reciclavel",
    },
    guarantee: {
      sealDays: "30",
      sealSub: "DIAS DE GARANTIA",
      eyebrow: "PROVE SEM RISCO",
      headline: "Ame cada copo gelado por 30 dias — ou devolvemos 100%.",
      body: "Prepare com gelo, leite de aveia ou whey proteico. Se voce nao amar o sabor suave e a velocidade em ate 30 dias, basta um e-mail para reembolso integral.",
      steps: [
        { step: "01", title: "Prepare Por 30 Manhas", detail: "1 colher de cha + leite ou agua em 10 segundos." },
        { step: "02", title: "Fique Com os Brindes", detail: "Sem burocracia de devolucao na primeira garrafa." },
        { step: "03", title: "Reembolso em 48h", detail: "Uma mensagem para hello@mirocoldbrew.example resolve." },
      ],
      ctaLabel: "Garantir Kit Com Garantia",
      ctaHref: "#offer-box",
      supportNote: "98,2% dos clientes refazem pedido em ate 45 dias",
    },
    sticky: {
      ctaLabel: "Garantir Kit",
      note: "Garantia de sabor 30 dias · Frete gratis em 3+ garrafas",
      ariaLabel: "Barra rapida de compra",
    },
    footerDisclaimer:
      "Publieditorial · Demo Sintetico EcommerceUI. Estimativas comparam bebidas medias de cafeteria com packs multi-garrafa Miro.",
    footerCopyright: "Miro Cold-Brew · Template Demo EcommerceUI",
  },
  es: {
    currency: "EUR",
    promo: {
      eyebrow: "LOTE CAFE FRIO",
      message: "Hasta 42% DTO en packs de botellas + Espumador Gratis",
      codeLabel: "Codigo",
      code: "COLD98",
      copiedLabel: "Copiado",
      timerLabel: "Lote cierra en",
      initialSeconds: 5190,
      ctaLabel: "Crear Pack",
      ctaHref: "#offer-box",
    },
    headlineStart: "7 Razones Por Las Que Los Amantes Del Cafe Frio Dejan ",
    headlineHighlight: "Cafeterias de 6€",
    headlineEnd: " Por Este Concentrado De 10 Segundos",
    bylineLead: "Por",
    authorName: "Elena Brooks",
    authorRole: "Editora de Bebidas de Especialidad",
    authorAvatarSrc: "/placeholders/square-1x1.svg",
    updatedLabel: "Actualizado Recientemente",
    readTimeLabel: "5 min de lectura",
    summaryLabel: "Resumen:",
    summaryText:
      "Miro concentra 35 tazas de cold brew microlote en una botella de vidrio. Mezcla 1 cucharadita en leche o agua en 10 segundos — 0g de azucar, baja acidez y menos de 0,89€ por vaso.",
    calculator: {
      title: "Calcula Tu Ahorro Anual En Cafe Frio",
      subtitle:
        "Ajusta cuantos cafes frios compras a la semana y comparalo con el Concentrado Cold-Brew Miro.",
      cupsLabel: "Cafes de cafeteria por semana",
      cupsUnit: "vasos / semana",
      cafeCupCents: 560,
      miroCupCents: 89,
      cafeMonthlyLabel: "Cafeteria / Mes",
      miroMonthlyLabel: "Miro / Mes",
      annualSavingsLabel: "Ahorro Anual Estimado",
      perCupBadgeTemplate: "Solo {price} por latte frio",
      hoursSavedTemplate: "~{hours} horas/ano ahorradas sin hacer cola",
      ctaLabel: "Asegurar Packs Desde 0,89€",
    },
    reasons: [
      {
        number: "1",
        captionLabel: "Listo En 10 Segundos",
        headline: "Cafe Frio De Barista Mas Rapido Que Pedir En La App",
        body: "Sin moler granos, sin filtros ni colas de 15 minutos. Vierte 1 cucharadita de Miro sobre hielo y tu leche favorita, remueve dos veces y listo.",
        ctaLinkLabel: "Ver Velocidad De Preparacion",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Preparacion de cafe frio en 10 segundos",
      },
      {
        number: "2",
        captionLabel: "0,89€ Por Vaso",
        headline: "35 Lattes Frios En Una Botella — Menos De Un Euro Por Taza",
        body: "Un cafe diario fuera supera facilmente los 1.600€ al ano. Cada botella Miro rinde 35 tazas intensas sin desperdicio.",
        ctaLinkLabel: "Comparar Packs Ahorro",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Rendimiento de 35 vasos por botella",
      },
      {
        number: "3",
        captionLabel: "67% Menos Acidez",
        headline: "Macerado En Frio 18 Horas Para Cuidar Tu Estomago",
        body: "El calor extrae aceites amargos y acidez intensa. Miro macera arabica microlote en agua filtrada fria durante 18 horas logrando notas suaves de cacao.",
        ctaLinkLabel: "Descubrir Suavidad Baja En Acidez",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Extraccion en frio de 18 horas",
      },
      {
        number: "4",
        captionLabel: "0g Azucar Anadido",
        headline: "Cero Siropes Azucarados — Control Total Del Sabor",
        body: "Muchos lattes comerciales esconden 30g de azucar. Miro tiene 0g de azucar, 5 calorias y aromas naturales de Vainilla y Caramelo Salado.",
        ctaLinkLabel: "Explorar 5 Sabores Sin Azucar",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Perfil nutricional cero azucar",
      },
      {
        number: "5",
        captionLabel: "Frio, Caliente o Proteina",
        headline: "Ideal Con Bebida De Avena, Agua Caliente O Batido De Proteina",
        body: "Al disolverse al instante en liquido frio, convierte batidos en cafe proteico cremoso o se mezcla en agua caliente para un americano limpio.",
        ctaLinkLabel: "Elegir Tu Sabor Favorito",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Recetas con cafe frio y proteina",
      },
      {
        number: "6",
        captionLabel: "80mg Cafeina Limpia",
        headline: "Impulso De Barista Medido Sin Nerviosismo",
        body: "Cada cucharadita aporta ~80mg de cafeina natural de arabica. Prepara doble dosis antes de entrenar o una dosis suave por la tarde.",
        ctaLinkLabel: "Ajustar Tu Intensidad Diaria",
        mediaRatio: "landscape",
        imageSrc: "/placeholders/landscape-4x3.svg",
        imageAlt: "Dosis medida de cafeina natural",
      },
      {
        number: "7",
        captionLabel: "Garantia De Sabor 30 Dias",
        headline: "Avalado Por 31.400+ Resenas 5 Estrellas Y Garantia De 30 Dias",
        body: "Prueba tu primera botella en casa durante 30 dias. Si no prefieres su sabor y rapidez, te devolvemos el 100% sin preguntas.",
        ctaLinkLabel: "Probar Miro Sin Riesgo",
        mediaRatio: "square",
        imageSrc: "/placeholders/square-1x1.svg",
        imageAlt: "Garantia de sabor de 30 dias",
      },
    ],
    midCtaOne: {
      headline: "Deja de pagar 6€ por un vaso lleno de hielo.",
      sub: "Packs de 3 y 6 botellas desbloquean hasta 42% DTO + envio gratis.",
      ctaLabel: "Elegir Mi Pack",
    },
    midCtaTwo: {
      headline: "Cinco sabores de barista, 0g azucar y 35 vasos por botella.",
      sub: "Lote fresco recien macerado con garantia de sabor de 30 dias.",
      ctaLabel: "Elegir Sabores",
    },
    offer: {
      headline: "Configura Tu Pack Miro Cold-Brew",
      subheadline:
        "Elige tu sabor y tamano de pack abajo. Los packs multiples bajan tu coste a 0,89€ por vaso.",
      productName: "Miro Cold-Brew Concentrado",
      ratingLabel: "4,9 · 31.400+ clientes verificados",
      flavorLabel: "Elige Sabor",
      flavors: [
        { id: "original", name: "Tueste Original", note: "Cacao intenso, avellana tostada y final limpio (0g azucar)." },
        { id: "vanilla", name: "Vainilla Madagascar", note: "Aroma natural de vainilla con equilibrio suave para latte." },
        { id: "caramel", name: "Caramelo Salado", note: "Notas de caramelo cremoso sin siropes ni azucar anadido." },
        { id: "mocha", name: "Mocha Cacao", note: "Cacao oscuro combinado con arabica macerado 18 horas." },
        { id: "decaf", name: "Descafeinado Agua", note: "99,9% libre de cafeina con todo el aroma tostado." },
      ],
      packs: [
        {
          id: "pack-1",
          title: "1 Botella",
          subtitle: "35 vasos",
          quantity: 1,
          cups: 35,
          unitLabel: "botella",
          priceCents: 3500,
          compareAtCents: 4100,
          perks: ["35 tazas frias", "Garantia de 30 dias"],
        },
        {
          id: "pack-3",
          title: "3 Botellas",
          subtitle: "105 vasos",
          quantity: 3,
          cups: 105,
          unitLabel: "botella",
          priceCents: 9200,
          compareAtCents: 12300,
          badge: "Mas Popular",
          defaultSelected: true,
          perks: ["Envio Gratis", "Espumador Gratis"],
        },
        {
          id: "pack-6",
          title: "6 Botellas",
          subtitle: "210 vasos",
          quantity: 6,
          cups: 210,
          unitLabel: "botella",
          priceCents: 17400,
          compareAtCents: 24600,
          badge: "Mejor Valor",
          perks: ["Envio Prioritario", "Espumador + Vaso Vidrio"],
        },
      ],
      addToCartLabel: "Anadir Pack al Carrito",
      addedLabel: "Anadido al Carrito",
      countdownLabel: "Precio de lote reservado durante",
      countdownExpired: "Reserva expirada — recarga para consultar disponibilidad.",
      dispatchNote: "Larga conservacion sin abrir · 6 semanas en nevera tras abrir",
      galleryCaption: "35 dosis de calidad barista por botella de vidrio reciclable",
    },
    guarantee: {
      sealDays: "30",
      sealSub: "DIAS DE GARANTIA",
      eyebrow: "PRUEBALO SIN RIESGO",
      headline: "Disfruta cada vaso frio 30 dias — o te devolvemos el 100%.",
      body: "Mezclalo con hielo, bebida de avena o proteina. Si no te encanta su suavidad y rapidez en 30 dias, un solo correo activa el reembolso completo.",
      steps: [
        { step: "01", title: "Prepara 30 Mananas", detail: "1 cucharadita + leche o agua en 10 segundos." },
        { step: "02", title: "Conserva Los Regalos", detail: "Sin devoluciones incomodas en tu primera botella." },
        { step: "03", title: "Reembolso En 48h", detail: "Un correo a hello@mirocoldbrew.example lo resuelve." },
      ],
      ctaLabel: "Reclamar Pack Sin Riesgo",
      ctaHref: "#offer-box",
      supportNote: "El 98,2% de clientes repite pedido en 45 dias",
    },
    sticky: {
      ctaLabel: "Reclamar Oferta",
      note: "Garantia de sabor 30 dias · Envio gratis en 3+ botellas",
      ariaLabel: "Barra rapida de compra",
    },
    footerDisclaimer:
      "Publirreportaje · Demo Sintetica EcommerceUI. Las estimaciones comparan cafeterias habituales con packs multiples Miro.",
    footerCopyright: "Miro Cold-Brew · Plantilla Demo EcommerceUI",
  },
};

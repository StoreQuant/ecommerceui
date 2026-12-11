export type IngredientGridLocale = "en" | "pt-BR" | "es";

export interface IngredientCardItem {
  id: string;
  name: string;
  dosage: string;
  roleTag: string;
  benefitHeadline: string;
  mechanism: string;
  icon: "molecule" | "leaf" | "droplet" | "moon" | "shield" | "spark";
}

export interface IngredientGridData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  imageSrc?: string;
  imageAlt?: string;
  ingredients: IngredientCardItem[];
  purityBadges: string[];
}

export const INGREDIENT_GRID_DEMO: Record<IngredientGridLocale, IngredientGridData> = {
  en: {
    eyebrow: "FULL CLINICAL TRANSPARENCY",
    headline: "Six bioavailable actives. Zero proprietary blends.",
    subheadline:
      "Every serving delivers clinically studied dosages verified by independent third-party lab assays — never fairy-dusted fillers or melatonin spikes.",
    imageAlt: "Clinical active ingredients macro view",
    ingredients: [
      {
        id: "mg-glycinate",
        name: "Magnesium Bisglycinate",
        dosage: "300 mg",
        roleTag: "Nervous System Calm",
        benefitHeadline: "Relaxes tense muscles & calms cortisol",
        mechanism:
          "Chelated to glycine for gentle absorption without GI upset, supporting GABA receptor signaling before bed.",
        icon: "molecule",
      },
      {
        id: "l-theanine",
        name: "Suntheanine L-Theanine",
        dosage: "200 mg",
        roleTag: "Alpha-Wave Focus",
        benefitHeadline: "Quiets racing thoughts in 30 minutes",
        mechanism:
          "Promotes relaxed alpha brain-wave activity so your mind shifts out of work mode without sedation.",
        icon: "spark",
      },
      {
        id: "tart-cherry",
        name: "Montmorency Tart Cherry",
        dosage: "480 mg",
        roleTag: "Circadian Rhythm",
        benefitHeadline: "Supports natural sleep-wake cycling",
        mechanism:
          "Rich in phytonutrients and trace natural precursors that cue healthy circadian alignment organically.",
        icon: "droplet",
      },
      {
        id: "apigenin",
        name: "Chamomile Apigenin",
        dosage: "50 mg",
        roleTag: "Sleep Onset",
        benefitHeadline: "Shortens time spent tossing & turning",
        mechanism:
          "Concentrated botanical flavonoid standardized to 98% purity to help maintain deep restorative stages.",
        icon: "leaf",
      },
      {
        id: "glycine",
        name: "Free-Form L-Glycine",
        dosage: "1,500 mg",
        roleTag: "Core Temp Drop",
        benefitHeadline: "Encourages deep slow-wave recovery",
        mechanism:
          "Gently lowers core body temperature — the biological trigger for sustained deep-sleep cycles.",
        icon: "moon",
      },
      {
        id: "zinc-b6",
        name: "P-5-P B6 + Chelated Zinc",
        dosage: "15 mg",
        roleTag: "Cofactor Stack",
        benefitHeadline: "Locks in morning mental clarity",
        mechanism:
          "Essential enzymatic cofactors that convert calming amino acids efficiently overnight.",
        icon: "shield",
      },
    ],
    purityBadges: [
      "0g Added Sugar",
      "100% Melatonin-Free",
      "Vegan & Non-GMO",
      "Batch-Published Lab COA",
    ],
  },
  "pt-BR": {
    eyebrow: "TRANSPARENCIA CLINICA TOTAL",
    headline: "Seis ativos biodisponiveis. Zero blends secretos.",
    subheadline:
      "Cada dose entrega concentracoes clinicas verificadas por laudo independente — sem ingredientes subdosados ou picos de melatonina.",
    imageAlt: "Visao macro dos ingredientes clinicos",
    ingredients: [
      {
        id: "mg-glycinate",
        name: "Magnesio Bisglicinato",
        dosage: "300 mg",
        roleTag: "Calma Neural",
        benefitHeadline: "Relaxa musculos e equilibra cortisol",
        mechanism:
          "Quelado a glicina para maxima absorcao sem desconforto gastrico, apoiando receptores GABA antes de dormir.",
        icon: "molecule",
      },
      {
        id: "l-theanine",
        name: "L-Teanina Pura",
        dosage: "200 mg",
        roleTag: "Ondas Alfa",
        benefitHeadline: "Desacelera pensamentos em 30 minutos",
        mechanism:
          "Estimula ondas cerebrais alfa de relaxamento alerta para desligar a mente sem sensacao de sedacao.",
        icon: "spark",
      },
      {
        id: "tart-cherry",
        name: "Cereja Acida Montmorency",
        dosage: "480 mg",
        roleTag: "Ritmo Circadiano",
        benefitHeadline: "Apoia o ciclo natural sono-vigilia",
        mechanism:
          "Rica em fitonutrientes antioxidantes que sinalizam o alinhamento circadiano de forma organica.",
        icon: "droplet",
      },
      {
        id: "apigenin",
        name: "Apigenina da Camomila",
        dosage: "50 mg",
        roleTag: "Inicio do Sono",
        benefitHeadline: "Reduz o tempo rolando na cama",
        mechanism:
          "Flavonoide botanico padronizado a 98% de pureza para sustentar estagios restauradores do sono.",
        icon: "leaf",
      },
      {
        id: "glycine",
        name: "L-Glicina Livre",
        dosage: "1.500 mg",
        roleTag: "Temperatura Basal",
        benefitHeadline: "Favorece o sono profundo de ondas lentas",
        mechanism:
          "Auxilia na reducao suave da temperatura corporal — gatilho biologico para o sono reparador.",
        icon: "moon",
      },
      {
        id: "zinc-b6",
        name: "B6 P-5-P + Zinco Quelado",
        dosage: "15 mg",
        roleTag: "Cofatores",
        benefitHeadline: "Garante clareza mental ao acordar",
        mechanism:
          "Cofatores enzimaticos essenciais para a conversao eficiente dos aminoacidos relaxantes durante a noite.",
        icon: "shield",
      },
    ],
    purityBadges: [
      "0g Acucar Adicionado",
      "100% Sem Melatonina",
      "Vegano e Sem Gluten",
      "Laudo COA Por Lote",
    ],
  },
  es: {
    eyebrow: "TRANSPARENCIA CLINICA TOTAL",
    headline: "Seis activos biodisponibles. Cero mezclas ocultas.",
    subheadline:
      "Cada dosis aporta cantidades estudiadas clinicamente y verificadas por laboratorio externo — sin rellenos ni picos de melatonina.",
    imageAlt: "Vista macro de ingredientes clinicos",
    ingredients: [
      {
        id: "mg-glycinate",
        name: "Magnesio Bisglicinato",
        dosage: "300 mg",
        roleTag: "Calma Nerviosa",
        benefitHeadline: "Relaja musculos tensos y calma el cortisol",
        mechanism:
          "Quelado con glicina para alta absorcion sin molestias digestivas, apoyando la senalizacion GABA nocturna.",
        icon: "molecule",
      },
      {
        id: "l-theanine",
        name: "L-Teanina Pura",
        dosage: "200 mg",
        roleTag: "Ondas Alfa",
        benefitHeadline: "Acalla la mente acelerada en 30 minutos",
        mechanism:
          "Favorece ondas cerebrales alfa relajadas para desconectar del trabajo sin sensacion de sedacion.",
        icon: "spark",
      },
      {
        id: "tart-cherry",
        name: "Cereza Acida Montmorency",
        dosage: "480 mg",
        roleTag: "Ritmo Circadiano",
        benefitHeadline: "Alinea el ciclo natural sueno-vigilia",
        mechanism:
          "Rica en fitonutrientes antioxidantes que apoyan una senalizacion circadiana organica.",
        icon: "droplet",
      },
      {
        id: "apigenin",
        name: "Apigenina de Manzanilla",
        dosage: "50 mg",
        roleTag: "Inicio del Sueno",
        benefitHeadline: "Acorta el tiempo dando vueltas en la cama",
        mechanism:
          "Flavonoide botanico estandarizado al 98% de pureza para sostener fases profundas reparadoras.",
        icon: "leaf",
      },
      {
        id: "glycine",
        name: "L-Glicina Libre",
        dosage: "1.500 mg",
        roleTag: "Temperatura Basal",
        benefitHeadline: "Impulsa la recuperacion de ondas lentas",
        mechanism:
          "Ayuda a descender suavemente la temperatura corporal — el detonante biologico del descanso profundo.",
        icon: "moon",
      },
      {
        id: "zinc-b6",
        name: "B6 P-5-P + Zinc Quelado",
        dosage: "15 mg",
        roleTag: "Cofactores",
        benefitHeadline: "Asegura lucidez mental al despertar",
        mechanism:
          "Cofactores enzimaticos clave para aprovechar de forma eficiente los aminoacidos relajantes.",
        icon: "shield",
      },
    ],
    purityBadges: [
      "0g Azucar Anadido",
      "100% Sin Melatonina",
      "Vegano y Sin OGM",
      "COA de Laboratorio Por Lote",
    ],
  },
};

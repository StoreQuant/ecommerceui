import type * as React from "react";

import promoBarMeta from "./announcement/promo-bar-01/meta.json";
import { PromoBar01 } from "./announcement/promo-bar-01";
import { PROMO_BAR_DEMO } from "./announcement/promo-bar-01/demo";

import offerHeroMeta from "./hero/offer-hero-01/meta.json";
import { OfferHero01 } from "./hero/offer-hero-01";
import { OFFER_HERO_DEMO } from "./hero/offer-hero-01/demo";

import usVsThemMeta from "./comparison/us-vs-them-01/meta.json";
import { UsVsThem01 } from "./comparison/us-vs-them-01";
import { US_VS_THEM_DEMO } from "./comparison/us-vs-them-01/demo";

import clinicalStatsMeta from "./results/clinical-stats-01/meta.json";
import { ClinicalStats01 } from "./results/clinical-stats-01";
import { CLINICAL_STATS_DEMO } from "./results/clinical-stats-01/demo";

import ugcProofWallMeta from "./reviews/ugc-proof-wall-01/meta.json";
import { UgcProofWall01 } from "./reviews/ugc-proof-wall-01";
import { UGC_PROOF_WALL_DEMO } from "./reviews/ugc-proof-wall-01/demo";

import ingredientGridMeta from "./ingredients/ingredient-grid-01/meta.json";
import { IngredientGrid01 } from "./ingredients/ingredient-grid-01";
import { INGREDIENT_GRID_DEMO } from "./ingredients/ingredient-grid-01/demo";

import benefitChecklistMeta from "./features/benefit-checklist-01/meta.json";
import { BenefitChecklist01 } from "./features/benefit-checklist-01";
import { BENEFIT_CHECKLIST_DEMO } from "./features/benefit-checklist-01/demo";

import riskReversalMeta from "./guarantee/risk-reversal-01/meta.json";
import { RiskReversal01 } from "./guarantee/risk-reversal-01";
import { RISK_REVERSAL_DEMO } from "./guarantee/risk-reversal-01/demo";

import drFaqMeta from "./faq/dr-faq-01/meta.json";
import { DrFaq01 } from "./faq/dr-faq-01";
import { DR_FAQ_DEMO } from "./faq/dr-faq-01/demo";

import stickyMobileCtaMeta from "./cta/sticky-mobile-cta-01/meta.json";
import { StickyMobileCta01 } from "./cta/sticky-mobile-cta-01";
import { STICKY_MOBILE_CTA_DEMO } from "./cta/sticky-mobile-cta-01/demo";

export type SectionLocale = "en" | "pt-BR" | "es";

export interface SectionStorequantTelemetry {
  observedPages: number;
  topVerticals: string[];
  avgConversionRole: string;
}

export interface SectionRegistryEntry {
  id: string;
  slug: string;
  role: string;
  title: string;
  description: string;
  locales: SectionLocale[];
  targets: string[];
  storequantTelemetry: SectionStorequantTelemetry;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: React.ComponentType<any>;
  demo: Record<SectionLocale, unknown>;
  codeSnippet: string;
}

export const SECTIONS: SectionRegistryEntry[] = [
  {
    id: promoBarMeta.id,
    slug: promoBarMeta.slug,
    role: promoBarMeta.role,
    title: promoBarMeta.title,
    description: promoBarMeta.description,
    locales: promoBarMeta.locales as SectionLocale[],
    targets: promoBarMeta.targets,
    storequantTelemetry: promoBarMeta.storequantTelemetry,
    Component: PromoBar01,
    demo: PROMO_BAR_DEMO,
    codeSnippet: `import { PromoBar01 } from "@ecommerceui/kit/sections/announcement/promo-bar-01";

export function HeaderUrgencyBar() {
  return <PromoBar01 locale="en" />;
}`,
  },
  {
    id: offerHeroMeta.id,
    slug: offerHeroMeta.slug,
    role: offerHeroMeta.role,
    title: offerHeroMeta.title,
    description: offerHeroMeta.description,
    locales: offerHeroMeta.locales as SectionLocale[],
    targets: offerHeroMeta.targets,
    storequantTelemetry: offerHeroMeta.storequantTelemetry,
    Component: OfferHero01,
    demo: OFFER_HERO_DEMO,
    codeSnippet: `import { OfferHero01 } from "@ecommerceui/kit/sections/hero/offer-hero-01";

export function OfferHeroSection() {
  return (
    <OfferHero01
      locale="en"
      onAddToCart={(sel) => console.log("Selected bundle:", sel.tier.id, sel.finalPrice)}
    />
  );
}`,
  },
  {
    id: usVsThemMeta.id,
    slug: usVsThemMeta.slug,
    role: usVsThemMeta.role,
    title: usVsThemMeta.title,
    description: usVsThemMeta.description,
    locales: usVsThemMeta.locales as SectionLocale[],
    targets: usVsThemMeta.targets,
    storequantTelemetry: usVsThemMeta.storequantTelemetry,
    Component: UsVsThem01,
    demo: US_VS_THEM_DEMO,
    codeSnippet: `import { UsVsThem01 } from "@ecommerceui/kit/sections/comparison/us-vs-them-01";

export function ComparisonSection() {
  return <UsVsThem01 locale="en" />;
}`,
  },
  {
    id: clinicalStatsMeta.id,
    slug: clinicalStatsMeta.slug,
    role: clinicalStatsMeta.role,
    title: clinicalStatsMeta.title,
    description: clinicalStatsMeta.description,
    locales: clinicalStatsMeta.locales as SectionLocale[],
    targets: clinicalStatsMeta.targets,
    storequantTelemetry: clinicalStatsMeta.storequantTelemetry,
    Component: ClinicalStats01,
    demo: CLINICAL_STATS_DEMO,
    codeSnippet: `import { ClinicalStats01 } from "@ecommerceui/kit/sections/results/clinical-stats-01";

export function ClinicalPeakBand() {
  return <ClinicalStats01 locale="en" variant="dark" />;
}`,
  },
  {
    id: ugcProofWallMeta.id,
    slug: ugcProofWallMeta.slug,
    role: ugcProofWallMeta.role,
    title: ugcProofWallMeta.title,
    description: ugcProofWallMeta.description,
    locales: ugcProofWallMeta.locales as SectionLocale[],
    targets: ugcProofWallMeta.targets,
    storequantTelemetry: ugcProofWallMeta.storequantTelemetry,
    Component: UgcProofWall01,
    demo: UGC_PROOF_WALL_DEMO,
    codeSnippet: `import { UgcProofWall01 } from "@ecommerceui/kit/sections/reviews/ugc-proof-wall-01";

export function ReviewsWall() {
  return <UgcProofWall01 locale="en" />;
}`,
  },
  {
    id: ingredientGridMeta.id,
    slug: ingredientGridMeta.slug,
    role: ingredientGridMeta.role,
    title: ingredientGridMeta.title,
    description: ingredientGridMeta.description,
    locales: ingredientGridMeta.locales as SectionLocale[],
    targets: ingredientGridMeta.targets,
    storequantTelemetry: ingredientGridMeta.storequantTelemetry,
    Component: IngredientGrid01,
    demo: INGREDIENT_GRID_DEMO,
    codeSnippet: `import { IngredientGrid01 } from "@ecommerceui/kit/sections/ingredients/ingredient-grid-01";

export function FormulaBreakdown() {
  return <IngredientGrid01 locale="en" />;
}`,
  },
  {
    id: benefitChecklistMeta.id,
    slug: benefitChecklistMeta.slug,
    role: benefitChecklistMeta.role,
    title: benefitChecklistMeta.title,
    description: benefitChecklistMeta.description,
    locales: benefitChecklistMeta.locales as SectionLocale[],
    targets: benefitChecklistMeta.targets,
    storequantTelemetry: benefitChecklistMeta.storequantTelemetry,
    Component: BenefitChecklist01,
    demo: BENEFIT_CHECKLIST_DEMO,
    codeSnippet: `import { BenefitChecklist01 } from "@ecommerceui/kit/sections/features/benefit-checklist-01";

export function BenefitsSection() {
  return <BenefitChecklist01 locale="en" />;
}`,
  },
  {
    id: riskReversalMeta.id,
    slug: riskReversalMeta.slug,
    role: riskReversalMeta.role,
    title: riskReversalMeta.title,
    description: riskReversalMeta.description,
    locales: riskReversalMeta.locales as SectionLocale[],
    targets: riskReversalMeta.targets,
    storequantTelemetry: riskReversalMeta.storequantTelemetry,
    Component: RiskReversal01,
    demo: RISK_REVERSAL_DEMO,
    codeSnippet: `import { RiskReversal01 } from "@ecommerceui/kit/sections/guarantee/risk-reversal-01";

export function GuaranteeBand() {
  return <RiskReversal01 locale="en" />;
}`,
  },
  {
    id: drFaqMeta.id,
    slug: drFaqMeta.slug,
    role: drFaqMeta.role,
    title: drFaqMeta.title,
    description: drFaqMeta.description,
    locales: drFaqMeta.locales as SectionLocale[],
    targets: drFaqMeta.targets,
    storequantTelemetry: drFaqMeta.storequantTelemetry,
    Component: DrFaq01,
    demo: DR_FAQ_DEMO,
    codeSnippet: `import { DrFaq01 } from "@ecommerceui/kit/sections/faq/dr-faq-01";

export function ObjectionFaqSection() {
  return <DrFaq01 locale="en" />;
}`,
  },
  {
    id: stickyMobileCtaMeta.id,
    slug: stickyMobileCtaMeta.slug,
    role: stickyMobileCtaMeta.role,
    title: stickyMobileCtaMeta.title,
    description: stickyMobileCtaMeta.description,
    locales: stickyMobileCtaMeta.locales as SectionLocale[],
    targets: stickyMobileCtaMeta.targets,
    storequantTelemetry: stickyMobileCtaMeta.storequantTelemetry,
    Component: StickyMobileCta01,
    demo: STICKY_MOBILE_CTA_DEMO,
    codeSnippet: `import { StickyMobileCta01 } from "@ecommerceui/kit/sections/cta/sticky-mobile-cta-01";

export function ConversionDock() {
  return <StickyMobileCta01 locale="en" mode="inline" />;
}`,
  },
];

export const SECTION_BY_SLUG: Record<string, SectionRegistryEntry> =
  Object.fromEntries(SECTIONS.map((entry) => [entry.slug, entry]));

export function getSectionBySlug(slug: string): SectionRegistryEntry | undefined {
  return SECTION_BY_SLUG[slug];
}

export {
  PromoBar01,
  OfferHero01,
  UsVsThem01,
  ClinicalStats01,
  UgcProofWall01,
  IngredientGrid01,
  BenefitChecklist01,
  RiskReversal01,
  DrFaq01,
  StickyMobileCta01,
};

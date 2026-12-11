import type * as React from "react";

import offerPdpMeta from "./sales-page/offer-pdp-01/meta.json";
import { OfferPdp01 } from "./sales-page/offer-pdp-01";
import { OFFER_PDP_TEMPLATE_DEMO } from "./sales-page/offer-pdp-01/demo";

import clinicalOfferPdp02Meta from "./sales-page/clinical-offer-pdp-02/meta.json";
import { ClinicalOfferPdp02 } from "./sales-page/clinical-offer-pdp-02";
import { CLINICAL_OFFER_PDP_02_DEMO } from "./sales-page/clinical-offer-pdp-02/demo";

import starterKitOffer01Meta from "./sales-page/starter-kit-offer-01/meta.json";
import { StarterKitOffer01 } from "./sales-page/starter-kit-offer-01";
import { STARTER_KIT_OFFER_01_DEMO } from "./sales-page/starter-kit-offer-01/demo";

import scratchOffer01Meta from "./sales-page/scratch-offer-01/meta.json";
import { ScratchOffer01 } from "./sales-page/scratch-offer-01";
import { SCRATCH_OFFER_DEMO } from "./sales-page/scratch-offer-01/demo";

import reasonsListicleMeta from "./listicle/reasons-listicle-01/meta.json";
import { ReasonsListicle01 } from "./listicle/reasons-listicle-01";
import { REASONS_LISTICLE_DEMO } from "./listicle/reasons-listicle-01/demo";

import scienceListicle02Meta from "./listicle/science-listicle-02/meta.json";
import { ScienceListicle02 } from "./listicle/science-listicle-02";
import { SCIENCE_LISTICLE_02_DEMO } from "./listicle/science-listicle-02/demo";

import coffeeRitualListicle03Meta from "./listicle/coffee-ritual-listicle-03/meta.json";
import { CoffeeRitualListicle03 } from "./listicle/coffee-ritual-listicle-03";
import { COFFEE_RITUAL_LISTICLE_DEMO } from "./listicle/coffee-ritual-listicle-03/demo";

import editorialStoryMeta from "./advertorial/editorial-story-01/meta.json";
import { EditorialStory01 } from "./advertorial/editorial-story-01";
import { EDITORIAL_STORY_DEMO } from "./advertorial/editorial-story-01/demo";

import brandShowdownMeta from "./comparison/brand-showdown-01/meta.json";
import { BrandShowdown01 } from "./comparison/brand-showdown-01";
import { BRAND_SHOWDOWN_DEMO } from "./comparison/brand-showdown-01/demo";

export type TemplateLocale = "en" | "pt-BR" | "es";

export interface TemplateStorequantBenchmark {
  archetype: string;
  observedActiveAdsBand: string;
  primaryTraffic: string;
  conversionPattern: string;
}

export interface TemplateRegistryEntry {
  id: string;
  slug: string;
  type: "sales-page" | "listicle" | "advertorial" | "comparison";
  title: string;
  description: string;
  locales: TemplateLocale[];
  sectionsUsed: string[];
  storequantBenchmark: TemplateStorequantBenchmark;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: React.ComponentType<any>;
  demo: Record<TemplateLocale, unknown>;
  codeSnippet: string;
}

export const TEMPLATES: TemplateRegistryEntry[] = [
  {
    id: offerPdpMeta.id,
    slug: offerPdpMeta.slug,
    type: offerPdpMeta.type as TemplateRegistryEntry["type"],
    title: offerPdpMeta.title,
    description: offerPdpMeta.description,
    locales: offerPdpMeta.locales as TemplateLocale[],
    sectionsUsed: offerPdpMeta.sectionsUsed,
    storequantBenchmark: offerPdpMeta.storequantBenchmark,
    Component: OfferPdp01,
    demo: OFFER_PDP_TEMPLATE_DEMO,
    codeSnippet: `import { OfferPdp01 } from "@ecommerceui/kit/templates/sales-page/offer-pdp-01";

export default function OfferLandingPage() {
  return <OfferPdp01 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: clinicalOfferPdp02Meta.id,
    slug: clinicalOfferPdp02Meta.slug,
    type: clinicalOfferPdp02Meta.type as TemplateRegistryEntry["type"],
    title: clinicalOfferPdp02Meta.title,
    description: clinicalOfferPdp02Meta.description,
    locales: clinicalOfferPdp02Meta.locales as TemplateLocale[],
    sectionsUsed: clinicalOfferPdp02Meta.sectionsUsed,
    storequantBenchmark: clinicalOfferPdp02Meta.storequantBenchmark,
    Component: ClinicalOfferPdp02,
    demo: CLINICAL_OFFER_PDP_02_DEMO,
    codeSnippet: `import { ClinicalOfferPdp02 } from "@ecommerceui/kit/templates/sales-page/clinical-offer-pdp-02";

export default function ClinicalOfferPage() {
  return <ClinicalOfferPdp02 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: starterKitOffer01Meta.id,
    slug: starterKitOffer01Meta.slug,
    type: starterKitOffer01Meta.type as TemplateRegistryEntry["type"],
    title: starterKitOffer01Meta.title,
    description: starterKitOffer01Meta.description,
    locales: starterKitOffer01Meta.locales as TemplateLocale[],
    sectionsUsed: starterKitOffer01Meta.sectionsUsed,
    storequantBenchmark: starterKitOffer01Meta.storequantBenchmark,
    Component: StarterKitOffer01,
    demo: STARTER_KIT_OFFER_01_DEMO,
    codeSnippet: `import { StarterKitOffer01 } from "@ecommerceui/kit/templates/sales-page/starter-kit-offer-01";

export default function StarterKitPage() {
  return <StarterKitOffer01 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: scratchOffer01Meta.id,
    slug: scratchOffer01Meta.slug,
    type: scratchOffer01Meta.type as TemplateRegistryEntry["type"],
    title: scratchOffer01Meta.title,
    description: scratchOffer01Meta.description,
    locales: scratchOffer01Meta.locales as TemplateLocale[],
    sectionsUsed: scratchOffer01Meta.sectionsUsed,
    storequantBenchmark: scratchOffer01Meta.storequantBenchmark,
    Component: ScratchOffer01,
    demo: SCRATCH_OFFER_DEMO,
    codeSnippet: `import { ScratchOffer01 } from "@ecommerceui/kit/templates/sales-page/scratch-offer-01";

export default function ScratchOfferPage() {
  return <ScratchOffer01 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: reasonsListicleMeta.id,
    slug: reasonsListicleMeta.slug,
    type: reasonsListicleMeta.type as TemplateRegistryEntry["type"],
    title: reasonsListicleMeta.title,
    description: reasonsListicleMeta.description,
    locales: reasonsListicleMeta.locales as TemplateLocale[],
    sectionsUsed: reasonsListicleMeta.sectionsUsed,
    storequantBenchmark: reasonsListicleMeta.storequantBenchmark,
    Component: ReasonsListicle01,
    demo: REASONS_LISTICLE_DEMO,
    codeSnippet: `import { ReasonsListicle01 } from "@ecommerceui/kit/templates/listicle/reasons-listicle-01";

export default function SevenReasonsPage() {
  return <ReasonsListicle01 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: scienceListicle02Meta.id,
    slug: scienceListicle02Meta.slug,
    type: scienceListicle02Meta.type as TemplateRegistryEntry["type"],
    title: scienceListicle02Meta.title,
    description: scienceListicle02Meta.description,
    locales: scienceListicle02Meta.locales as TemplateLocale[],
    sectionsUsed: scienceListicle02Meta.sectionsUsed,
    storequantBenchmark: scienceListicle02Meta.storequantBenchmark,
    Component: ScienceListicle02,
    demo: SCIENCE_LISTICLE_02_DEMO,
    codeSnippet: `import { ScienceListicle02 } from "@ecommerceui/kit/templates/listicle/science-listicle-02";

export default function ScienceListiclePage() {
  return <ScienceListicle02 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: coffeeRitualListicle03Meta.id,
    slug: coffeeRitualListicle03Meta.slug,
    type: coffeeRitualListicle03Meta.type as TemplateRegistryEntry["type"],
    title: coffeeRitualListicle03Meta.title,
    description: coffeeRitualListicle03Meta.description,
    locales: coffeeRitualListicle03Meta.locales as TemplateLocale[],
    sectionsUsed: coffeeRitualListicle03Meta.sectionsUsed,
    storequantBenchmark: coffeeRitualListicle03Meta.storequantBenchmark,
    Component: CoffeeRitualListicle03,
    demo: COFFEE_RITUAL_LISTICLE_DEMO,
    codeSnippet: `import { CoffeeRitualListicle03 } from "@ecommerceui/kit/templates/listicle/coffee-ritual-listicle-03";

export default function CoffeeListiclePage() {
  return <CoffeeRitualListicle03 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: editorialStoryMeta.id,
    slug: editorialStoryMeta.slug,
    type: editorialStoryMeta.type as TemplateRegistryEntry["type"],
    title: editorialStoryMeta.title,
    description: editorialStoryMeta.description,
    locales: editorialStoryMeta.locales as TemplateLocale[],
    sectionsUsed: editorialStoryMeta.sectionsUsed,
    storequantBenchmark: editorialStoryMeta.storequantBenchmark,
    Component: EditorialStory01,
    demo: EDITORIAL_STORY_DEMO,
    codeSnippet: `import { EditorialStory01 } from "@ecommerceui/kit/templates/advertorial/editorial-story-01";

export default function HealthAdvertorialPage() {
  return <EditorialStory01 locale="en" stickyMode="sticky" />;
}`,
  },
  {
    id: brandShowdownMeta.id,
    slug: brandShowdownMeta.slug,
    type: brandShowdownMeta.type as TemplateRegistryEntry["type"],
    title: brandShowdownMeta.title,
    description: brandShowdownMeta.description,
    locales: brandShowdownMeta.locales as TemplateLocale[],
    sectionsUsed: brandShowdownMeta.sectionsUsed,
    storequantBenchmark: brandShowdownMeta.storequantBenchmark,
    Component: BrandShowdown01,
    demo: BRAND_SHOWDOWN_DEMO,
    codeSnippet: `import { BrandShowdown01 } from "@ecommerceui/kit/templates/comparison/brand-showdown-01";

export default function BrandComparisonPage() {
  return <BrandShowdown01 locale="en" stickyMode="sticky" />;
}`,
  },
];

export const TEMPLATE_BY_SLUG: Record<string, TemplateRegistryEntry> =
  Object.fromEntries(TEMPLATES.map((entry) => [entry.slug, entry]));

export function getTemplateBySlug(
  slug: string,
): TemplateRegistryEntry | undefined {
  return TEMPLATE_BY_SLUG[slug];
}

export {
  OfferPdp01,
  ClinicalOfferPdp02,
  StarterKitOffer01,
  ScratchOffer01,
  ReasonsListicle01,
  ScienceListicle02,
  CoffeeRitualListicle03,
  EditorialStory01,
  BrandShowdown01,
};

/**
 * 6 Radically Distinct DTC Brand Presets (browser- and edge-safe, zero Node imports).
 * Kept in 1:1 lockstep with `themes/<id>/brand.json` (verified by build & tests).
 */

import type { BrandConfig } from "./schema.js";

export const PRESET_IDS = [
  "clinical",
  "bold-cpg",
  "dark-tech",
  "editorial",
  "warm-organic",
  "wireframe",
] as const;

export type PresetId = (typeof PRESET_IDS)[number];

export interface PresetMeta {
  id: PresetId;
  label: string;
  tagline: string;
  category: string;
}

export const PRESET_METADATA: Record<PresetId, PresetMeta> = {
  clinical: {
    id: "clinical",
    label: "Clinical",
    tagline: "Crisp white, deep cobalt CTA, 1px hairline, monospace clinical proof",
    category: "Supplements & Health Science",
  },
  "bold-cpg": {
    id: "bold-cpg",
    label: "Bold CPG",
    tagline: "Warm cream, electric vermilion CTA, chunky 16px corners, punchy mango badges",
    category: "Beverage & Functional Snacks",
  },
  "dark-tech": {
    id: "dark-tech",
    label: "Dark Tech",
    tagline: "Obsidian dark surface, luminous volt CTA, sharp precision 4px borders",
    category: "Wearables & Hardware",
  },
  editorial: {
    id: "editorial",
    label: "Editorial",
    tagline: "Warm alabaster stone, serif display, 0px corners, spacious luxury rhythm",
    category: "Skincare & Luxury Beauty",
  },
  "warm-organic": {
    id: "warm-organic",
    label: "Warm Organic",
    tagline: "Warm oat ground, terracotta buy CTA, sage accent, roasted espresso peak band",
    category: "Botanicals & Wellness",
  },
  wireframe: {
    id: "wireframe",
    label: "Wireframe",
    tagline: "Pure grayscale (chroma 0), zero shadows, system-ui — QA & export safety net",
    category: "Neutral Fallback & QA",
  },
};

export const PRESETS: Record<PresetId, BrandConfig> = {
  clinical: {
    $schema: "https://ecommerceui.com/schemas/brand.schema.json",
    colors: {
      brand: "#141414",
      accent: "#1D4ED8",
      surface: "#FFFFFF",
      ink: "#141414",
      darkSurface: "#111111",
    },
    typography: {
      fontDisplay: '"Sofia Pro", "Inter", system-ui, sans-serif',
      fontBody: '"Inter", system-ui, sans-serif',
      fontMono: '"JetBrains Mono", ui-monospace, monospace',
      typeScale: "default",
    },
    geometry: {
      radius: 8,
      borderWidth: 2,
      shadowStyle: "subtle",
    },
    density: "default",
    motion: "snappy",
    meta: {
      brandName: "Verve Labs",
      currency: "USD",
      locale: "en-US",
    },
  },
  "bold-cpg": {
    $schema: "https://ecommerceui.com/schemas/brand.schema.json",
    colors: {
      brand: "#C83717",
      accent: "#9A3412",
      surface: "#FFFDF9",
      ink: "#1F1215",
      darkSurface: "#221015",
    },
    typography: {
      fontDisplay: '"Sofia Pro", "DM Sans", system-ui, sans-serif',
      fontBody: '"Inter", "DM Sans", system-ui, sans-serif',
      fontMono: '"JetBrains Mono", ui-monospace, monospace',
      typeScale: "default",
    },
    geometry: {
      radius: 14,
      borderWidth: 2,
      shadowStyle: "subtle",
    },
    density: "default",
    motion: "snappy",
    meta: {
      brandName: "SolPop",
      currency: "USD",
      locale: "en-US",
    },
  },
  "dark-tech": {
    $schema: "https://ecommerceui.com/schemas/brand.schema.json",
    colors: {
      brand: "#EDEDED",
      accent: "#94A3B8",
      surface: "#0E0F12",
      ink: "#F4F4F5",
      darkSurface: "#07080A",
    },
    typography: {
      fontDisplay: '"Sofia Pro", "Inter", system-ui, sans-serif',
      fontBody: '"Inter", system-ui, sans-serif',
      fontMono: '"JetBrains Mono", ui-monospace, monospace',
      typeScale: "compact",
    },
    geometry: {
      radius: 8,
      borderWidth: 2,
      shadowStyle: "none",
    },
    density: "default",
    motion: "snappy",
    meta: {
      brandName: "Kinetix",
      currency: "USD",
      locale: "en-US",
    },
  },
  editorial: {
    $schema: "https://ecommerceui.com/schemas/brand.schema.json",
    colors: {
      brand: "#1A1816",
      accent: "#7C5E3C",
      surface: "#FAF8F5",
      ink: "#1A1816",
      darkSurface: "#141210",
    },
    typography: {
      fontDisplay: 'Georgia, "Times New Roman", serif',
      fontBody: '"Inter", system-ui, sans-serif',
      fontMono: '"JetBrains Mono", ui-monospace, monospace',
      typeScale: "editorial",
    },
    geometry: {
      radius: 0,
      borderWidth: 1,
      shadowStyle: "none",
    },
    density: "spacious",
    motion: "smooth",
    meta: {
      brandName: "Atelier Sable",
      currency: "EUR",
      locale: "fr-FR",
    },
  },
  "warm-organic": {
    $schema: "https://ecommerceui.com/schemas/brand.schema.json",
    colors: {
      brand: "#2C523B",
      accent: "#5C4033",
      surface: "#FBF9F5",
      ink: "#1E1A16",
      darkSurface: "#1B241E",
    },
    typography: {
      fontDisplay: '"Sofia Pro", Georgia, serif',
      fontBody: '"Inter", system-ui, sans-serif',
      fontMono: '"JetBrains Mono", ui-monospace, monospace',
      typeScale: "default",
    },
    geometry: {
      radius: 10,
      borderWidth: 2,
      shadowStyle: "subtle",
    },
    density: "default",
    motion: "smooth",
    meta: {
      brandName: "Tierra Botanicals",
      currency: "USD",
      locale: "en-US",
    },
  },
  wireframe: {
    $schema: "https://ecommerceui.com/schemas/brand.schema.json",
    colors: {
      brand: "#262626",
      accent: "#525252",
      surface: "#FFFFFF",
      ink: "#171717",
      darkSurface: "#171717",
    },
    typography: {
      fontDisplay: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      fontBody: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      fontMono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      typeScale: "default",
    },
    geometry: {
      radius: 6,
      borderWidth: 1,
      shadowStyle: "none",
    },
    density: "default",
    motion: "none",
    meta: {
      brandName: "Wireframe",
      currency: "USD",
      locale: "en-US",
    },
  },
};

export function isPresetId(value: string): value is PresetId {
  return (PRESET_IDS as readonly string[]).includes(value);
}

export function getPreset(id: PresetId): BrandConfig {
  return PRESETS[id];
}

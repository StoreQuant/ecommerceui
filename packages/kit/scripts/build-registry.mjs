#!/usr/bin/env node
/**
 * Multi-Target Builder for @ecommerceui/kit
 *
 * Emits:
 *   1. packages/kit/src/styles/commerce-kit.css     (--cui-* -> --ec-* OKLCH bridge + all CSS)
 *   2. packages/kit/src/styles/shadow.css           (Shadow DOM sheet with --ec-* fallbacks & native state)
 *   3. packages/kit/src/styles/shadow-storefront.css (Shadow DOM subset for src/html renderers)
 *   4. packages/kit/dist/registry/registry.json     (Shadcn Registry v2 index)
 *   5. packages/kit/dist/registry/r/base/<name>.json (Shadcn Registry v2 item manifests for every primitive, selector,
 *      widget, section, template and example, plus `commerce-lib`: the shared helpers, token types, base styles and token bridge)
 *
 * Runs cleanly with pure Node (zero external dependencies).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { flattenCssNesting, unwrapCssLayers } from "./css-flatten.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KIT_DIR = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(KIT_DIR, "..", "..");
const SRC_DIR = path.join(KIT_DIR, "src");
const DIST_DIR = path.join(KIT_DIR, "dist");

/**
 * Complete --cui-* -> --ec-* OKLCH Token Bridge.
 * Every internal --cui-* token resolves to its flat --ec-* brand token first, falling back to
 * crisp WCAG-verified OKLCH defaults when used standalone without a brand.json theme.
 */
const CORE_BRIDGE_TOKENS = {
  // Surfaces & borders
  background: "var(--ec-bg, oklch(100% 0 0))",
  foreground: "var(--ec-ink, oklch(17.76% 0 0))",
  muted: "var(--ec-surface, oklch(98.51% 0 0))",
  "muted-strong": "color-mix(in oklab, var(--ec-ink, oklch(17.76% 0 0)) 7%, var(--ec-bg, oklch(100% 0 0)))",
  "muted-foreground": "var(--ec-ink-muted, oklch(51.03% 0 0))",
  "subtle-foreground": "var(--ec-ink-subtle, oklch(54% 0 0))",
  border: "var(--ec-border, oklch(92.19% 0 0))",
  "border-strong": "var(--ec-border-strong, oklch(86.99% 0 0))",
  "border-control": "var(--ec-border-strong, oklch(60% 0 0))",
  ring: "var(--ec-ring, oklch(17.76% 0 0))",

  // Brand, CTA & selection — matches OfferSuite's restrained one-brand-hue harmony
  primary: "var(--ec-cta-bg, var(--ec-brand, oklch(17.76% 0 0)))",
  "primary-hover": "var(--ec-cta-hover, var(--ec-brand-hover, oklch(32.11% 0 0)))",
  "primary-foreground": "var(--ec-cta-fg, var(--ec-brand-fg, oklch(100% 0 0)))",
  secondary: "var(--ec-surface, oklch(97.02% 0 0))",
  "secondary-hover": "var(--ec-border, oklch(92.19% 0 0))",
  "secondary-foreground": "var(--ec-ink, oklch(17.76% 0 0))",
  accent: "var(--ec-selected-border, var(--ec-brand, oklch(17.76% 0 0)))",
  "accent-foreground": "var(--ec-brand-fg, oklch(100% 0 0))",
  selected: "var(--ec-selected-border, var(--ec-brand, oklch(17.76% 0 0)))",
  "selected-foreground": "var(--ec-brand-fg, oklch(100% 0 0))",
  "selected-surface": "var(--ec-selected-bg, color-mix(in oklab, var(--ec-brand, oklch(17.76% 0 0)) 2.5%, var(--ec-bg, oklch(100% 0 0))))",
  inverse: "var(--ec-dark-surface, oklch(20.46% 0 0))",
  "inverse-foreground": "var(--ec-on-dark, oklch(100% 0 0))",
  scrim: "oklch(21.03% 0 0 / 42%)",
  "scrim-blur": "8px",

  // Status
  info: "var(--ec-brand-ink, oklch(54.61% 0.2152 262.88))",
  "info-surface": "var(--ec-brand-subtle, oklch(97.05% 0.0142 254.6))",
  success: "var(--ec-positive-fg, oklch(45% 0.12 160))",
  "success-surface": "var(--ec-positive-bg, oklch(96.4% 0.022 162))",
  warning: "var(--ec-urgent-fg, oklch(48% 0.155 42))",
  "warning-surface": "var(--ec-urgent-bg, oklch(97.2% 0.022 72))",
  danger: "var(--ec-savings-fg, oklch(49% 0.19 24))",
  "danger-surface": "var(--ec-savings-bg, oklch(97.05% 0.0129 17.38))",
  highlight: "var(--ec-accent-ink, oklch(45.87% 0.1697 3.82))",
  "highlight-surface": "var(--ec-accent-subtle, oklch(94.82% 0.0276 342.26))",

  // Semantic commerce roles
  sale: "var(--ec-sale-bg, oklch(55% 0.21 24))",
  "sale-foreground": "var(--ec-sale-fg, oklch(100% 0 0))",
  "sale-text": "var(--ec-savings-fg, oklch(49% 0.19 24))",
  "sale-surface": "var(--ec-savings-bg, oklch(97.05% 0.0129 17.38))",
  urgency: "var(--ec-urgent-fg, oklch(48% 0.155 42))",
  "urgency-fill": "var(--ec-urgent-fg, oklch(64.61% 0.1943 41.12))",
  "urgency-surface": "var(--ec-urgent-bg, oklch(97.2% 0.022 72))",
  positive: "var(--ec-positive-fg, oklch(45% 0.12 160))",
  "positive-fill": "var(--ec-positive-fg, oklch(54% 0.14 160.41))",
  "positive-surface": "var(--ec-positive-bg, oklch(96.4% 0.022 162))",
  // The positive fill is the preset's positive text color, light on a dark preset, so what sits on it is that color's
  // AA-checked partner rather than a fixed white.
  "reward-progress-fill-foreground": "var(--ec-positive-bg, oklch(100% 0 0))",
  rating: "var(--ec-star-fill, oklch(79% 0.165 80))",
  price: "var(--ec-price, var(--ec-ink, oklch(17.76% 0 0)))",
  "compare-at": "var(--ec-compare-at, var(--ec-ink-subtle, oklch(54% 0 0)))",

  // Typography
  "font-sans": "var(--ec-font-body, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif)",
  "font-display": "var(--ec-font-display, var(--cui-font-sans))",
  "text-3xs": "10px",
  "text-2xs": "11px",
  "text-xs": "var(--ec-text-xs, 12px)",
  "text-sm": "var(--ec-text-sm, 14px)",
  "text-base": "var(--ec-text-body, 16px)",
  "text-lg": "var(--ec-text-lead, 18px)",
  "text-xl": "20px",
  "text-2xl": "24px",
  "text-3xl": "30px",
  "text-4xl": "36px",
  "weight-normal": "400",
  "weight-medium": "500",
  "weight-semibold": "600",
  "weight-bold": "var(--ec-weight-display, 700)",
  "leading-none": "1",
  "leading-tight": "1.2",
  "leading-snug": "1.35",
  "leading-normal": "var(--ec-leading-body, 1.5)",
  "tracking-tight": "var(--ec-tracking-display, -0.02em)",
  "tracking-wide": "0.025em",
  "tracking-wider": "var(--ec-tracking-caps, 0.06em)",
  "case-button": "var(--ec-case-button, none)",
  "tracking-button": "0",
  "case-badge": "uppercase",
  "tracking-badge": "var(--cui-tracking-wide)",

  // Geometry & shape
  radius: "var(--ec-radius, 8px)",
  "radius-xs": "calc(var(--cui-radius) * 0.25)",
  "radius-sm": "var(--ec-radius-sm, calc(var(--cui-radius) * 0.5))",
  "radius-md": "var(--ec-radius-input, calc(var(--cui-radius) * 0.75))",
  "radius-lg": "var(--cui-radius)",
  "radius-xl": "calc(var(--cui-radius) * 1.5)",
  "radius-2xl": "calc(var(--cui-radius) * 2)",
  "radius-full": "9999px",
  "radius-card": "var(--ec-radius-card, var(--cui-radius-lg))",
  "radius-button": "var(--ec-radius-button, var(--cui-radius-lg))",
  "radius-control": "var(--ec-radius-input, var(--cui-radius-md))",
  "radius-image": "var(--cui-radius-md)",
  "radius-badge": "var(--ec-radius-badge, var(--cui-radius-full))",
  "radius-dialog": "var(--cui-radius-xl)",
  "corner-shape": "round",
  "border-width": "var(--ec-border-width, 1.5px)",
  "selected-width": "2px",
  "shadow-sm": "var(--ec-shadow-sm, 0 1px 3px 0 oklch(0% 0 0 / 10%), 0 1px 2px -1px oklch(0% 0 0 / 10%))",
  "shadow-md": "var(--ec-shadow-md, 0 4px 6px -1px oklch(0% 0 0 / 10%), 0 2px 4px -2px oklch(0% 0 0 / 10%))",
  "shadow-lg": "var(--ec-shadow-lg, 0 10px 15px -3px oklch(0% 0 0 / 10%), 0 4px 6px -4px oklch(0% 0 0 / 10%))",
  "shadow-xl": "var(--ec-shadow-lg, 0 20px 25px -5px oklch(0% 0 0 / 10%), 0 8px 10px -6px oklch(0% 0 0 / 10%))",

  // Spacing & layout
  spacing: "var(--ec-space-unit, 4px)",
  "space-0-5": "calc(var(--cui-spacing) * 0.5)",
  "space-1": "calc(var(--cui-spacing) * 1)",
  "space-1-5": "calc(var(--cui-spacing) * 1.5)",
  "space-2": "calc(var(--cui-spacing) * 2)",
  "space-2-5": "calc(var(--cui-spacing) * 2.5)",
  "space-3": "calc(var(--cui-spacing) * 3)",
  "space-3-5": "calc(var(--cui-spacing) * 3.5)",
  "space-4": "calc(var(--cui-spacing) * 4)",
  "space-5": "calc(var(--cui-spacing) * 5)",
  "space-6": "calc(var(--cui-spacing) * 6)",
  "space-8": "calc(var(--cui-spacing) * 8)",
  "space-10": "calc(var(--cui-spacing) * 10)",
  "space-12": "calc(var(--cui-spacing) * 12)",
  "card-padding-x": "var(--cui-space-4)",
  "card-padding-y": "var(--cui-space-3-5)",
  "card-gap": "var(--cui-space-3)",
  "card-row-gap": "var(--cui-space-2-5)",
  "group-gap": "var(--cui-space-3)",
  "media-size": "48px",
  "media-height": "120px",
  "indicator-size": "18px",
  "control-height": "48px",
  "button-height": "48px",
  "button-padding-x": "var(--cui-space-5)",
  "button-ledge": "3px",
  "badge-padding-x": "var(--cui-space-2)",
  "badge-padding-y": "var(--cui-space-1)",
  "gift-columns": "4",
  "gift-card-min-width": "120px",
  "gift-media-height": "72px",
  "dialog-width": "420px",
  "dialog-padding": "var(--cui-space-6)",

  // Motion
  "duration-fast": "var(--ec-duration-fast, 120ms)",
  "duration-base": "var(--ec-duration-base, 200ms)",
  "duration-slow": "300ms",
  "ease-out": "var(--ec-ease-out, cubic-bezier(0.2, 0, 0, 1))",
  "ease-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
  "ease-spring": "var(--ec-ease-spring, cubic-bezier(0.34, 1.45, 0.64, 1))",
  "motion-distance": "8px",
  "motion-blur": "2px",
  stagger: "50ms",
};

/** Parse `<name>.tokens.ts` without external TS compiler dependencies. */
function parseComponentTokensFile(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const out = {};
  const entryRe = /["']?([a-z0-9-]+)["']?\s*:\s*\{\s*value\s*:\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of src.matchAll(entryRe)) {
    const key = match[1];
    const value = match[2] ?? match[3];
    if (key && value !== undefined && !(key in CORE_BRIDGE_TOKENS)) {
      out[key] = value;
    }
  }
  return out;
}

/** Parse `cuiTailwindTheme` from `src/primitives/tokens.ts` (single source of truth for Tailwind v4 `@theme` mapping). */
function parseCuiTailwindTheme(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const blockMatch = src.match(/export\s+const\s+cuiTailwindTheme[^=]*=\s*\{([\s\S]*?)\n\};/);
  if (!blockMatch) {
    throw new Error(`Could not locate cuiTailwindTheme in ${filePath}.`);
  }
  const out = {};
  const entryRe = /["']([a-z0-9-]+)["']\s*:\s*["']([^"']+)["']/g;
  for (const match of blockMatch[1].matchAll(entryRe)) {
    const [, key, value] = match;
    if (!/^(?:color|font|radius|shadow|text|spacing|ease)-cui-[a-z0-9-]+$/.test(key)) {
      throw new Error(`Invalid cuiTailwindTheme key "${key}": every key must be cui-prefixed inside its Tailwind namespace.`);
    }
    out[key] = value;
  }
  if (Object.keys(out).length === 0) {
    throw new Error(`Parsed 0 entries from cuiTailwindTheme in ${filePath}.`);
  }
  return out;
}

function listFiles(dir, re) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => re.test(f))
    .sort();
}

// 1. Collect all component token fragments
const allTokens = { ...CORE_BRIDGE_TOKENS };
for (const layer of ["primitives", "selectors", "widgets"]) {
  const layerDir = path.join(SRC_DIR, layer);
  for (const file of listFiles(layerDir, /\.tokens\.ts$/)) {
    Object.assign(allTokens, parseComponentTokensFile(path.join(layerDir, file)));
  }
}

// 2. Build token bridge + commerce-kit.css
const primitiveCssFiles = listFiles(path.join(SRC_DIR, "primitives"), /\.css$/).filter((f) => f !== "base.css");
const selectorCssFiles = listFiles(path.join(SRC_DIR, "selectors"), /\.css$/);
const widgetCssFiles = listFiles(path.join(SRC_DIR, "widgets"), /\.css$/);

const tokenBridgeDecls = Object.entries(allTokens)
  .map(([key, value]) => `    --cui-${key}: ${value};`)
  .join("\n");

const tokenBridgeCss = `/* Auto-generated by scripts/build-registry.mjs. Maps all --cui-* tokens onto flat --ec-* OKLCH tokens. */
@layer theme, base, components, utilities;

@layer theme {
  :where(:root, .ec-preview-scope, .ec-brand-lab-scope) {
${tokenBridgeDecls}
  }
}
`;

const commerceKitCss = `/* Auto-generated by scripts/build-registry.mjs. Imports must precede CSS rulesets. */
@import "./ec-theme.tokens.css";
@import "./ec-roles.css";
@import "../primitives/base.css";
${primitiveCssFiles.map((f) => `@import "../primitives/${f}";`).join("\n")}
${selectorCssFiles.map((f) => `@import "../selectors/${f}";`).join("\n")}
${widgetCssFiles.map((f) => `@import "../widgets/${f}";`).join("\n")}

${tokenBridgeCss}`;

fs.mkdirSync(path.join(SRC_DIR, "styles"), { recursive: true });
fs.writeFileSync(path.join(SRC_DIR, "styles/tokens.css"), tokenBridgeCss);
fs.writeFileSync(path.join(SRC_DIR, "styles/commerce-kit.css"), commerceKitCss);

// 2b. Build default --ec-* theme fallback (@layer theme { :where(:root) }) and .ec-* role classes (@layer components)
//     for standalone components, sections and templates in plain shadcn projects.
const tokensDistPath = path.join(REPO_ROOT, "packages/tokens/dist/index.js");
const rolesCssPath = path.join(REPO_ROOT, "packages/tokens/src/roles.css");
const clinicalBrandPath = path.join(REPO_ROOT, "themes/clinical/brand.json");
if (!fs.existsSync(tokensDistPath)) {
  throw new Error("packages/tokens/dist/index.js not found. Build @ecommerceui/tokens before @ecommerceui/kit.");
}
const { compileBrandTheme } = await import(pathToFileURL(tokensDistPath).href);
const defaultBrandConfig = JSON.parse(fs.readFileSync(clinicalBrandPath, "utf8"));
const compiledDefaultTheme = compileBrandTheme(defaultBrandConfig);
const defaultEcTokenDecls = Object.entries(compiledDefaultTheme.tokens)
  .map(([key, value]) => `    --ec-${key}: ${value};`)
  .join("\n");
const ecThemeTokensCss = `/* Auto-generated by scripts/build-registry.mjs from @ecommerceui/tokens (clinical default).
 * Uses @layer theme + :where(:root) (0,0,0 specificity) so a host brand theme on :root
 * (e.g. starter/src/styles/theme.css) or a scoped .ec-preview-scope always wins regardless of load order.
 */
@layer theme, base, components, utilities;

@layer theme {
  :where(:root) {
${defaultEcTokenDecls}
  }

  @media (prefers-reduced-motion: reduce) {
    :where(:root) {
      --ec-duration-fast: 0ms;
      --ec-duration-base: 0ms;
    }
  }
}
`;
const rawRolesCss = fs.readFileSync(rolesCssPath, "utf8").trim();
const ecRolesCss = `/* Auto-generated by scripts/build-registry.mjs from packages/tokens/src/roles.css.
 * Wrapped in @layer components so Tailwind v4 utilities and host brand overrides win cleanly.
 */
@layer components {
${rawRolesCss
  .split("\n")
  .map((line) => (line ? `  ${line}` : ""))
  .join("\n")}
}
`;
fs.writeFileSync(path.join(SRC_DIR, "styles/ec-theme.tokens.css"), ecThemeTokensCss);
fs.writeFileSync(path.join(SRC_DIR, "styles/ec-roles.css"), ecRolesCss);

// 3. Build Shadow DOM stylesheets (shadow.css + shadow-storefront.css)
const NATIVE_STATE = {
  "[data-checked]": '[aria-checked="true"], :checked, label:has(> input:checked)',
  "[data-unchecked]": '[aria-checked="false"], input:not(:checked), label:has(> input:not(:checked))',
  "[data-selected]": '[aria-selected="true"], label:has(> input:checked)',
  "[data-disabled]": ':disabled, [aria-disabled="true"], label:has(> input:disabled)',
  "[data-open]": "[open]",
  "[data-popup-open]": '[aria-expanded="true"]',
  "[data-panel-open]": "[open] > summary",
};

function withNativeState(selector) {
  let out = "";
  const open = [];
  for (let i = 0; i < selector.length; i++) {
    const attr = Object.keys(NATIVE_STATE).find((name) => selector.startsWith(name, i));
    if (attr) {
      const insideHas = open.includes(true);
      const native = NATIVE_STATE[attr]
        .split(", ")
        .filter((form) => !(insideHas && form.includes(":has(")));
      out += native.length ? `:is(${attr}, :where(${native.join(", ")}))` : attr;
      i += attr.length - 1;
      continue;
    }
    const ch = selector[i];
    if (ch === "(") open.push(selector.endsWith(":has", i));
    if (ch === ")") open.pop();
    out += ch;
  }
  return out;
}

const expandedCache = new Map();
const expandedEcCache = new Map();
const defaultEcTokens = compiledDefaultTheme.tokens;

function expandEcFallback(css, stack = new Set()) {
  return css.replace(/var\(\s*--ec-([a-z0-9-]+)\s*\)/g, (match, name) => {
    if (!(name in defaultEcTokens) || stack.has(name)) return match;
    if (!expandedEcCache.has(name)) {
      const nextStack = new Set(stack);
      nextStack.add(name);
      expandedEcCache.set(name, expandEcFallback(defaultEcTokens[name], nextStack));
    }
    return `var(--ec-${name}, ${expandedEcCache.get(name)})`;
  });
}

function expandTokenFallback(css, stack = new Set()) {
  const withCui = css.replace(/var\(\s*--cui-([a-z0-9-]+)\s*\)/g, (match, name) => {
    if (!(name in allTokens) || stack.has(name)) return match;
    if (!expandedCache.has(name)) {
      const nextStack = new Set(stack);
      nextStack.add(name);
      expandedCache.set(name, expandTokenFallback(allTokens[name], nextStack));
    }
    return `var(--cui-${name}, ${expandedCache.get(name)})`;
  });
  return expandEcFallback(withCui);
}

function toShadowSheet(absPath) {
  const raw = fs.readFileSync(absPath, "utf8");
  const flattened = unwrapCssLayers(flattenCssNesting(raw, { filename: absPath }));
  const stripped = flattened
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/([^{};]+)\{/g, (_, prelude) =>
      prelude.trim().startsWith("@")
        ? `${prelude}{`
        : `${withNativeState(
            prelude.replace(/\.cui-root((?:\[[^\]]+\])+)/g, ":host($1)").replaceAll(".cui-root", ":host"),
          )}{`,
    )
    .replace(/\n\s*\n/g, "\n");
  return expandTokenFallback(stripped);
}

const allCssPaths = [
  path.join(SRC_DIR, "primitives/base.css"),
  ...primitiveCssFiles.map((f) => path.join(SRC_DIR, "primitives", f)),
  ...selectorCssFiles.map((f) => path.join(SRC_DIR, "selectors", f)),
  ...widgetCssFiles.map((f) => path.join(SRC_DIR, "widgets", f)),
];

const shadowCss =
  "/* @ecommerceui/kit Shadow DOM stylesheet: all --cui-* reads fall back to --ec-* OKLCH tokens. */\n" +
  allCssPaths.map(toShadowSheet).join("\n");
fs.writeFileSync(path.join(SRC_DIR, "styles/shadow.css"), shadowCss);

// Derive storefront Shadow DOM subset from src/html/*.ts slot names
const htmlDir = path.join(SRC_DIR, "html");
const htmlSlots = new Set();
for (const file of listFiles(htmlDir, /\.ts$/)) {
  const text = fs.readFileSync(path.join(htmlDir, file), "utf8");
  for (const m of text.matchAll(/\bel\(\s*"[a-z0-9]+",\s*"([a-z0-9-]+)"/g)) {
    htmlSlots.add(m[1]);
  }
}

const cssOwners = [
  ...primitiveCssFiles.map((f) => ({ name: f.replace(/\.css$/, ""), abs: path.join(SRC_DIR, "primitives", f) })),
  ...selectorCssFiles.map((f) => ({ name: f.replace(/\.css$/, ""), abs: path.join(SRC_DIR, "selectors", f) })),
  ...widgetCssFiles.map((f) => ({ name: f.replace(/\.css$/, ""), abs: path.join(SRC_DIR, "widgets", f) })),
];
const storefrontPaths = new Set([path.join(SRC_DIR, "primitives/base.css")]);
for (const slot of htmlSlots) {
  const match = cssOwners
    .filter((o) => slot === o.name || slot.startsWith(`${o.name}-`))
    .sort((a, b) => b.name.length - a.name.length)[0];
  if (match) storefrontPaths.add(match.abs);
}

const shadowStorefrontCss =
  "/* @ecommerceui/kit Storefront Shadow DOM stylesheet: minimal CSS for src/html renderers. */\n" +
  [...storefrontPaths].map(toShadowSheet).join("\n");
fs.writeFileSync(path.join(SRC_DIR, "styles/shadow-storefront.css"), shadowStorefrontCss);

// 4. Emit Shadcn Registry v2 (dist/registry/registry.json + r/base/<name>.json)
//    Auto-discovers ALL 5 layers: primitives, selectors, widgets, sections, templates.
const REGISTRY_DIR = path.join(DIST_DIR, "registry");
const BASE_DIR = path.join(REGISTRY_DIR, "r/base");
fs.rmSync(BASE_DIR, { recursive: true, force: true });
fs.mkdirSync(BASE_DIR, { recursive: true });

function toTitle(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function listSubdirs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name)
    .sort();
}

function walkRelativeFiles(dir, prefix = "") {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith(".")) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkRelativeFiles(abs, rel));
    } else if (entry.isFile()) {
      out.push({ rel, abs });
    }
  }
  return out;
}

function extractImportSpecifiers(content) {
  const specs = new Set();
  for (const m of content.matchAll(/\bfrom\s+["']([^"']+)["']/g)) {
    specs.add(m[1]);
  }
  for (const m of content.matchAll(/(?:^|[\n;])\s*import\s+["']([^"']+)["']/g)) {
    specs.add(m[1]);
  }
  for (const m of content.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) {
    specs.add(m[1]);
  }
  return [...specs];
}

function detectExternalDeps(sourceFiles) {
  const deps = new Set();
  for (const { content } of sourceFiles) {
    for (const spec of extractImportSpecifiers(content)) {
      if (
        spec.startsWith(".") ||
        spec === "react" ||
        spec.startsWith("react/") ||
        spec === "react-dom" ||
        spec.startsWith("react-dom/") ||
        spec.startsWith("node:")
      ) {
        continue;
      }
      const pkg = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
      deps.add(pkg);
    }
  }
  return [...deps].sort();
}

function detectRegistryDeps(sourceFiles, ownSlug, extraSlugs = []) {
  const deps = new Set();
  for (const { srcPath, content } of sourceFiles) {
    for (const spec of extractImportSpecifiers(content)) {
      if (!spec.startsWith(".")) continue;
      const resolved = path.resolve(path.dirname(srcPath), spec);
      const rel = path.relative(SRC_DIR, resolved).replace(/\\/g, "/");
      if (rel.startsWith("..")) continue;
      const parts = rel.split("/");
      const layer = parts[0];
      let targetSlug = null;

      if (layer === "primitives" && parts[1]) {
        const name = parts[1].replace(/\.(?:tsx?|css)$/, "");
        // Shared helpers, token types and base styles ship once, as `commerce-lib`
        if (["_lib", "tokens", "base"].includes(name)) targetSlug = LIB_SLUG;
        else if (name !== "index") targetSlug = name;
      } else if (layer === "styles" && parts[1] === "tokens.css") {
        targetSlug = LIB_SLUG;
      } else if (layer === "styles" && (parts[1] === "ec-theme.tokens.css" || parts[1] === "ec-roles.css")) {
        targetSlug = THEME_SLUG;
      } else if (layer === "i18n") {
        targetSlug = LIB_SLUG;
      } else if ((layer === "selectors" || layer === "widgets") && parts[1]) {
        const name = parts[1].replace(/\.(?:tsx?|css)$/, "");
        if (name !== "index") targetSlug = name;
      } else if ((layer === "sections" || layer === "templates") && parts.length >= 3) {
        const name = parts[2].replace(/\.(?:tsx?|css|json)$/, "");
        if (name && !["index", "registry"].includes(name)) targetSlug = name;
      }

      if (targetSlug && targetSlug !== ownSlug) {
        deps.add(`@ecommerceui/${targetSlug}`);
      }
    }
  }
  for (const slug of extraSlugs) {
    if (slug && slug !== ownSlug) {
      deps.add(`@ecommerceui/${slug}`);
    }
  }
  return [...deps].sort();
}

function normalizeTargets(rawTargets) {
  const set = new Set();
  for (const t of rawTargets ?? ["shadcn-react", "html"]) {
    set.add(t === "react" ? "shadcn-react" : t);
  }
  set.add("shadcn-react");
  set.add("html");
  return [...set];
}

function classifyRegistryFileType(relPath, defaultMainType) {
  if (relPath === "index.tsx") return defaultMainType;
  if (relPath.endsWith(".css")) return "registry:style";
  if (relPath.endsWith(".tsx")) return "registry:component";
  return "registry:lib";
}

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const LAYER_DESCRIPTION_NOUN = {
  primitives: "conversion primitive",
  selectors: "conversion selector",
  widgets: "storefront widget",
};

const registryItems = [];

/** The item every primitive, selector and widget leans on: `primitives/_lib/*`, `i18n/*`, the token types, base styles and the token bridge. */
const LIB_SLUG = "commerce-lib";
/** The theme fallback item sections and templates lean on: default `--ec-*` tokens (`:where(:root)`) and `.ec-*` role classes (`@layer components`). */
const THEME_SLUG = "commerce-theme";

const PLACEHOLDER_RATIO_LITERALS = [
  "square-1x1",
  "portrait-4x5",
  "portrait-9x16",
  "landscape-4x3",
  "landscape-3x2",
  "wide-16x9",
];
const PLACEHOLDERS_DIR = path.resolve(KIT_DIR, "..", "..", "apps", "web", "public", "placeholders");

/** Path relative to the repo-root `registry.json` using POSIX separators (no parent traversal). */
function repoRelPath(absPath) {
  const rel = path.relative(REPO_ROOT, absPath).split(path.sep).join("/");
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new Error(`Registry source file "${absPath}" must live inside repo root "${REPO_ROOT}".`);
  }
  return rel;
}

/** Detect canonical `/placeholders/<name>.svg` assets referenced by an item's source files. */
function detectPlaceholderFiles(sourceFiles) {
  const names = new Set();
  for (const { srcPath, content } of sourceFiles) {
    // Skip the shared placeholder helper itself so we only bundle ratios actually referenced by the item.
    if (srcPath.endsWith(`${path.sep}examples${path.sep}_lib${path.sep}placeholder.tsx`)) continue;

    for (const m of content.matchAll(/\/placeholders\/([a-z0-9-]+)\.svg/g)) {
      if (m[1] !== "missing") names.add(m[1]);
    }
    if (/\bSAMPLE_PHOTO\b/.test(content)) {
      names.add("landscape-3x2");
    }
    for (const m of content.matchAll(/\bplaceholderSrc\(\s*(?:["']([a-z0-9-]+)["'])?\s*\)/g)) {
      names.add(m[1] || "square-1x1");
    }
    for (const m of content.matchAll(/<Placeholder\b([^>]*)/g)) {
      const attrs = m[1];
      const staticRatio = attrs.match(/\bratio\s*=\s*["']([a-z0-9-]+)["']/);
      if (staticRatio) {
        names.add(staticRatio[1]);
      } else if (!/\bratio\s*=/.test(attrs)) {
        names.add("square-1x1");
      } else if (attrs.includes('"icon"') || attrs.includes("'icon'")) {
        names.add("icon");
      }
    }
    if (/<IconPlaceholder\b/.test(content)) {
      names.add("square-1x1");
    }
    // Include every canonical ratio literal appearing anywhere in the file (covers ternaries, maps, and dynamic templates).
    for (const ratio of PLACEHOLDER_RATIO_LITERALS) {
      if (content.includes(`"${ratio}"`) || content.includes(`'${ratio}'`)) {
        names.add(ratio);
      }
    }
    if (/\/placeholders\/\$\{/.test(content) && (content.includes('"icon"') || content.includes("'icon'"))) {
      names.add("icon");
    }
  }
  const assets = [];
  for (const name of [...names].sort()) {
    const abs = path.join(PLACEHOLDERS_DIR, `${name}.svg`);
    if (!fs.existsSync(abs)) continue;
    assets.push({
      path: repoRelPath(abs),
      type: "registry:file",
      target: `~/public/placeholders/${name}.svg`,
      content: fs.readFileSync(abs, "utf8"),
    });
  }
  return assets;
}

const cuiTailwindTheme = parseCuiTailwindTheme(path.join(SRC_DIR, "primitives/tokens.ts"));

function emitRegistryItem(itemManifest) {
  const normalizedFiles = itemManifest.files.map((f) => ({
    ...f,
    target: f.target ?? f.path,
  }));
  const fullManifest = { ...itemManifest, files: normalizedFiles };
  fs.writeFileSync(path.join(BASE_DIR, `${fullManifest.name}.json`), JSON.stringify(fullManifest, null, 2) + "\n");
  registryItems.push({
    name: fullManifest.name,
    type: fullManifest.type,
    title: fullManifest.title,
    description: fullManifest.description,
    docs: fullManifest.docs,
    dependencies: fullManifest.dependencies,
    registryDependencies: fullManifest.registryDependencies,
    files: normalizedFiles.map((f) => ({ path: f.path, type: f.type, target: f.target })),
    meta: fullManifest.meta,
  });
}

/**
 * Companion registry items required by an item's CSS/slot contract, documented usage snippet,
 * or hero preview example even when its own .tsx keeps a strict layer import fence (for example,
 * primitives/checkbox-card renders data-slot="selector-card" and composes SelectorCard* + Price
 * in docs/examples without importing selectors/ in source).
 */
const COMPANION_REGISTRY_DEPS = {
  "bottom-sheet": ["button", "variant-swatch"],
  carousel: ["product-image"],
  "checkbox-card": ["selector", "price"],
  dialog: ["button"],
  "free-shipping-progress": ["button"],
  gift: ["quantity-stepper"],
  "gift-rewards": ["quantity-stepper"],
  item: ["quantity-stepper"],
  "offer-card": ["button", "included-list"],
  "order-summary": ["price"],
  "promo-bar": ["countdown"],
  selector: ["price"],
  "social-proof": ["rating"],
  "sticky-buy-bar": ["button"],
};

// 4a. Layer 1 & 2: Primitives, Selectors & Widgets
for (const layer of ["primitives", "selectors", "widgets"]) {
  const layerDir = path.join(SRC_DIR, layer);
  const tsxFiles = listFiles(layerDir, /^[a-z0-9-]+\.tsx$/);

  for (const file of tsxFiles) {
    const slug = file.replace(/\.tsx$/, "");
    const tsxPath = path.join(layerDir, file);
    const cssPath = path.join(layerDir, `${slug}.css`);
    const tokensPath = path.join(layerDir, `${slug}.tokens.ts`);

    const tsxContent = fs.readFileSync(tsxPath, "utf8");
    const files = [
      {
        path: repoRelPath(tsxPath),
        type: layer === "primitives" ? "registry:ui" : "registry:block",
        target: `@components/ecommerceui/${layer}/${file}`,
        content: tsxContent,
      },
    ];
    const sourceFiles = [{ srcPath: tsxPath, content: tsxContent }];

    if (fs.existsSync(cssPath)) {
      files.push({
        path: repoRelPath(cssPath),
        type: "registry:style",
        target: `@components/ecommerceui/${layer}/${slug}.css`,
        content: fs.readFileSync(cssPath, "utf8"),
      });
    }
    if (fs.existsSync(tokensPath)) {
      const tokensContent = fs.readFileSync(tokensPath, "utf8");
      files.push({
        path: repoRelPath(tokensPath),
        type: "registry:lib",
        target: `@components/ecommerceui/${layer}/${slug}.tokens.ts`,
        content: tokensContent,
      });
      sourceFiles.push({ srcPath: tokensPath, content: tokensContent });
    }

    emitRegistryItem({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug,
      type: layer === "primitives" ? "registry:ui" : "registry:block",
      title: toTitle(slug),
      description: `${toTitle(slug)} ${LAYER_DESCRIPTION_NOUN[layer]} from @ecommerceui/kit wired to --ec-* OKLCH tokens.`,
      docs: `Installed. Import it from @/components/ecommerceui/${layer}/${slug}. No CSS import or wrapper needed.`,
      dependencies: detectExternalDeps(sourceFiles),
      registryDependencies: detectRegistryDeps(sourceFiles, slug, COMPANION_REGISTRY_DEPS[slug] ?? []),
      files,
      meta: {
        layer,
        targets: ["shadcn-react", "html"],
        locales: ["en", "pt-BR", "es", "de", "fr"],
      },
    });
  }
}

// 4b. Layer 3: Sections (packages/kit/src/sections/<role>/<slug>/)
const sectionsRoot = path.join(SRC_DIR, "sections");
for (const role of listSubdirs(sectionsRoot)) {
  const roleDir = path.join(sectionsRoot, role);
  for (const dirSlug of listSubdirs(roleDir)) {
    const itemDir = path.join(roleDir, dirSlug);
    const indexPath = path.join(itemDir, "index.tsx");
    if (!fs.existsSync(indexPath)) continue;

    const meta = readJsonIfExists(path.join(itemDir, "meta.json")) ?? {};
    const slug = meta.slug || dirSlug;

    // Collect full source files in canonical order: index.tsx, demo.ts, meta.json, then extras (CSS, _parts/*)
    const discovered = walkRelativeFiles(itemDir);
    const priority = ["index.tsx", "demo.ts", "meta.json"];
    discovered.sort((a, b) => {
      const pa = priority.indexOf(a.rel);
      const pb = priority.indexOf(b.rel);
      if (pa !== -1 || pb !== -1) {
        return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
      }
      return a.rel.localeCompare(b.rel);
    });

    const files = [];
    const sourceFiles = [];
    for (const { rel, abs } of discovered) {
      const content = fs.readFileSync(abs, "utf8");
      files.push({
        path: repoRelPath(abs),
        type: classifyRegistryFileType(rel, "registry:block"),
        target: `@components/ecommerceui/sections/${role}/${dirSlug}/${rel}`,
        content,
      });
      if (/\.(?:tsx?|mjs)$/.test(rel)) {
        sourceFiles.push({ srcPath: abs, content });
      }
    }
    files.push(...detectPlaceholderFiles(sourceFiles));

    emitRegistryItem({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug,
      type: "registry:block",
      title: meta.title || toTitle(slug),
      description:
        meta.description ||
        `${toTitle(slug)} direct-response ${role} section from @ecommerceui/kit wired to --ec-* OKLCH tokens.`,
      docs: `Installed. Import it from @/components/ecommerceui/sections/${role}/${dirSlug}. No CSS import or wrapper needed.`,
      dependencies: detectExternalDeps(sourceFiles),
      registryDependencies: detectRegistryDeps(sourceFiles, slug),
      files,
      meta: {
        ...(meta.id ? { id: meta.id } : {}),
        layer: "sections",
        role: meta.role || role,
        targets: normalizeTargets(meta.targets),
        locales: meta.locales ?? ["en", "pt-BR", "es"],
        ...(meta.storequantTelemetry ? { storequantTelemetry: meta.storequantTelemetry } : {}),
      },
    });
  }
}

// 4c. Layer 4: Templates (packages/kit/src/templates/<family>/<slug>/)
const templatesRoot = path.join(SRC_DIR, "templates");
for (const family of listSubdirs(templatesRoot)) {
  const familyDir = path.join(templatesRoot, family);
  for (const dirSlug of listSubdirs(familyDir)) {
    const itemDir = path.join(familyDir, dirSlug);
    const indexPath = path.join(itemDir, "index.tsx");
    if (!fs.existsSync(indexPath)) continue;

    const meta = readJsonIfExists(path.join(itemDir, "meta.json")) ?? {};
    const slug = meta.slug || dirSlug;

    const discovered = walkRelativeFiles(itemDir);
    const priority = ["index.tsx", "demo.ts", "meta.json"];
    discovered.sort((a, b) => {
      const pa = priority.indexOf(a.rel);
      const pb = priority.indexOf(b.rel);
      if (pa !== -1 || pb !== -1) {
        return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
      }
      return a.rel.localeCompare(b.rel);
    });

    const files = [];
    const sourceFiles = [];
    for (const { rel, abs } of discovered) {
      const content = fs.readFileSync(abs, "utf8");
      files.push({
        path: repoRelPath(abs),
        type: classifyRegistryFileType(rel, "registry:block"),
        target: `@components/ecommerceui/templates/${family}/${dirSlug}/${rel}`,
        content,
      });
      if (/\.(?:tsx?|mjs)$/.test(rel)) {
        sourceFiles.push({ srcPath: abs, content });
      }
    }
    files.push(...detectPlaceholderFiles(sourceFiles));

    const sectionsUsed = Array.isArray(meta.sectionsUsed) ? meta.sectionsUsed : [];
    const selectorsUsed = Array.isArray(meta.selectorsUsed) ? meta.selectorsUsed : [];

    emitRegistryItem({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug,
      type: "registry:block",
      title: meta.title || toTitle(slug),
      description:
        meta.description ||
        `${toTitle(slug)} direct-response ${family} template from @ecommerceui/kit wired to --ec-* OKLCH tokens.`,
      docs: `Installed. Import it from @/components/ecommerceui/templates/${family}/${dirSlug}. No CSS import or wrapper needed.`,
      dependencies: detectExternalDeps(sourceFiles),
      registryDependencies: detectRegistryDeps(sourceFiles, slug, sectionsUsed),
      files,
      meta: {
        ...(meta.id ? { id: meta.id } : {}),
        layer: "templates",
        family: meta.type || family,
        targets: ["shadcn-react", "html"],
        locales: meta.locales ?? ["en", "pt-BR", "es"],
        sectionsUsed,
        selectorsUsed,
        ...(meta.storequantBenchmark ? { storequantBenchmark: meta.storequantBenchmark } : {}),
        ...(meta.addedAt ? { addedAt: meta.addedAt } : {}),
      },
    });
  }
}

// 4d. Shared library item: helpers, token types, base styles and the --cui-* -> --ec-* token bridge
{
  const libDir = path.join(SRC_DIR, "primitives/_lib");
  const files = [];
  const sourceFiles = [];
  for (const file of listFiles(libDir, /\.tsx?$/)) {
    const abs = path.join(libDir, file);
    const content = fs.readFileSync(abs, "utf8");
    files.push({
      path: repoRelPath(abs),
      type: "registry:lib",
      target: `@components/ecommerceui/primitives/_lib/${file}`,
      content,
    });
    sourceFiles.push({ srcPath: abs, content });
  }
  for (const file of listFiles(path.join(SRC_DIR, "i18n"), /\.ts$/)) {
    const abs = path.join(SRC_DIR, "i18n", file);
    const content = fs.readFileSync(abs, "utf8");
    files.push({
      path: repoRelPath(abs),
      type: "registry:lib",
      target: `@components/ecommerceui/i18n/${file}`,
      content,
    });
    sourceFiles.push({ srcPath: abs, content });
  }
  const tokensTsPath = path.join(SRC_DIR, "primitives/tokens.ts");
  const baseCssPath = path.join(SRC_DIR, "primitives/base.css");
  const tokensCssPath = path.join(SRC_DIR, "styles/tokens.css");
  const ecThemeTokensCssPath = path.join(SRC_DIR, "styles/ec-theme.tokens.css");
  const ecRolesCssPath = path.join(SRC_DIR, "styles/ec-roles.css");
  const tokensTs = fs.readFileSync(tokensTsPath, "utf8");
  files.push({
    path: repoRelPath(tokensTsPath),
    type: "registry:lib",
    target: "@components/ecommerceui/primitives/tokens.ts",
    content: tokensTs,
  });
  files.push({
    path: repoRelPath(baseCssPath),
    type: "registry:style",
    target: "@components/ecommerceui/primitives/base.css",
    content: fs.readFileSync(baseCssPath, "utf8"),
  });
  files.push({
    path: repoRelPath(tokensCssPath),
    type: "registry:style",
    target: "@components/ecommerceui/styles/tokens.css",
    content: tokenBridgeCss,
  });
  emitRegistryItem({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: LIB_SLUG,
    type: "registry:lib",
    title: "Commerce Lib",
    description:
      "Shared helpers, locale dictionaries, token types, base styles, the --cui-* to --ec-* token bridge, and cui-* Tailwind v4 theme utilities.",
    docs: "Installed. Shared helpers, base styles, and tokens live under @/components/ecommerceui/primitives/_lib and @/components/ecommerceui/i18n/locales. No CSS import or wrapper needed.",
    dependencies: detectExternalDeps(sourceFiles),
    registryDependencies: detectRegistryDeps(sourceFiles, LIB_SLUG),
    cssVars: {
      theme: cuiTailwindTheme,
    },
    files,
    meta: { layer: "lib", targets: ["shadcn-react", "html"], locales: ["en", "pt-BR", "es", "de", "fr"] },
  });

  emitRegistryItem({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: THEME_SLUG,
    type: "registry:style",
    title: "Commerce Theme Defaults",
    description:
      "Default 79-token --ec-* OKLCH theme fallback (:where(:root)) and .ec-* direct-response role classes (@layer components) for standalone sections and templates.",
    docs: "Installed. Default --ec-* tokens and .ec-* role classes live in @/components/ecommerceui/styles; sections and templates import them automatically.",
    dependencies: [],
    registryDependencies: [],
    files: [
      {
        path: repoRelPath(ecThemeTokensCssPath),
        type: "registry:style",
        target: "@components/ecommerceui/styles/ec-theme.tokens.css",
        content: ecThemeTokensCss,
      },
      {
        path: repoRelPath(ecRolesCssPath),
        type: "registry:style",
        target: "@components/ecommerceui/styles/ec-roles.css",
        content: ecRolesCss,
      },
    ],
    meta: { layer: "lib", targets: ["shadcn-react", "html"], locales: ["en", "pt-BR", "es", "de", "fr"] },
  });
}

// 4e. Layer 5: Examples (packages/kit/src/examples/<name>.tsx), each with the ./_lib helpers it imports
{
  const examplesDir = path.join(SRC_DIR, "examples");
  for (const file of listFiles(examplesDir, /^[a-z0-9-]+\.tsx$/)) {
    const slug = file.replace(/\.tsx$/, "");
    const abs = path.join(examplesDir, file);
    const content = fs.readFileSync(abs, "utf8");
    const isBlock = slug.startsWith("block-");
    const files = [
      {
        path: repoRelPath(abs),
        type: isBlock ? "registry:block" : "registry:example",
        target: `@components/ecommerceui/examples/${file}`,
        content,
      },
    ];
    const sourceFiles = [{ srcPath: abs, content }];
    const seen = new Set([abs]);
    for (let i = 0; i < sourceFiles.length; i++) {
      for (const spec of extractImportSpecifiers(sourceFiles[i].content)) {
        if (!spec.startsWith(".")) continue;
        const base = path.resolve(path.dirname(sourceFiles[i].srcPath), spec);
        const helper = [`${base}.ts`, `${base}.tsx`].find((candidate) => fs.existsSync(candidate));
        if (!helper || seen.has(helper) || !helper.startsWith(path.join(examplesDir, "_lib") + path.sep)) continue;
        seen.add(helper);
        const helperContent = fs.readFileSync(helper, "utf8");
        files.push({
          path: repoRelPath(helper),
          type: "registry:lib",
          target: `@components/ecommerceui/examples/_lib/${path.basename(helper)}`,
          content: helperContent,
        });
        sourceFiles.push({ srcPath: helper, content: helperContent });
      }
    }
    files.push(...detectPlaceholderFiles(sourceFiles));
    const summary = content.match(/\/\*\*\s*([^*]+?)\s*\*\/\s*export default function/);
    emitRegistryItem({
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug,
      type: isBlock ? "registry:block" : "registry:example",
      title: toTitle(slug),
      description: summary
        ? summary[1].replace(/\s+/g, " ")
        : `${toTitle(slug)} ${isBlock ? "block" : "example"} composed from @ecommerceui/kit parts.`,
      docs: `Installed. Import it from @/components/ecommerceui/examples/${slug}. No CSS import or wrapper needed.`,
      dependencies: detectExternalDeps(sourceFiles),
      registryDependencies: detectRegistryDeps(sourceFiles, slug),
      files,
      meta: { layer: "examples", targets: ["shadcn-react"], locales: ["en"] },
    });
  }
}

// 4f. Static closure checks:
//     (1) Explicit file targets and relative .ts/.tsx/.css import closure across all registry items.
//     (2) Acyclic registryDependencies graph.
//     (3) Rendered data-slot closure (install-time registryDependencies + standalone runtime CSS imports).
//     (4) CSS custom property closure (--_cui-* private vars defined inside runtime CSS closure; --cui-* in tokens.css).
//     (5) Docs usage snippets and hero preview examples (when apps/web/src/docs/pages is present) only import
//         from items within the documented item's transitive registryDependencies closure.
//     For end-to-end real shadcn CLI install verification, run `pnpm test:install`.
{
  const manifests = new Map(
    registryItems.map((item) => [item.name, JSON.parse(fs.readFileSync(path.join(BASE_DIR, `${item.name}.json`), "utf8"))]),
  );
  const closureOf = (name, seen = new Set()) => {
    if (seen.has(name) || !manifests.has(name)) return seen;
    seen.add(name);
    for (const dep of manifests.get(name).registryDependencies ?? []) closureOf(dep.replace(/^@ecommerceui\//, ""), seen);
    return seen;
  };
  const issues = [];

  // Map every virtual registry file path -> { content, owner }
  const allFileContents = new Map();
  for (const [name, manifest] of manifests) {
    for (const file of manifest.files) {
      if (!allFileContents.has(file.path)) {
        allFileContents.set(file.path, { content: file.content, owner: name });
      }
    }
  }

  // Resolve a relative specifier against a virtual registry file path
  function resolveVirtualImport(fromPath, spec) {
    const base = path.posix.join(path.posix.dirname(fromPath), spec);
    for (const candidate of [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`]) {
      if (allFileContents.has(candidate)) return candidate;
    }
    return null;
  }

  // Follow ONLY actual JS/TS/CSS import edges from an item's own files (runtime closure, ignoring install-only registryDeps)
  function runtimeCssClosureOf(manifest) {
    const visitedFiles = new Set();
    const cssPaths = new Set();
    const queue = manifest.files.filter((f) => /\.tsx?$/.test(f.path)).map((f) => f.path);
    while (queue.length > 0) {
      const cur = queue.shift();
      if (visitedFiles.has(cur)) continue;
      visitedFiles.add(cur);
      const entry = allFileContents.get(cur);
      if (!entry) continue;
      if (cur.endsWith(".css")) {
        cssPaths.add(cur);
        continue;
      }
      for (const spec of extractImportSpecifiers(entry.content)) {
        if (!spec.startsWith(".")) continue;
        const resolved = resolveVirtualImport(cur, spec);
        if (resolved && !visitedFiles.has(resolved)) {
          if (resolved.endsWith(".css")) cssPaths.add(resolved);
          else queue.push(resolved);
        }
      }
    }
    return cssPaths;
  }

  // Index component CSS metadata: styled data-slots, defined/read --_cui-* vars, and read --cui-* tokens
  const cssMetaByPath = new Map();
  const cssSlugByPath = new Map();
  const componentCssSlugs = [];
  const slotStylers = new Map(); // slot -> Set<slug>
  const privVarDefiners = new Map(); // --_cui-* -> Set<slug>
  const definedCuiTokens = new Set([...tokenBridgeCss.matchAll(/(--cui-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const baseCssRaw = fs.readFileSync(path.join(SRC_DIR, "primitives/base.css"), "utf8");
  for (const m of baseCssRaw.matchAll(/(--cui-[a-z0-9-]+)\s*:/g)) definedCuiTokens.add(m[1]);
  // Per-instance component-local --cui-* settings (set inline or per instance with explicit CSS fallbacks;
  // intentionally omitted from global styles/tokens.css so responsive fallback chains stay intact).
  const COMPONENT_LOCAL_CUI_VARS = new Set([
    "--cui-carousel-slide",
    "--cui-carousel-slide-md",
    "--cui-carousel-slide-lg",
    "--cui-carousel-gap-md",
    "--cui-carousel-gap-lg",
    "--cui-carousel-inset",
    "--cui-carousel-thumbs",
    "--cui-carousel-thumb-ratio",
    // Unset by default, read with a fallback: their defaults are roles a page may scope on a wrapper.
    "--cui-button-font-size",
    "--cui-carousel-inactive-scale",
    "--cui-accordion-icon-color",
    "--cui-offer-card-radius",
    "--cui-offer-card-title-weight",
    "--cui-offer-card-ribbon-radius",
    "--cui-offer-card-terms-fg",
    "--cui-carousel-control",
    "--cui-carousel-active-slide",
    "--cui-carousel-control-border",
    "--cui-carousel-dot-active-width",
    "--cui-carousel-control-fg",
    "--cui-carousel-dot-active-size",
    "--cui-offer-card-border",
    "--cui-offer-card-ribbon-font-size",
    "--cui-offer-card-ribbon-padding",
    "--cui-offer-card-guarantee-weight",
    "--cui-sticky-buy-bar-bg",
    "--cui-sticky-buy-bar-fg",
    "--cui-sticky-buy-bar-border",
    "--cui-gift-compare-fg",
    "--cui-included-list-excluded-fg",
    "--cui-included-list-excluded-mark",
    "--cui-included-list-strike",
    "--cui-carousel-dot-radius",
    "--cui-carousel-thumb-opacity",
    "--cui-carousel-thumb-size",
    "--cui-selector-indicator-dot",
    "--cui-selector-indicator-ring",
    "--cui-selector-segment-height",
    "--cui-selector-segment-font-size",
    "--cui-tabs-track-border",
    "--cui-tabs-track-radius",
    "--cui-tabs-thumb-radius",
    "--cui-gift-tile-width",
    "--cui-quantity-stepper-gap",
    "--cui-quantity-stepper-count-width",
    "--cui-checkbox-card-border",
    "--cui-checkbox-card-soft",
    "--cui-countdown-tile",
    "--cui-included-list-chip",
    "--cui-included-list-chip-foreground",
    "--cui-included-list-check-bg",
    "--cui-included-list-check-fg",
    "--cui-included-list-highlight",
    "--cui-social-proof-avatar-background",
    "--cui-social-proof-ring",
    "--cui-social-proof-avatar-foreground",
    "--cui-carousel-progress-fill",
    "--cui-carousel-progress-track",
    "--cui-text-field-bg",
    "--cui-text-field-radius",
    "--cui-carousel-thumb-radius",
    "--cui-carousel-thumbs-md",
    "--cui-carousel-thumbs-lg",
    "--cui-tabs-chip-bg",
    "--cui-tabs-chip-fg",
    "--cui-tabs-underline-bg",
    "--cui-tabs-underline-chosen-fg",
    "--cui-tabs-trigger-height",
    "--cui-tabs-trigger-font-family",
    "--cui-tabs-trigger-font-size",
    "--cui-tabs-trigger-font-weight",
    "--cui-text-field-border",
    "--cui-text-field-edge-width",
    "--cui-text-field-edge-image",
    "--cui-text-field-placeholder",
    "--cui-text-field-icon-color",
    "--cui-text-field-font-family",
    "--cui-text-field-font-size",
    "--cui-text-field-text-transform",
    "--cui-text-field-letter-spacing",
    "--cui-text-field-label-font-family",
    "--cui-text-field-label-weight",
    "--cui-text-field-label-color",
    "--cui-sticky-buy-bar-font-family",
    "--cui-selector-title-size",
    "--cui-selector-price-size",
    "--cui-selector-note-size",
    "--cui-selector-radius",
    "--cui-selector-padding-x",
    "--cui-selector-indicator-ring-width",
    "--cui-selector-border-style",
    "--cui-countdown-value-weight",
    "--cui-countdown-panel-border",
    "--cui-countdown-panel-radius",
    "--cui-button-price-height",
    "--cui-button-price-radius",
    "--cui-button-price-gap",
    "--cui-button-price-compare-weight",
    "--cui-tabs-folder-bg",
    "--cui-tabs-folder-fg",
    "--cui-tabs-folder-rest-bg",
    "--cui-tabs-folder-radius",
    "--cui-tabs-folder-padding",
  ]);
  // Private vars a container sets for whatever it holds (a chosen card hands its text colour down). A reader may sit in
  // any component, so each read needs a fallback that gives the component's own look when no container set it.
  const CONTEXT_PRIVATE_VARS = new Set(["--_on-fill"]);

  for (const [name, manifest] of manifests) {
    if (!["primitives", "selectors", "widgets"].includes(manifest.meta?.layer)) continue;
    for (const file of manifest.files) {
      if (!file.path.endsWith(".css")) continue;
      const stripped = file.content.replace(/\/\*[\s\S]*?\*\//g, "");
      const flattened = flattenCssNesting(file.content, { filename: file.path }).replace(/\/\*[\s\S]*?\*\//g, "");
      const definedPriv = new Set([...stripped.matchAll(/(--_[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
      const readPriv = new Set([...stripped.matchAll(/var\(\s*(--_[a-z0-9-]+)/g)].map((m) => m[1]));
      const readCui = new Set([...stripped.matchAll(/var\(\s*(--cui-[a-z0-9-]+)/g)].map((m) => m[1]));
      const styledSlots = new Set([...stripped.matchAll(/\[data-slot=["']?([a-z0-9-]+)["']?\]/g)].map((m) => m[1]));
      cssMetaByPath.set(file.path, { slug: name, stripped, flattened, definedPriv, readPriv, readCui, styledSlots });
      cssSlugByPath.set(file.path, name);
      componentCssSlugs.push(name);
      for (const s of styledSlots) {
        if (!slotStylers.has(s)) slotStylers.set(s, new Set());
        slotStylers.get(s).add(name);
      }
      for (const v of definedPriv) {
        if (!privVarDefiners.has(v)) privVarDefiners.set(v, new Set());
        privVarDefiners.get(v).add(name);
      }
    }
  }
  const cssSlugsLongestFirst = [...new Set(componentCssSlugs)].sort((a, b) => b.length - a.length);
  const primaryCssOwnerOfSlot = (slot) => cssSlugsLongestFirst.find((s) => slot === s || slot.startsWith(`${s}-`)) ?? null;

  // (1) Explicit target, source path existence, docs line & relative import closure + (3) data-slot closure + (4) CSS var closure
  for (const [name, manifest] of manifests) {
    if (typeof manifest.docs !== "string" || !manifest.docs.trim() || manifest.docs.includes("\n")) {
      issues.push(`${name}: missing single-line docs string`);
    }
    for (const file of manifest.files) {
      if (!file.target) {
        issues.push(`${name}: ${file.path} is missing an explicit target`);
      }
      if (!fs.existsSync(path.join(REPO_ROOT, file.path))) {
        issues.push(`${name}: source file "${file.path}" does not exist relative to repo root`);
      }
    }
    const depClosure = closureOf(name);
    const installed = new Set([...depClosure].flatMap((dep) => manifests.get(dep).files.map((f) => f.path)));
    for (const file of manifest.files) {
      if (!/\.tsx?$/.test(file.path)) continue;
      for (const spec of extractImportSpecifiers(file.content)) {
        if (!spec.startsWith(".")) continue;
        const base = path.posix.join(path.posix.dirname(file.path), spec);
        if (![base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].some((candidate) => installed.has(candidate))) {
          issues.push(`${name}: ${file.path} imports "${spec}", which is absent from its static file closure`);
        }
      }
    }

    // Standalone runtime CSS closure for this item
    const runtimeCssPaths = runtimeCssClosureOf(manifest);
    const runtimeStyledSlots = new Set();
    const runtimeDefinedPriv = new Set();
    for (const cssPath of runtimeCssPaths) {
      const meta = cssMetaByPath.get(cssPath);
      if (!meta) continue;
      for (const s of meta.styledSlots) runtimeStyledSlots.add(s);
      for (const v of meta.definedPriv) runtimeDefinedPriv.add(v);
    }

    // (3) Check every static data-slot rendered by this item's TSX files
    for (const file of manifest.files) {
      if (!file.path.endsWith(".tsx")) continue;
      for (const m of file.content.matchAll(/data-slot=["']([a-z0-9-]+)["']/g)) {
        const slot = m[1];
        if (slot === "commerce-root") continue;
        const stylers = slotStylers.get(slot);
        if (!stylers || stylers.size === 0) continue;
        const owner = primaryCssOwnerOfSlot(slot);
        if (owner && !depClosure.has(owner)) {
          issues.push(`${name}: renders data-slot="${slot}" whose primary CSS owner "${owner}" is missing from registryDependencies`);
        } else if (!owner && ![...stylers].some((s) => depClosure.has(s))) {
          issues.push(`${name}: renders data-slot="${slot}" styled only in [${[...stylers].join(", ")}], absent from registryDependencies`);
        }
        if (!runtimeStyledSlots.has(slot)) {
          issues.push(`${name}: renders data-slot="${slot}" which is unstyled in its standalone runtime CSS import closure`);
        } else if (owner && owner !== name && ["primitives", "selectors", "widgets"].includes(manifest.meta?.layer)) {
          // Cross-owned slot (e.g. checkbox-card rendering selector-card): verify own runtime CSS defines structural box styling
          const ownRules = [...runtimeCssPaths]
            .map((p) => cssMetaByPath.get(p)?.flattened ?? "")
            .join("\n");
          const hasBoxLayout = new RegExp(`\\[data-slot=["']?${slot}["']?\\][^\\{]*\\{[^}]*\\b(?:display|border|padding)\\s*:`).test(ownRules);
          if (!hasBoxLayout) {
            issues.push(
              `${name}: renders cross-owned data-slot="${slot}" (owner "${owner}") without structural display/border/padding rules in its standalone CSS`,
            );
          }
        }
      }
    }

    // (4) Check CSS custom properties read by this item's own CSS files
    for (const file of manifest.files) {
      if (!file.path.endsWith(".css")) continue;
      const meta = cssMetaByPath.get(file.path);
      if (!meta) continue;
      for (const v of meta.readPriv) {
        if (CONTEXT_PRIVATE_VARS.has(v)) {
          if (new RegExp(`var\\(\\s*${v}\\s*\\)`).test(meta.stripped)) {
            issues.push(`${name}: ${file.path} reads context var ${v} without a CSS fallback`);
          }
          continue;
        }
        const definers = privVarDefiners.get(v);
        if (!definers || definers.size === 0) continue; // set inline via TSX style={{}}
        if (![...definers].some((d) => depClosure.has(d))) {
          issues.push(`${name}: ${file.path} reads ${v} defined only in [${[...definers].join(", ")}], absent from registryDependencies`);
        }
        if (!runtimeDefinedPriv.has(v)) {
          issues.push(`${name}: ${file.path} reads ${v} which is undefined in its standalone runtime CSS closure (defined in [${[...definers].join(", ")}])`);
        }
      }
      for (const tok of meta.readCui) {
        if (definedCuiTokens.has(tok)) continue;
        if (COMPONENT_LOCAL_CUI_VARS.has(tok)) {
          const withoutFallbackRe = new RegExp(`var\\(\\s*${tok}\\s*\\)`);
          if (withoutFallbackRe.test(meta.stripped)) {
            issues.push(`${name}: ${file.path} reads component-local ${tok} without a CSS fallback`);
          }
          continue;
        }
        issues.push(`${name}: ${file.path} reads unknown token ${tok} absent from styles/tokens.css`);
      }
    }
  }

  // (2) Acyclic registryDependencies
  {
    const visited = new Set();
    const inStack = new Set();
    const checkCycle = (node, trail) => {
      visited.add(node);
      inStack.add(node);
      for (const rawDep of manifests.get(node)?.registryDependencies ?? []) {
        const dep = rawDep.replace(/^@ecommerceui\//, "");
        if (!manifests.has(dep)) continue;
        if (inStack.has(dep)) {
          issues.push(`Circular registryDependencies: ${[...trail.slice(trail.indexOf(dep)), dep].join(" -> ")}`);
        } else if (!visited.has(dep)) {
          checkCycle(dep, [...trail, dep]);
        }
      }
      inStack.delete(node);
    };
    for (const name of manifests.keys()) {
      if (!visited.has(name)) checkCycle(name, [name]);
    }
  }

  // (5) Docs usage snippets and hero preview examples (when inside the monorepo)
  const webDocsPagesDir = path.resolve(KIT_DIR, "..", "..", "apps", "web", "src", "docs", "pages");
  if (fs.existsSync(webDocsPagesDir)) {
    const exportToSlug = new Map();
    for (const [name, manifest] of manifests) {
      if (!["primitives", "selectors", "widgets"].includes(manifest.meta?.layer)) continue;
      for (const file of manifest.files) {
        if (!file.path.endsWith(".tsx")) continue;
        for (const m of file.content.matchAll(/export\s+(?:function|const|class|type)\s+([A-Z][A-Za-z0-9_]*)/g)) {
          exportToSlug.set(m[1], name);
        }
      }
    }
    for (const docFile of listFiles(webDocsPagesDir, /\.doc\.tsx$/)) {
      const src = fs.readFileSync(path.join(webDocsPagesDir, docFile), "utf8");
      const slug = src.match(/\bslug:\s*["']([^"']+)["']/)?.[1];
      if (!slug || !manifests.has(slug)) continue;
      const depClosure = closureOf(slug);
      // Usage snippet imports from @ecommerceui/kit
      for (const m of src.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']@ecommerceui\/kit["']/g)) {
        const names = m[1]
          .split(",")
          .map((s) => s.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0].trim())
          .filter(Boolean);
        for (const sym of names) {
          const owner = exportToSlug.get(sym);
          if (owner && !depClosure.has(owner)) {
            issues.push(`${slug}: docs usage (${docFile}) imports "${sym}" from "${owner}", which is absent from ${slug}'s registryDependencies closure`);
          }
        }
      }
      // Hero preview example imports
      const previewName = src.match(/\bpreview:\s*\{\s*name:\s*["']([^"']+)["']/)?.[1];
      if (previewName && manifests.has(previewName)) {
        for (const rawDep of manifests.get(previewName).registryDependencies ?? []) {
          const dep = rawDep.replace(/^@ecommerceui\//, "");
          if (dep !== LIB_SLUG && dep !== THEME_SLUG && !depClosure.has(dep)) {
            issues.push(`${slug}: docs preview example "${previewName}" depends on "${dep}", which is absent from ${slug}'s registryDependencies closure`);
          }
        }
      }
    }
  }

  if (issues.length) {
    throw new Error(`Registry static closure check failed:\n  ${issues.join("\n  ")}`);
  }
}

const registryIndex = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "@ecommerceui",
  homepage: "https://ecommerceui.com",
  items: registryItems,
};
const registryIndexJson = JSON.stringify(registryIndex, null, 2) + "\n";
fs.writeFileSync(path.join(REPO_ROOT, "registry.json"), registryIndexJson);
fs.writeFileSync(path.join(REGISTRY_DIR, "registry.json"), registryIndexJson);
fs.writeFileSync(path.join(REGISTRY_DIR, "r", "registry.json"), registryIndexJson);

// 4g. Sync dist/registry -> apps/web/public (when inside monorepo)
const webPublicDir = path.resolve(KIT_DIR, "..", "..", "apps", "web", "public");
let syncedWebPublic = false;
if (fs.existsSync(webPublicDir)) {
  const webBaseDir = path.join(webPublicDir, "r", "base");
  fs.rmSync(webBaseDir, { recursive: true, force: true });
  fs.mkdirSync(webBaseDir, { recursive: true });
  fs.copyFileSync(path.join(REGISTRY_DIR, "registry.json"), path.join(webPublicDir, "registry.json"));
  fs.copyFileSync(path.join(REGISTRY_DIR, "registry.json"), path.join(webPublicDir, "r", "registry.json"));
  for (const file of listFiles(BASE_DIR, /\.json$/)) {
    fs.copyFileSync(path.join(BASE_DIR, file), path.join(webBaseDir, file));
  }
  syncedWebPublic = true;
}

const htmlRendererCount = listFiles(htmlDir, /\.ts$/).filter(
  (f) => !["index.ts", "internal.ts", "root.ts"].includes(f),
).length;

const counts = {
  primitives: registryItems.filter((i) => i.meta.layer === "primitives").length,
  selectors: registryItems.filter((i) => i.meta.layer === "selectors").length,
  widgets: registryItems.filter((i) => i.meta.layer === "widgets").length,
  sections: registryItems.filter((i) => i.meta.layer === "sections").length,
  templates: registryItems.filter((i) => i.meta.layer === "templates").length,
  examples: registryItems.filter((i) => i.meta.layer === "examples").length,
};

console.log(
  `[build-registry] Built @ecommerceui/kit successfully:\n` +
    `  - Token bridge: src/styles/commerce-kit.css (${Object.keys(allTokens).length} --cui-* -> --ec-* tokens)\n` +
    `  - Shadow DOM CSS: src/styles/shadow.css + shadow-storefront.css (${htmlRendererCount} HTML renderers)\n` +
    `  - Shadcn Registry v2: dist/registry/registry.json + ${registryItems.length} item JSONs ` +
    `(${counts.primitives} primitives, ${counts.selectors} selectors, ${counts.widgets} widgets, ${counts.sections} sections, ${counts.templates} templates, ${counts.examples} examples)` +
    `${syncedWebPublic ? " [synced to apps/web/public/]" : ""}`,
);

/**
 * EcommerceUI Flat 79-Token OKLCH Brand Theme Compiler.
 * 79 core tokens every theme declares, plus optional tokens a theme declares only when brand.json sets them.
 *
 * Pure isomorphic TypeScript (zero Node/DOM/npm dependencies):
 * runs identically in Node CLI, Cloudflare Workers, and browser live preview.
 */

import {
  clampSrgbGamut,
  formatOklch,
  formatOklchExact,
  mixOklab,
  oklchContrast,
  oklchToSrgb,
  parseColor,
  shiftLightnessOklab,
  srgbToOklch,
  wcagContrast,
  type Oklch,
} from "./color-math.js";
import {
  normalizeBrandConfig,
  type BrandConfig,
  type ColorInput,
  type ColorPair,
  type GradientInput,
  type Density,
  type MotionPreset,
  type NormalizedBrandConfig,
  type ShadowStyle,
  type TypeScale,
  type TypeStep,
} from "./schema.js";

export const MAX_TOKENS = 80;

/**
 * Complete canonical 79-token registry (strictly <= 80 ceiling, one flat semantic layer).
 */
export const CANONICAL_TOKEN_NAMES = [
  // 1. Surfaces & Borders (8)
  "bg",
  "surface",
  "surface-raised",
  "dark-surface",
  "on-dark",
  "dark-muted",
  "border",
  "border-strong",
  // 2. Ink & Focus (4)
  "ink",
  "ink-muted",
  "ink-subtle",
  "ring",
  // 3. Brand & Accent Fills + Partners (10)
  "brand",
  "brand-fg",
  "brand-hover",
  "brand-ink",
  "brand-subtle",
  "accent",
  "accent-fg",
  "accent-hover",
  "accent-ink",
  "accent-subtle",
  // 4. Semantic Conversion & Commerce (19)
  "cta-bg",
  "cta-fg",
  "cta-hover",
  "savings-bg",
  "savings-fg",
  "sale-bg",
  "sale-fg",
  "badge-popular-bg",
  "badge-popular-fg",
  "urgent-bg",
  "urgent-fg",
  "positive-bg",
  "positive-fg",
  "star-fill",
  "star-empty",
  "selected-bg",
  "selected-border",
  "price",
  "compare-at",
  // 5. Typography (17)
  "font-display",
  "font-body",
  "font-mono",
  "text-hero",
  "text-h1",
  "text-h2",
  "text-h3",
  "text-lead",
  "text-body",
  "text-sm",
  "text-xs",
  "leading-display",
  "leading-body",
  "tracking-display",
  "tracking-caps",
  "weight-display",
  "case-button",
  // 6. Geometry, Depth & Layout (12)
  "radius",
  "radius-sm",
  "radius-card",
  "radius-button",
  "radius-input",
  "radius-badge",
  "border-width",
  "shadow-sm",
  "shadow-md",
  "shadow-lg",
  "page-max",
  "pad-x",
  // 7. Spacing & Density (5)
  "space-unit",
  "space-xs",
  "space-sm",
  "space-md",
  "space-lg",
  // 8. Motion (4)
  "duration-fast",
  "duration-base",
  "ease-out",
  "ease-spring",
] as const;

export type CanonicalTokenName = (typeof CANONICAL_TOKEN_NAMES)[number];

export const MAX_OPTIONAL_TOKENS = 66;

/**
 * Optional tokens. A theme declares one only when its brand.json sets the input, so the core stays at 79 and a
 * theme without these inputs is byte-identical. Every reader gives a core fallback: `var(--ec-x, <core token>)`.
 */
export const OPTIONAL_TOKEN_NAMES = [
  "heading-ink",
  "highlight-ink",
  "mark-bg",
  "band-tint",
  "chip-bg",
  "chip-fg",
  "countdown-tile-bg",
  "countdown-tile-fg",
  "promo-bg",
  "promo-fg",
  "promo-title",
  "selected-fg",
  "font-ui",
  "cta-weight",
  "cta-border",
  "cta-shadow",
  "option-bg",
  "option-case",
  "selected-mark",
  "selected-shadow",
  "banner-bg",
  "banner-fg",
  "banner-selected-bg",
  "banner-selected-fg",
  "cta-primary-shadow",
  "cta-fill",
  "cta-fill-hover",
  "cta-alt-bg",
  "cta-alt-fg",
  "control-track",
  "control-fg",
  "control-thumb",
  "control-thumb-fg",
  "control-thumb-shadow",
  "badge-accent-bg",
  "badge-accent-fg",
  "info-bg",
  "info-fg",
  "weight-ui",
  "font-control",
  "font-accent",
  "label-case",
  "selected-width",
  "control-thumb-border",
  "selected-border-fg",
  "brand-ink-on-dark",
  "cta-disabled-bg",
  "cta-disabled-fg",
  "cta-alt-hover",
  "cta-secondary-fill",
  "cta-secondary-fill-hover",
  "shadow-hard",
  "body-ink",
  "eyebrow-ink",
  "alert-ink",
  "cta-chip-bg",
  "cta-chip-compare",
  "savings-ink",
  "rule",
  "leading-hero",
  "leading-h1",
  "leading-h2",
  "leading-h3",
  "text-cta",
  "font-cta",
  "cta-height",
] as const;

export type OptionalTokenName = (typeof OPTIONAL_TOKEN_NAMES)[number];

/** Optional tokens that may hold a gradient. Only a `background` may read one; every other colour token is solid. */
export const GRADIENT_TOKEN_NAMES = ["promo-bg", "cta-fill", "cta-fill-hover", "cta-secondary-fill", "cta-secondary-fill-hover"] as const satisfies readonly OptionalTokenName[];

export const COLOR_TOKEN_NAMES = [
  "bg",
  "surface",
  "surface-raised",
  "dark-surface",
  "on-dark",
  "dark-muted",
  "border",
  "border-strong",
  "ink",
  "ink-muted",
  "ink-subtle",
  "ring",
  "brand",
  "brand-fg",
  "brand-hover",
  "brand-ink",
  "brand-subtle",
  "accent",
  "accent-fg",
  "accent-hover",
  "accent-ink",
  "accent-subtle",
  "cta-bg",
  "cta-fg",
  "cta-hover",
  "savings-bg",
  "savings-fg",
  "sale-bg",
  "sale-fg",
  "badge-popular-bg",
  "badge-popular-fg",
  "urgent-bg",
  "urgent-fg",
  "positive-bg",
  "positive-fg",
  "star-fill",
  "star-empty",
  "selected-bg",
  "selected-border",
  "price",
  "compare-at",
] as const;

export type ColorTokenName = (typeof COLOR_TOKEN_NAMES)[number];

export const MANDATORY_TEXT_PAIRS: ReadonlyArray<readonly [ColorTokenName, ColorTokenName]> = [
  ["ink", "bg"],
  ["ink-muted", "bg"],
  ["ink-muted", "surface"],
  ["brand-fg", "brand"],
  ["cta-fg", "cta-bg"],
  ["accent-fg", "accent"],
  ["brand-ink", "bg"],
  ["accent-ink", "bg"],
  ["brand-ink", "brand-subtle"],
  ["accent-ink", "accent-subtle"],
  ["savings-fg", "savings-bg"],
  ["sale-fg", "sale-bg"],
  ["urgent-fg", "urgent-bg"],
  ["positive-fg", "positive-bg"],
  ["on-dark", "dark-surface"],
];

export const MANDATORY_UI_PAIRS: ReadonlyArray<readonly [ColorTokenName, ColorTokenName]> = [
  ["ring", "bg"],
  ["selected-border", "bg"],
  ["border-strong", "bg"],
];

const WHITE: Oklch = { l: 1, c: 0, h: 0 };
const BLACK: Oklch = { l: 0, c: 0, h: 0 };
const NEAR_BLACK: Oklch = { l: 0.16, c: 0, h: 0 };

const TYPE_SCALES: Record<TypeScale, Record<string, string>> = {
  compact: {
    "text-hero": "clamp(30px, 22px + 2.4vw, 48px)",
    "text-h1": "clamp(26px, 20px + 1.8vw, 38px)",
    "text-h2": "clamp(22px, 18px + 1.1vw, 29px)",
    "text-h3": "clamp(18px, 16px + 0.5vw, 21px)",
    "text-lead": "18px",
    "text-body": "16px",
    "leading-display": "1.12",
    "leading-body": "1.52",
    "tracking-display": "-0.015em",
    "weight-display": "700",
    "case-button": "none",
  },
  default: {
    "text-hero": "clamp(34px, 24px + 2.8vw, 56px)",
    "text-h1": "clamp(30px, 22px + 2.2vw, 44px)",
    "text-h2": "clamp(24px, 19px + 1.4vw, 34px)",
    "text-h3": "clamp(19px, 17px + 0.7vw, 24px)",
    "text-lead": "19px",
    "text-body": "17px",
    "leading-display": "1.1",
    "leading-body": "1.6",
    "tracking-display": "-0.02em",
    "weight-display": "700",
    "case-button": "none",
  },
  editorial: {
    "text-hero": "clamp(38px, 26px + 3.4vw, 66px)",
    "text-h1": "clamp(32px, 23px + 2.6vw, 50px)",
    "text-h2": "clamp(26px, 20px + 1.6vw, 38px)",
    "text-h3": "clamp(20px, 18px + 0.8vw, 26px)",
    "text-lead": "20px",
    "text-body": "17px",
    "leading-display": "1.06",
    "leading-body": "1.65",
    "tracking-display": "-0.025em",
    "weight-display": "600",
    "case-button": "uppercase",
  },
  display: {
    "text-hero": "clamp(40px, 22px + 4.2vw, 80px)",
    "text-h1": "clamp(34px, 19px + 3.1vw, 62px)",
    "text-h2": "clamp(28px, 16px + 2.1vw, 46px)",
    "text-h3": "clamp(21px, 17px + 0.9vw, 28px)",
    "text-lead": "20px",
    "text-body": "17px",
    "leading-display": "1.05",
    "leading-body": "1.6",
    "tracking-display": "-0.025em",
    "weight-display": "700",
    "case-button": "none",
  },
};

/** A number with at most four decimals and no trailing zeros. */
function formatNumber(value: number | undefined): string | undefined {
  return value === undefined ? undefined : String(Number(value.toFixed(4)));
}

/** A fixed size in px, or a clamp that runs from `min` at a 390px screen to `max` at 1440px. */
function formatTypeStep(step: TypeStep): string {
  if (typeof step === "number") return `${formatNumber(step)}px`;
  if (step.min === step.max) return `${formatNumber(step.min)}px`;
  const slope = (step.max - step.min) / (1440 - 390);
  const intercept = step.min - slope * 390;
  return `clamp(${formatNumber(step.min)}px, ${formatNumber(intercept)}px + ${formatNumber(slope * 100)}vw, ${formatNumber(step.max)}px)`;
}

const DENSITY_UNITS: Record<Density, string> = {
  compact: "3.5px",
  default: "4px",
  spacious: "5px",
};

const MOTION_PRESETS: Record<
  MotionPreset,
  { fast: string; base: string; easeOut: string; easeSpring: string }
> = {
  snappy: {
    fast: "100ms",
    base: "160ms",
    easeOut: "cubic-bezier(0.2, 0, 0, 1)",
    easeSpring: "cubic-bezier(0.34, 1.45, 0.64, 1)",
  },
  smooth: {
    fast: "160ms",
    base: "260ms",
    easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
    easeSpring: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  none: {
    fast: "0ms",
    base: "0ms",
    easeOut: "linear",
    easeSpring: "linear",
  },
};

const SHADOW_STYLES: Record<ShadowStyle, readonly [string, string, string]> = {
  none: ["none", "none", "none"],
  subtle: [
    "0 1px 2px color-mix(in oklab, var(--ec-ink) 8%, transparent)",
    "0 6px 20px -4px color-mix(in oklab, var(--ec-ink) 12%, transparent)",
    "0 18px 48px -12px color-mix(in oklab, var(--ec-ink) 18%, transparent)",
  ],
  elevated: [
    "0 2px 6px color-mix(in oklab, var(--ec-ink) 12%, transparent)",
    "0 10px 28px -6px color-mix(in oklab, var(--ec-ink) 18%, transparent)",
    "0 24px 60px -14px color-mix(in oklab, var(--ec-ink) 24%, transparent)",
  ],
  hard: ["2px 2px 0 var(--ec-ink)", "4px 4px 0 var(--ec-ink)", "6px 6px 0 var(--ec-ink)"],
};

/**
 * Pass 1 & 2: Choose white or dark ink on a filled surface (--ec-brand, --ec-accent).
 * If neither reaches minRatio (mid-tone trap, e.g. #F59E0B or #2EA8A8),
 * binary-search OKLCH lightness (preserving hue H, clamping chroma C inside sRGB)
 * in the closer direction until contrast >= minRatio.
 */
export function resolveFillAndFg(
  rawFill: Oklch,
  brandInk: Oklch,
  minRatio = 4.55,
): { fill: Oklch; fg: Oklch; repaired: boolean; ratio: number } {
  const darkCandidate =
    wcagContrast(oklchToSrgb(brandInk), oklchToSrgb(WHITE)) >= 12 ? brandInk : NEAR_BLACK;
  const fillRgb = oklchToSrgb(rawFill);
  const onWhite = wcagContrast(fillRgb, [1, 1, 1]);
  const onDark = wcagContrast(fillRgb, oklchToSrgb(darkCandidate));

  if (Math.max(onWhite, onDark) >= minRatio) {
    const useWhite = onWhite >= onDark;
    return {
      fill: rawFill,
      fg: useWhite ? WHITE : darkCandidate,
      repaired: false,
      ratio: Math.max(onWhite, onDark),
    };
  }

  const goDarker = rawFill.l < 0.64;
  let lo = goDarker ? 0.14 : rawFill.l;
  let hi = goDarker ? rawFill.l : 0.96;
  const targetFg = goDarker ? WHITE : darkCandidate;
  const targetFgRgb = oklchToSrgb(targetFg);

  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    const candidate = clampSrgbGamut({ l: mid, c: rawFill.c, h: rawFill.h });
    const ratio = wcagContrast(oklchToSrgb(candidate), targetFgRgb);
    if (goDarker) {
      if (ratio >= minRatio) lo = mid;
      else hi = mid;
    } else {
      if (ratio >= minRatio) hi = mid;
      else lo = mid;
    }
  }

  const repairedFill = clampSrgbGamut({ l: goDarker ? lo : hi, c: rawFill.c, h: rawFill.h });
  return {
    fill: repairedFill,
    fg: targetFg,
    repaired: true,
    ratio: wcagContrast(oklchToSrgb(repairedFill), targetFgRgb),
  };
}

/**
 * Text for a pinned fill, which is never moved: the derived partner while it keeps `minRatio` on every fill, else
 * white or dark ink, whichever reads better. On one colour, black or white always reaches 4.58:1.
 */
export function resolveFgOnPinnedFill(
  fills: readonly Oklch[],
  derived: Oklch,
  brandInk: Oklch,
  minRatio = 4.55,
): Oklch {
  const worst = (fg: Oklch) => Math.min(...fills.map((fill) => oklchContrast(fg, fill)));
  if (worst(derived) >= minRatio) return derived;
  const darkInk = oklchContrast(brandInk, WHITE) >= 12 ? brandInk : NEAR_BLACK;
  const preferred = worst(WHITE) >= worst(darkInk) ? WHITE : darkInk;
  if (worst(preferred) >= minRatio) return preferred;
  return worst(BLACK) > worst(preferred) ? BLACK : preferred;
}

/** A colour's alpha, 0 to 1: `#RRGGBBAA`, `#RGBA`, or a `/ a` or fourth comma value in a colour function. */
export function colorAlpha(input: string): number {
  const raw = input.trim();
  const hex = /^#([0-9a-f]{4}|[0-9a-f]{8})$/i.exec(raw)?.[1];
  if (hex) return Number.parseInt(hex.length === 4 ? hex[3]!.repeat(2) : hex.slice(6), 16) / 255;
  const body = /^[a-z]+\((.*)\)$/i.exec(raw)?.[1];
  if (!body) return 1;
  const alpha = body.includes("/") ? body.split("/")[1] : body.split(",").length === 4 ? body.split(",")[3] : undefined;
  if (alpha === undefined) return 1;
  const value = alpha.trim().endsWith("%") ? Number.parseFloat(alpha) / 100 : Number.parseFloat(alpha);
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
}

/** A colour laid over an opaque ground, as the browser composites it: in sRGB, by its alpha. */
export function overGround(input: string, ground: Oklch): Oklch {
  const color = clampSrgbGamut(parseColor(input));
  const alpha = colorAlpha(input);
  if (alpha >= 1) return color;
  const [r, g, b] = oklchToSrgb(color);
  const [gr, gg, gb] = oklchToSrgb(ground);
  return clampSrgbGamut(srgbToOklch([r * alpha + gr * (1 - alpha), g * alpha + gg * (1 - alpha), b * alpha + gb * (1 - alpha)]));
}

/**
 * Pass 3: Derive ground-legible text hue (--ec-brand-ink, --ec-accent-ink, or hardened --ec-ink)
 * on either a light ground (search L downward) or dark ground (search L upward).
 */
export function resolveInkOnGround(
  rawHue: Oklch,
  ground: Oklch,
  minRatio = 4.55,
  maxChroma = 0.18,
): { color: Oklch; repaired: boolean; ratio: number } {
  const groundRgb = oklchToSrgb(ground);
  const initialRatio = wcagContrast(oklchToSrgb(rawHue), groundRgb);
  if (initialRatio >= minRatio) {
    return { color: rawHue, repaired: false, ratio: initialRatio };
  }

  const isDarkGround = ground.l < 0.5;
  const targetChroma = Math.min(rawHue.c, maxChroma);

  if (!isDarkGround) {
    let lo = 0.12;
    let hi = Math.max(lo, rawHue.l);
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      const candidate = clampSrgbGamut({ l: mid, c: targetChroma, h: rawHue.h });
      if (wcagContrast(oklchToSrgb(candidate), groundRgb) >= minRatio) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    const color = clampSrgbGamut({ l: lo, c: targetChroma, h: rawHue.h });
    return { color, repaired: true, ratio: wcagContrast(oklchToSrgb(color), groundRgb) };
  }

  // Dark ground: lighten until >= minRatio
  let lo = Math.min(rawHue.l, 0.98);
  let hi = 0.98;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    const candidate = clampSrgbGamut({ l: mid, c: targetChroma, h: rawHue.h });
    if (wcagContrast(oklchToSrgb(candidate), groundRgb) >= minRatio) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  const color = clampSrgbGamut({ l: hi, c: targetChroma, h: rawHue.h });
  return { color, repaired: true, ratio: wcagContrast(oklchToSrgb(color), groundRgb) };
}

/**
 * Pass 4: Hover shift direction. Very dark fills (L <= 0.25) lighten on hover;
 * mid and light fills darken. Always emitted in oklab() to avoid Chrome's neutral-hue bug.
 */
export function hoverDelta(l: number): number {
  return l <= 0.25 ? 0.09 : -0.07;
}

/** The share of its own foreground a button lays over its fill for an inner chip: the price bubble, the counter. */
const CTA_TINT = 0.14;

/**
 * The CTA fill: the brand, moved away from its foreground until text keeps WCAG AA on that tinted chip too. A brand
 * that already has the room is returned as it is.
 */
export function resolveCtaFill(fill: Oklch, fg: Oklch, minRatio: number): { fill: Oklch; repaired: boolean } {
  const holds = (candidate: Oklch) => oklchContrast(fg, mixOklab(fg, candidate, CTA_TINT)) >= minRatio;
  if (holds(fill)) return { fill, repaired: false };
  const step = fg.l > fill.l ? -0.005 : 0.005;
  let candidate = fill;
  for (let l = fill.l + step; l >= 0 && l <= 1; l += step) {
    candidate = clampSrgbGamut({ ...fill, l });
    if (holds(candidate)) break;
  }
  return { fill: candidate, repaired: true };
}

export function hoverExpression(tokenName: "--ec-brand" | "--ec-accent" | "--ec-cta-bg", l: number): string {
  const delta = hoverDelta(l);
  const expr = delta > 0 ? `+ ${delta}` : `- ${Math.abs(delta)}`;
  return `oklab(from var(${tokenName}) calc(l ${expr}) a b)`;
}

/**
 * Pass 5: Dark peak band synthesis + safety.
 * Guarantees .ec-band-dark always renders as a deep contrast band (>= 7:1 ink).
 */
export function resolveDarkSurface(
  input: Oklch | undefined,
  brand: Oklch,
  isWireframe: boolean,
): Oklch {
  if (input && input.l <= 0.36) {
    return isWireframe ? { l: input.l, c: 0, h: 0 } : input;
  }
  const seed = input ?? brand;
  if (!input && brand.l <= 0.34) {
    return isWireframe ? { l: brand.l, c: 0, h: 0 } : brand;
  }
  return clampSrgbGamut({
    l: 0.2,
    c: isWireframe ? 0 : Math.min(seed.c * 0.45, 0.06),
    h: isWireframe ? 0 : seed.h,
  });
}

/**
 * Find the smallest integer percentage weight >= defaultPct such that
 * color-mix(in oklab, fg <pct>%, bg) reaches minRatio against all target grounds.
 */
function resolveMixPercentage(
  fg: Oklch,
  bg: Oklch,
  grounds: readonly Oklch[],
  minRatio: number,
  defaultPct: number,
): { pct: number; color: Oklch } {
  const check = (pct: number): Oklch | null => {
    const mixed = mixOklab(fg, bg, pct / 100);
    for (const g of grounds) {
      if (oklchContrast(mixed, g) < minRatio) return null;
    }
    return mixed;
  };

  const initial = check(defaultPct);
  if (initial) return { pct: defaultPct, color: initial };

  for (let pct = defaultPct + 1; pct <= 100; pct++) {
    const hit = check(pct);
    if (hit) return { pct, color: hit };
  }
  return { pct: 100, color: fg };
}

export interface ContrastCheck {
  fg: ColorTokenName | OptionalTokenName;
  bg: ColorTokenName | OptionalTokenName;
  ratio: number;
  minRatio: number;
  passed: boolean;
  /** Present when brand.json pinned a colour of this pair: the pair is reported as given, never repaired. */
  pinned?: true;
}

export interface CompiledBrandTheme {
  config: NormalizedBrandConfig;
  isDark: boolean;
  isWireframe: boolean;
  tokens: Record<CanonicalTokenName, string>;
  /** Optional tokens this brand sets, in registry order. Empty for a brand.json without the v2 inputs. */
  optionalTokens: Partial<Record<OptionalTokenName, string>>;
  resolvedOklch: Record<ColorTokenName, Oklch>;
  css: string;
  repairs: string[];
  contrastReport: {
    text: ContrastCheck[];
    ui: ContrastCheck[];
    allPassed: boolean;
  };
}

export function compileBrandTheme(
  inputConfig: BrandConfig,
  options?: { selector?: string },
): CompiledBrandTheme {
  const config = normalizeBrandConfig(inputConfig);
  const selector = options?.selector ?? ":root";
  const repairs: string[] = [];
  const roles = config.roles ?? {};
  const pinnedTokens = new Set<string>();
  const optional = new Map<OptionalTokenName, string>();
  const optionalChecks: ContrastCheck[] = [];

  const pin = (token: ColorTokenName, input: string): Oklch => {
    pinnedTokens.add(token);
    return clampSrgbGamut(parseColor(input));
  };
  const pinOptional = (token: OptionalTokenName, input: string): Oklch => {
    const color = clampSrgbGamut(parseColor(input));
    optional.set(token, formatOklchExact(color));
    return color;
  };
  /** A pinned colour keeps its full precision; a derived one is rounded as before. */
  const format = (token: ColorTokenName, color: Oklch): string =>
    pinnedTokens.has(token) ? formatOklchExact(color) : formatOklch(color);
  const checkOptional = (
    fg: ContrastCheck["fg"],
    bgName: ContrastCheck["bg"],
    fgColor: Oklch,
    bgColors: readonly Oklch[],
    minRatio = 4.5,
  ): void => {
    const ratio = Math.min(...bgColors.map((bgColor) => oklchContrast(fgColor, bgColor)));
    optionalChecks.push({ fg, bg: bgName, ratio, minRatio, passed: ratio >= minRatio, pinned: true });
  };

  // Parse raw color inputs into gamut-safe OKLCH
  const rawSurface = parseColor(config.colors.surface);
  const rawInk = parseColor(config.colors.ink);
  const rawBrand = parseColor(config.colors.brand);
  const rawAccent = parseColor(config.colors.accent);
  const rawDarkSurface = config.colors.darkSurface
    ? parseColor(config.colors.darkSurface)
    : undefined;

  const isDark = rawSurface.l < 0.5;
  const maxInputChroma = Math.max(
    rawSurface.c,
    rawInk.c,
    rawBrand.c,
    rawAccent.c,
    rawDarkSurface?.c ?? 0,
  );
  const isWireframe = maxInputChroma < 0.005;

  // Hardened primary ink (>= 7.0:1 on bg)
  const inkRes = resolveInkOnGround(rawInk, rawSurface, 7.0, isWireframe ? 0 : 0.08);
  const ink = isWireframe ? { l: inkRes.color.l, c: 0, h: 0 } : inkRes.color;
  if (inkRes.repaired) {
    repairs.push(`Hardened --ec-ink to ${inkRes.ratio.toFixed(2)}:1 on --ec-bg`);
  }

  // Resolve brand & accent fills + foreground partners (>= 4.55:1)
  const darkInkRef = isDark ? NEAR_BLACK : ink;
  // A pinned label on the brand fill keeps the fill as given: the pair is reported, never repaired.
  const brandFgPin = roles.brandFg !== undefined ? pin("brand-fg", roles.brandFg) : undefined;
  const brandFillRes = brandFgPin
    ? { fill: clampSrgbGamut(rawBrand), fg: brandFgPin, repaired: false, ratio: oklchContrast(brandFgPin, clampSrgbGamut(rawBrand)) }
    : resolveFillAndFg(rawBrand, darkInkRef, 4.55);
  const brand = isWireframe ? { l: brandFillRes.fill.l, c: 0, h: 0 } : brandFillRes.fill;
  const brandFg = brandFgPin ?? (isWireframe ? { l: brandFillRes.fg.l, c: 0, h: 0 } : brandFillRes.fg);
  if (brandFillRes.repaired) {
    repairs.push(
      `Adjusted --ec-brand lightness for ${brandFillRes.ratio.toFixed(2)}:1 with --ec-brand-fg`,
    );
  }

  // A pinned CTA colour is used as given: the fill is not moved, and its text is only chosen when not given.
  // A gradient fill is checked on every stop. The stop its text reads worst on stands for it: it is the solid
  // --ec-cta-bg and the colour in the contrast report, so a solid reader is never less legible than the gradient.
  // The gradient itself goes out as the optional --ec-cta-fill, which only backgrounds read.
  const ctaRole = roles.cta ?? {};
  const ctaRes =
    ctaRole.bg !== undefined || ctaRole.fg !== undefined
      ? { fill: brand, repaired: false }
      : resolveCtaFill(brand, brandFg, 4.55);
  const ctaGradient = typeof ctaRole.bg === "object" ? ctaRole.bg : undefined;
  const ctaStops =
    ctaGradient !== undefined
      ? ctaGradient.stops.map((stop) => clampSrgbGamut(parseColor(stop)))
      : [typeof ctaRole.bg === "string" ? pin("cta-bg", ctaRole.bg) : ctaRes.fill];
  if (ctaGradient !== undefined) pinnedTokens.add("cta-bg");
  const ctaFg =
    ctaRole.fg !== undefined
      ? pin("cta-fg", ctaRole.fg)
      : ctaRole.bg !== undefined
        ? resolveFgOnPinnedFill(ctaStops, brandFg, darkInkRef)
        : brandFg;
  const worstStop = (stops: readonly Oklch[]): Oklch =>
    stops.reduce((worst, stop) => (oklchContrast(ctaFg, stop) < oklchContrast(ctaFg, worst) ? stop : worst));
  const cta = worstStop(ctaStops);
  const ctaOwnFill = ctaRole.bg !== undefined || ctaRes.repaired;
  // A stop takes its given position, in percent; unset, the stops are evenly spaced.
  const gradientCss = (angle: number | undefined, stops: readonly string[], positions?: readonly number[]): string =>
    `linear-gradient(${angle ?? 90}deg, ${stops.map((stop, index) => (positions !== undefined ? `${stop} ${positions[index]}%` : stop)).join(", ")})`;
  const ctaHoverPin =
    typeof ctaRole.hover === "string" ? pin("cta-hover", ctaRole.hover) : undefined;
  const ctaHoverGradient = typeof ctaRole.hover === "object" ? ctaRole.hover : undefined;
  const ctaHoverStops =
    ctaHoverGradient !== undefined
      ? ctaHoverGradient.stops.map((stop) => clampSrgbGamut(parseColor(stop)))
      : ctaStops.map((stop) => shiftLightnessOklab(stop, hoverDelta(stop.l)));
  const ctaHoverSolid = ctaHoverPin ?? (ctaHoverGradient !== undefined ? worstStop(ctaHoverStops) : undefined);
  if (ctaHoverGradient !== undefined) pinnedTokens.add("cta-hover");
  const ctaHoverCss =
    ctaHoverSolid !== undefined
      ? formatOklchExact(ctaHoverSolid)
      : ctaOwnFill
        ? hoverExpression("--ec-cta-bg", cta.l)
        : "var(--ec-brand-hover)";
  const ctaBgCss = ctaOwnFill ? format("cta-bg", cta) : "var(--ec-brand)";
  const ctaFillCss =
    ctaGradient !== undefined ? gradientCss(ctaGradient.angle, ctaStops.map(formatOklchExact), ctaGradient.positions) : undefined;
  const ctaFillHoverCss =
    ctaHoverGradient !== undefined
      ? gradientCss(ctaHoverGradient.angle, ctaHoverStops.map(formatOklchExact), ctaHoverGradient.positions)
      : ctaGradient !== undefined && ctaHoverPin === undefined
        ? gradientCss(ctaGradient.angle, ctaHoverStops.map(formatOklch), ctaGradient.positions)
        : undefined;
  if (ctaRes.repaired) {
    repairs.push("Moved --ec-cta-bg off --ec-brand so text holds AA on a button's tinted price chip");
  }

  const accentFillRes = resolveFillAndFg(rawAccent, darkInkRef, 4.55);
  const accent = isWireframe ? { l: accentFillRes.fill.l, c: 0, h: 0 } : accentFillRes.fill;
  const derivedAccentFg = isWireframe ? { l: accentFillRes.fg.l, c: 0, h: 0 } : accentFillRes.fg;
  const accentFg = roles.accent?.fg !== undefined ? pin("accent-fg", roles.accent.fg) : derivedAccentFg;
  if (accentFillRes.repaired) {
    repairs.push(
      `Adjusted --ec-accent lightness for ${accentFillRes.ratio.toFixed(2)}:1 with --ec-accent-fg`,
    );
  }

  // Ground-legible brand-ink & accent-ink (>= 4.55:1 on bg)
  // Brand and accent text sit on the ground and on their own tint (info badges, tabs, highlights): both hold AA.
  const groundBg = isWireframe ? { l: rawSurface.l, c: 0, h: 0 } : rawSurface;
  const brandSubtlePct = isDark ? 15 : 9;
  const brandSubtleOklch = mixOklab(brand, groundBg, brandSubtlePct / 100);
  const accentSubtlePct = isDark ? 16 : 11;
  const accentSubtlePin = roles.accent?.subtle !== undefined ? pin("accent-subtle", roles.accent.subtle) : undefined;
  const accentSubtleOklch = accentSubtlePin ?? mixOklab(accent, groundBg, accentSubtlePct / 100);
  // Then on the alternate surface and a raised panel, where offer boxes and feeds write brand and accent text.
  const inkOnGroundAndTint = (hue: Oklch, tint: Oklch, panels: readonly Oklch[]) => {
    let res = resolveInkOnGround(hue, rawSurface, 4.55, isWireframe ? 0 : 0.18);
    for (const ground of [tint, ...panels]) {
      if (oklchContrast(res.color, ground) >= 4.55) continue;
      res = resolveInkOnGround(res.color, ground, 4.55, isWireframe ? 0 : 0.18);
    }
    const ratio = Math.min(...[rawSurface, tint, ...panels].map((ground) => oklchContrast(res.color, ground)));
    return { ...res, ratio };
  };

  // Surfaces
  const bg = isWireframe ? { l: rawSurface.l, c: 0, h: 0 } : rawSurface;
  const surfaceDelta = isDark ? 0.045 : -0.024;
  const surfaceMixPct = isDark ? 5 : 4;
  const surfaceCss = isDark
    ? `color-mix(in oklab, var(--ec-brand) ${surfaceMixPct}%, oklab(from var(--ec-bg) calc(l + 0.045) a b))`
    : `color-mix(in oklab, var(--ec-brand) ${surfaceMixPct}%, oklab(from var(--ec-bg) calc(l - 0.024) a b))`;
  const surfacePin = roles.surfaceAlt !== undefined ? pin("surface", roles.surfaceAlt) : undefined;
  const surfaceOklch = surfacePin ?? mixOklab(brand, shiftLightnessOklab(bg, surfaceDelta), surfaceMixPct / 100);

  // On a dark ground a raised panel stays visible: it steps up from 0.07 until it reaches 1.12:1 on the ground.
  let raisedDelta = 0.07;
  while (isDark && raisedDelta < 0.3 && oklchContrast(shiftLightnessOklab(bg, raisedDelta), bg) < 1.12) raisedDelta += 0.01;
  raisedDelta = Math.round(raisedDelta * 100) / 100;
  const surfaceRaisedCss = isDark
    ? `oklab(from var(--ec-bg) min(1, calc(l + ${raisedDelta})) a b)`
    : "oklab(from var(--ec-bg) min(1, calc(l + 0.02)) 0 0)";
  const surfaceRaisedOklch = isDark
    ? shiftLightnessOklab(bg, raisedDelta)
    : clampSrgbGamut({ l: Math.min(1, bg.l + 0.02), c: 0, h: 0 });

  const inkPanels = [surfaceOklch, surfaceRaisedOklch];
  const brandInkRes = inkOnGroundAndTint(brand, brandSubtleOklch, inkPanels);
  const brandInkPin = roles.brandInk !== undefined ? pin("brand-ink", roles.brandInk) : undefined;
  const brandInk = brandInkPin ?? (isWireframe ? { l: brandInkRes.color.l, c: 0, h: 0 } : brandInkRes.color);
  if (!brandInkPin && brandInkRes.repaired) {
    repairs.push(`Derived --ec-brand-ink (${brandInkRes.ratio.toFixed(2)}:1 on --ec-bg)`);
  }

  const accentInkRes = inkOnGroundAndTint(accent, accentSubtleOklch, inkPanels);
  const accentInkPin = roles.accent?.ink !== undefined ? pin("accent-ink", roles.accent.ink) : undefined;
  const accentInk = accentInkPin ?? (isWireframe ? { l: accentInkRes.color.l, c: 0, h: 0 } : accentInkRes.color);
  if (!accentInkPin && accentInkRes.repaired) {
    repairs.push(`Derived --ec-accent-ink (${accentInkRes.ratio.toFixed(2)}:1 on --ec-bg)`);
  }
  // A pinned brand or accent ink is used as given and reported on the panels it sits on too.
  if (brandInkPin) checkOptional("brand-ink", "surface", brandInkPin, [surfaceOklch]);
  if (accentInkPin) checkOptional("accent-ink", "surface", accentInkPin, [surfaceOklch]);

  // Dark peak band
  // A pinned dark band is used as given, with its pinned text, or the derived one while it holds AA there.
  const darkSurfaceRole = typeof roles.darkSurface === "string" ? { bg: roles.darkSurface } : roles.darkSurface;
  const darkSurface = darkSurfaceRole
    ? pin("dark-surface", darkSurfaceRole.bg)
    : resolveDarkSurface(rawDarkSurface, brand, isWireframe);
  const onDarkSeed: Oklch = isWireframe
    ? { l: 0.985, c: 0, h: 0 }
    : { l: 0.985, c: Math.min(darkSurface.c * 0.15, 0.006), h: darkSurface.h };
  const onDarkRes = resolveInkOnGround(onDarkSeed, darkSurface, 7.0, isWireframe ? 0 : 0.02);
  const onDark =
    darkSurfaceRole?.fg !== undefined
      ? pin("on-dark", darkSurfaceRole.fg)
      : darkSurfaceRole
        ? resolveFgOnPinnedFill([darkSurface], onDarkRes.color, NEAR_BLACK)
        : onDarkRes.color;
  const darkMutedOklch = mixOklab(onDark, darkSurface, 0.74);

  // Borders & muted inks (mathematically guaranteed WCAG compliance). A hairline stays visible on a near-black
  // ground: the ink share grows from 12% until the rule reaches 1.22:1 on the ground.
  const borderRes = resolveMixPercentage(ink, bg, [bg], 1.22, 12);
  const hairlinePin = roles.border?.hairline !== undefined ? pin("border", roles.border.hairline) : undefined;
  const borderOklch = hairlinePin ?? borderRes.color;
  const borderCss = hairlinePin ? formatOklchExact(hairlinePin) : `color-mix(in oklab, var(--ec-ink) ${borderRes.pct}%, var(--ec-bg))`;
  const borderStrongRes = resolveMixPercentage(ink, bg, [bg], 3.05, 44);
  const controlEdgePin = roles.border?.control !== undefined ? pin("border-strong", roles.border.control) : undefined;
  const borderStrongCss = `color-mix(in oklab, var(--ec-ink) ${borderStrongRes.pct}%, var(--ec-bg))`;

  const inkMutedRes = resolveMixPercentage(ink, bg, [bg, surfaceOklch], 4.55, 72);
  const inkMutedPin = roles.inkMuted !== undefined ? pin("ink-muted", roles.inkMuted) : undefined;
  const inkMuted = inkMutedPin ?? inkMutedRes.color;
  const inkMutedCss = inkMutedPin
    ? formatOklchExact(inkMutedPin)
    : `color-mix(in oklab, var(--ec-ink) ${inkMutedRes.pct}%, var(--ec-bg))`;
  // Subtle ink is still text (compare-at prices, captions): the quietest mix that keeps WCAG AA on the ground, the
  // alternate surface and a raised panel, and on a dark theme's dark panel too, where the page ink is the panel's.
  const subtleGrounds = isDark ? [bg, surfaceOklch, surfaceRaisedOklch, darkSurface] : [bg, surfaceOklch, surfaceRaisedOklch];
  const inkSubtleRes = resolveMixPercentage(ink, bg, subtleGrounds, 4.55, 56);
  // A pinned meta ink is used as given and reported on the ground and the alternate surface.
  const metaInkPin = roles.metaInk !== undefined ? pin("ink-subtle", roles.metaInk) : undefined;
  const inkSubtleCss = metaInkPin ? formatOklchExact(metaInkPin) : `color-mix(in oklab, var(--ec-ink) ${inkSubtleRes.pct}%, var(--ec-bg))`;
  const inkSubtleOklch = metaInkPin ?? inkSubtleRes.color;
  if (metaInkPin) {
    checkOptional("ink-subtle", "bg", metaInkPin, [bg]);
    checkOptional("ink-subtle", "surface", metaInkPin, [surfaceOklch]);
  }

  // Focus ring (>= 3.05:1 on bg)
  const ringSeed: Oklch = isWireframe
    ? { l: isDark ? 0.72 : 0.36, c: 0, h: 0 }
    : {
        l: isDark ? Math.max(0.68, Math.min(brand.l, 0.86)) : Math.max(0.42, Math.min(brand.l, 0.54)),
        c: Math.max(brand.c, 0.12),
        h: brand.h,
      };
  const ringRes = resolveInkOnGround(
    clampSrgbGamut(ringSeed),
    bg,
    3.05,
    isWireframe ? 0 : 0.22,
  );
  const ring = ringRes.color;

  // Hover + subtle fills
  const brandHoverCss = hoverExpression("--ec-brand", brand.l);
  const brandHoverOklch = shiftLightnessOklab(brand, hoverDelta(brand.l));
  const brandSubtleCss = `color-mix(in oklab, var(--ec-brand) ${brandSubtlePct}%, var(--ec-bg))`;

  const accentHoverPin = roles.accent?.hover !== undefined ? pin("accent-hover", roles.accent.hover) : undefined;
  const accentHoverCss = accentHoverPin ? formatOklchExact(accentHoverPin) : hoverExpression("--ec-accent", accent.l);
  const accentHoverOklch = accentHoverPin ?? shiftLightnessOklab(accent, hoverDelta(accent.l));
  const accentSubtleCss = accentSubtlePin
    ? formatOklchExact(accentSubtlePin)
    : `color-mix(in oklab, var(--ec-accent) ${accentSubtlePct}%, var(--ec-bg))`;

  // Selected border: use --ec-brand if >= 3.05:1 against bg, else --ec-brand-ink (>= 4.55:1)
  const selectedRole = roles.selected ?? {};
  const selectedRing =
    selectedRole.ring !== undefined ? pin("selected-border", selectedRole.ring) : undefined;
  const brandBorderPasses = oklchContrast(brand, bg) >= 3.05;
  const selectedBorderCss = selectedRing
    ? formatOklchExact(selectedRing)
    : brandBorderPasses
      ? "var(--ec-brand)"
      : "var(--ec-brand-ink)";
  const selectedBorderOklch = selectedRing ?? (brandBorderPasses ? brand : brandInk);
  if (!selectedRing && !brandBorderPasses) {
    repairs.push("Mapped --ec-selected-border to --ec-brand-ink for >= 3:1 UI contrast on --ec-bg");
  }
  // The chosen-card fill the kit selectors paint.
  const selectedFill = selectedRole.fill !== undefined ? pin("selected-bg", selectedRole.fill) : undefined;
  const selectedBgOklch = selectedFill ?? mixOklab(brand, bg, 0.025);
  if (selectedRole.fg !== undefined) {
    checkOptional("selected-fg", "selected-bg", pinOptional("selected-fg", selectedRole.fg), [selectedBgOklch]);
  } else if ([ink, inkMuted, inkSubtleOklch].some((text) => oklchContrast(text, selectedBgOklch) < 4.5)) {
    // The page inks do not all hold on the chosen fill: every text in a chosen card takes one that does.
    const selectedFg = resolveFgOnPinnedFill([selectedBgOklch], ink, darkInkRef);
    optional.set("selected-fg", formatOklch(selectedFg));
    checkOptional("selected-fg", "selected-bg", selectedFg, [selectedBgOklch]);
  }
  // A pinned ring painted as a fill (a chosen swatch, an accent badge, a step marker) takes its own text when the
  // brand label does not hold on it.
  if (selectedRing && oklchContrast(brandFg, selectedBorderOklch) < 4.5) {
    const ringFg = resolveFgOnPinnedFill([selectedBorderOklch], brandFg, darkInkRef);
    optional.set("selected-border-fg", formatOklch(ringFg));
    checkOptional("selected-border-fg", "selected-border", ringFg, [selectedBorderOklch]);
  }
  if (selectedRole.mark !== undefined) {
    checkOptional("selected-mark", "selected-bg", pinOptional("selected-mark", selectedRole.mark), [selectedBgOklch], 3.0);
  }
  if (selectedRole.shadow !== undefined) optional.set("selected-shadow", `var(--ec-shadow-${selectedRole.shadow})`);
  if (selectedRole.width !== undefined) optional.set("selected-width", `${selectedRole.width}px`);

  // Semantic conversion & commerce colors (light, dark, and pure-grayscale wireframe safe)
  let derivedSaleBg: Oklch;
  let savingsBgPct: number;
  let savingsSeed: Oklch;
  let savingsMaxChroma: number;
  let derivedUrgentBg: Oklch;
  let derivedUrgentFg: Oklch;
  let derivedPositiveBg: Oklch;
  let derivedPositiveFg: Oklch;
  let derivedStarFill: Oklch;

  if (isWireframe) {
    derivedSaleBg = { l: 0.32, c: 0, h: 0 };
    savingsBgPct = isDark ? 24 : 10;
    savingsSeed = { l: isDark ? 0.85 : 0.32, c: 0, h: 0 };
    savingsMaxChroma = 0;
    derivedUrgentBg = isDark ? { l: 0.24, c: 0, h: 0 } : { l: 0.94, c: 0, h: 0 };
    derivedUrgentFg = resolveInkOnGround({ l: isDark ? 0.86 : 0.34, c: 0, h: 0 }, derivedUrgentBg, 5.4, 0).color;
    derivedPositiveBg = isDark ? { l: 0.24, c: 0, h: 0 } : { l: 0.94, c: 0, h: 0 };
    derivedPositiveFg = resolveInkOnGround({ l: isDark ? 0.86 : 0.34, c: 0, h: 0 }, derivedPositiveBg, 5.6, 0).color;
    derivedStarFill = isDark ? { l: 0.82, c: 0, h: 0 } : { l: 0.38, c: 0, h: 0 };
  } else if (isDark) {
    derivedSaleBg = clampSrgbGamut({ l: 0.53, c: 0.205, h: 24 });
    savingsBgPct = 20;
    savingsSeed = clampSrgbGamut({ l: 0.82, c: 0.14, h: 24 });
    savingsMaxChroma = 0.16;
    derivedUrgentBg = clampSrgbGamut({ l: 0.23, c: 0.045, h: 65 });
    derivedUrgentFg = resolveInkOnGround(
      clampSrgbGamut({ l: 0.84, c: 0.135, h: 72 }),
      derivedUrgentBg,
      5.4,
      0.16,
    ).color;
    derivedPositiveBg = clampSrgbGamut({ l: 0.23, c: 0.04, h: 160 });
    derivedPositiveFg = resolveInkOnGround(
      clampSrgbGamut({ l: 0.82, c: 0.13, h: 160 }),
      derivedPositiveBg,
      5.6,
      0.15,
    ).color;
    derivedStarFill = clampSrgbGamut({ l: 0.82, c: 0.165, h: 80 });
  } else {
    derivedSaleBg = clampSrgbGamut({ l: 0.53, c: 0.205, h: 24 });
    savingsBgPct = 10;
    savingsSeed = clampSrgbGamut({ l: 0.48, c: 0.19, h: 24 });
    savingsMaxChroma = 0.2;
    derivedUrgentBg = clampSrgbGamut({ l: 0.972, c: 0.022, h: 72 });
    derivedUrgentFg = resolveInkOnGround(
      clampSrgbGamut({ l: 0.47, c: 0.155, h: 42 }),
      derivedUrgentBg,
      5.4,
      0.18,
    ).color;
    derivedPositiveBg = clampSrgbGamut({ l: 0.964, c: 0.022, h: 162 });
    derivedPositiveFg = resolveInkOnGround(
      clampSrgbGamut({ l: 0.45, c: 0.12, h: 160 }),
      derivedPositiveBg,
      5.6,
      0.15,
    ).color;
    derivedStarFill = clampSrgbGamut({ l: 0.79, c: 0.165, h: 80 });
  }

  // A pinned pair over a derived one. The fill is used as given; its text is the given one, or the derived one
  // while that keeps AA on the pinned fill. `{ fg }` alone pins the text over the derived fill.
  const pinPair = (
    input: ColorPair | undefined,
    bgToken: ColorTokenName,
    fgToken: ColorTokenName,
    derivedBg: Oklch,
    derivedFg: Oklch,
  ): { bg: Oklch; fg: Oklch } => {
    if (input === undefined) return { bg: derivedBg, fg: derivedFg };
    const given = typeof input === "string" ? { bg: input } : input;
    if (given.bg === undefined) return { bg: derivedBg, fg: pin(fgToken, given.fg) };
    const pinnedBg = pin(bgToken, given.bg);
    const fg =
      given.fg !== undefined ? pin(fgToken, given.fg) : resolveFgOnPinnedFill([pinnedBg], derivedFg, darkInkRef);
    return { bg: pinnedBg, fg };
  };

  const { bg: saleBg, fg: saleFg } = pinPair(roles.sale, "sale-bg", "sale-fg", derivedSaleBg, WHITE);
  const savingsBgCss = `color-mix(in oklab, var(--ec-sale-bg) ${savingsBgPct}%, var(--ec-bg))`;
  const derivedSavingsBg = mixOklab(saleBg, bg, savingsBgPct / 100);
  // The savings ink is also the kit's savings text on no fill (a plain gift tag, a saving beside a price), so the
  // derived one holds AA on the page grounds as well as on its own tint.
  const savingsOnTint = resolveInkOnGround(savingsSeed, derivedSavingsBg, 5.2, savingsMaxChroma).color;
  const savingsWorstGround = [bg, surfaceOklch].reduce((worst, ground) =>
    oklchContrast(savingsOnTint, ground) < oklchContrast(savingsOnTint, worst) ? ground : worst,
  );
  const { bg: savingsBgOklch, fg: savingsFg } = pinPair(
    roles.savings,
    "savings-bg",
    "savings-fg",
    derivedSavingsBg,
    resolveInkOnGround(savingsOnTint, savingsWorstGround, 4.55, savingsMaxChroma).color,
  );
  const { bg: urgentBg, fg: urgentFg } = pinPair(
    roles.urgent,
    "urgent-bg",
    "urgent-fg",
    derivedUrgentBg,
    derivedUrgentFg,
  );
  // Compare-at: the meta ink, or a pin reported on the ground, the surface and the urgent fill. Unpinned, it is solved
  // again on the urgent fill (an offer box) and, while chosen cards keep the page inks, on the chosen fill, when the
  // meta ink misses AA there; a theme where it holds keeps `var(--ec-ink-subtle)`.
  const compareAtPin = roles.compareAt !== undefined ? pin("compare-at", roles.compareAt) : undefined;
  const bandTintOklch = roles.bandTint !== undefined ? clampSrgbGamut(parseColor(roles.bandTint)) : undefined;
  let compareAtCss = "var(--ec-ink-subtle)";
  let compareAtOklch = inkSubtleOklch;
  if (compareAtPin) {
    compareAtCss = formatOklchExact(compareAtPin);
    compareAtOklch = compareAtPin;
    checkOptional("compare-at", "bg", compareAtPin, [bg]);
    checkOptional("compare-at", "surface", compareAtPin, [surfaceOklch]);
    checkOptional("compare-at", "urgent-bg", compareAtPin, [urgentBg]);
    if (bandTintOklch) checkOptional("compare-at", "band-tint", compareAtPin, [bandTintOklch]);
  } else if (!metaInkPin) {
    const compareGrounds = [
      ...subtleGrounds,
      urgentBg,
      ...(optional.has("selected-fg") ? [] : [selectedBgOklch]),
      ...(bandTintOklch ? [bandTintOklch] : []),
    ];
    if (compareGrounds.some((ground) => oklchContrast(inkSubtleOklch, ground) < 4.55)) {
      const compareRes = resolveMixPercentage(ink, bg, compareGrounds, 4.55, inkSubtleRes.pct);
      compareAtCss = `color-mix(in oklab, var(--ec-ink) ${compareRes.pct}%, var(--ec-bg))`;
      compareAtOklch = compareRes.color;
    }
  }
  const { bg: positiveBg, fg: positiveFg } = pinPair(
    roles.positive,
    "positive-bg",
    "positive-fg",
    derivedPositiveBg,
    derivedPositiveFg,
  );
  const { bg: popularBg, fg: popularFg } = pinPair(
    roles.popular,
    "badge-popular-bg",
    "badge-popular-fg",
    accent,
    accentFg,
  );
  const starFill = roles.star !== undefined ? pin("star-fill", roles.star) : derivedStarFill;
  // Pinned text the core pairs do not cover, each on every fill it sits on: the popular badge, sale-toned prices on
  // the page ground, and the buy label on its hover fill.
  if (roles.popular !== undefined) checkOptional("badge-popular-fg", "badge-popular-bg", popularFg, [popularBg]);
  // Savings text on no fill: the pair's text while it holds AA on the ground and the alternate surface. A pinned pair
  // whose text misses there (white on a solid fill) gets a savings ink solved from the pair's fill; a pinned one is
  // reported.
  const savingsGrounds = [bg, surfaceOklch];
  if (pinnedTokens.has("savings-fg")) {
    checkOptional("savings-fg", "bg", savingsFg, [bg]);
    checkOptional("savings-fg", "surface", savingsFg, [surfaceOklch]);
  }
  if (roles.savingsInk !== undefined) {
    const savingsInk = pinOptional("savings-ink", roles.savingsInk);
    checkOptional("savings-ink", "bg", savingsInk, [bg]);
    checkOptional("savings-ink", "surface", savingsInk, [surfaceOklch]);
  } else if (
    (pinnedTokens.has("savings-fg") || pinnedTokens.has("savings-bg")) &&
    savingsGrounds.some((ground) => oklchContrast(savingsFg, ground) < 4.55)
  ) {
    let savingsInk = pinnedTokens.has("savings-bg") ? savingsBgOklch : savingsSeed;
    for (const ground of savingsGrounds) {
      if (oklchContrast(savingsInk, ground) < 4.55) savingsInk = resolveInkOnGround(savingsInk, ground, 4.55, 0.2).color;
    }
    optional.set("savings-ink", formatOklch(savingsInk));
  }

  // Optional colour roles: declared only when set.
  if (roles.headingInk !== undefined) {
    // Headings are large text: 3:1.
    checkOptional("heading-ink", "bg", pinOptional("heading-ink", roles.headingInk), [bg], 3.0);
  }
  if (roles.highlight !== undefined) {
    checkOptional("highlight-ink", "bg", pinOptional("highlight-ink", roles.highlight), [bg]);
  }
  // Body copy sits on the ground and on alternate bands; eyebrows and attention text on the ground.
  if (roles.bodyInk !== undefined) {
    const bodyInk = pinOptional("body-ink", roles.bodyInk);
    checkOptional("body-ink", "bg", bodyInk, [bg]);
    checkOptional("body-ink", "surface", bodyInk, [surfaceOklch]);
  }
  if (roles.eyebrowInk !== undefined) {
    checkOptional("eyebrow-ink", "bg", pinOptional("eyebrow-ink", roles.eyebrowInk), [bg]);
  }
  if (roles.alertInk !== undefined) {
    const alertInk = pinOptional("alert-ink", roles.alertInk);
    checkOptional("alert-ink", "bg", alertInk, [bg]);
    checkOptional("alert-ink", "surface", alertInk, [surfaceOklch]);
  }
  if (roles.brandInkOnDark !== undefined) {
    checkOptional("brand-ink-on-dark", "dark-surface", pinOptional("brand-ink-on-dark", roles.brandInkOnDark), [darkSurface]);
  } else if (brandInkPin && oklchContrast(brandInkPin, darkSurface) >= 4.5) {
    // A pinned brand ink that holds AA on the dark band keeps its colour there instead of the band's ink.
    optional.set("brand-ink-on-dark", formatOklchExact(brandInkPin));
  }
  if (roles.rule !== undefined) pinOptional("rule", roles.rule);
  if (roles.mark !== undefined) {
    checkOptional("ink", "mark-bg", ink, [pinOptional("mark-bg", roles.mark)]);
  }
  if (roles.bandTint !== undefined) {
    const bandTint = pinOptional("band-tint", roles.bandTint);
    if (brandInkPin) checkOptional("brand-ink", "band-tint", brandInkPin, [bandTint]);
    checkOptional("ink", "band-tint", ink, [bandTint]);
    checkOptional("ink-muted", "band-tint", inkMuted, [bandTint]);
  }
  // `derived` is the fill the kit paints while the pair's own fill is unset: the text of `{ fg }` is checked on it.
  const pinOptionalPair = (
    input: ColorPair,
    bgToken: OptionalTokenName,
    fgToken: OptionalTokenName,
    derived: { name: ColorTokenName; fills: Oklch[]; fg?: Oklch },
  ): { bg?: Oklch; fg: Oklch } => {
    const given = typeof input === "string" ? { bg: input } : input;
    if (given.bg === undefined) {
      const fg = pinOptional(fgToken, given.fg);
      checkOptional(fgToken, derived.name, fg, derived.fills);
      return { fg };
    }
    const pairBg = pinOptional(bgToken, given.bg);
    const pairFg =
      given.fg !== undefined
        ? pinOptional(fgToken, given.fg)
        : resolveFgOnPinnedFill([pairBg], derived.fg ?? ink, darkInkRef);
    if (given.fg === undefined) optional.set(fgToken, formatOklch(pairFg));
    checkOptional(fgToken, bgToken, pairFg, [pairBg]);
    return { bg: pairBg, fg: pairFg };
  };
  if (roles.option !== undefined) {
    const optionBg = pinOptional("option-bg", roles.option);
    checkOptional("ink", "option-bg", ink, [optionBg]);
    checkOptional("ink-muted", "option-bg", inkMuted, [optionBg]);
  }
  // A banner's own fill is the ink (solid) or the chosen ring (accent); a tile's is ink at 7% over the ground.
  const bannerFills = [ink, selectedBorderOklch];
  const bannerBg = typeof roles.banner === "string" ? roles.banner : roles.banner?.bg;
  if (roles.banner !== undefined) pinOptionalPair(roles.banner, "banner-bg", "banner-fg", { name: "ink", fills: bannerFills });
  if (selectedRole.banner !== undefined) {
    const fills = bannerBg !== undefined ? [clampSrgbGamut(parseColor(bannerBg))] : bannerFills;
    pinOptionalPair(selectedRole.banner, "banner-selected-bg", "banner-selected-fg", { name: "ink", fills });
  }
  if (roles.chip !== undefined) pinOptionalPair(roles.chip, "chip-bg", "chip-fg", { name: "surface", fills: [surfaceOklch] });
  if (roles.countdown !== undefined) {
    pinOptionalPair(roles.countdown, "countdown-tile-bg", "countdown-tile-fg", { name: "bg", fills: [mixOklab(ink, bg, 0.07)] });
  }

  // Promo bar, every variant. Only its fill may be a gradient; text is checked on every stop, and without a pinned fill
  // on each variant's own fill.
  if (roles.promo !== undefined) {
    const promo = roles.promo;
    let promoFills: Oklch[] = [darkSurface];
    if (typeof promo.bg === "string") {
      promoFills = [pinOptional("promo-bg", promo.bg)];
    } else if (promo.bg !== undefined) {
      promoFills = promo.bg.stops.map((stop) => clampSrgbGamut(parseColor(stop)));
      optional.set("promo-bg", gradientCss(promo.bg.angle, promoFills.map(formatOklchExact), promo.bg.positions));
    }
    const promoGrounds: [ColorTokenName | OptionalTokenName, Oklch[]][] =
      promo.bg !== undefined
        ? [["promo-bg", promoFills]]
        : [["dark-surface", [darkSurface]], ["sale-bg", [saleBg]], ["savings-bg", [savingsBgOklch]]];
    if (promo.fg !== undefined || promo.bg !== undefined) {
      const promoFg =
        promo.fg !== undefined
          ? pinOptional("promo-fg", promo.fg)
          : resolveFgOnPinnedFill(promoFills, onDark, darkInkRef);
      if (promo.fg === undefined) optional.set("promo-fg", formatOklch(promoFg));
      for (const [name, fills] of promoGrounds) checkOptional("promo-fg", name, promoFg, fills);
    }
    if (promo.title !== undefined) {
      const promoTitle = pinOptional("promo-title", promo.title);
      for (const [name, fills] of promoGrounds) checkOptional("promo-title", name, promoTitle, fills);
    }
  }

  // Badge pairs with a default the kit paints from another role: accent follows the chosen ring, info the brand tint.
  if (roles.accentBadge !== undefined) {
    pinOptionalPair(roles.accentBadge, "badge-accent-bg", "badge-accent-fg", {
      name: "selected-border",
      fills: [selectedBorderOklch],
      fg: brandFg,
    });
  }
  if (roles.info !== undefined) {
    pinOptionalPair(roles.info, "info-bg", "info-fg", { name: "brand-subtle", fills: [brandSubtleOklch], fg: brandInk });
  }

  // Segmented groups and pill or chip tabs: one track, its resting labels, and the chosen thumb.
  if (roles.control !== undefined) {
    const control = roles.control;
    const track = control.track !== undefined ? pinOptional("control-track", control.track) : undefined;
    const trackName = track ? "control-track" : "surface";
    const trackFills = [track ?? surfaceOklch];
    if (control.fg !== undefined) {
      checkOptional("control-fg", trackName, pinOptional("control-fg", control.fg), trackFills);
    } else if (track) {
      checkOptional("ink-muted", "control-track", inkMuted, trackFills);
    }
    if (control.thumb !== undefined) {
      const pair = control.thumbFg !== undefined ? { bg: control.thumb, fg: control.thumbFg } : control.thumb;
      pinOptionalPair(pair, "control-thumb", "control-thumb-fg", { name: "selected-bg", fills: [selectedBgOklch] });
    }
    if (control.thumbShadow !== undefined) {
      optional.set("control-thumb-shadow", control.thumbShadow === "none" ? "none" : `var(--ec-shadow-${control.thumbShadow})`);
    }
    if (control.thumbBorder !== undefined) pinOptional("control-thumb-border", control.thumbBorder);
  }

  // Optional button roles. A shadow scoped to the primary button goes out under a name only that button reads.
  if (ctaFillCss !== undefined) optional.set("cta-fill", ctaFillCss);
  if (ctaFillHoverCss !== undefined) optional.set("cta-fill-hover", ctaFillHoverCss);
  if (ctaRole.fg !== undefined || ctaRole.hover !== undefined) {
    checkOptional("cta-fg", "cta-hover", ctaFg, ctaHoverPin !== undefined ? [ctaHoverPin] : ctaHoverStops);
  }
  // A disabled or inactive button painted flat; its text is checked on the fill, or on the derived 7% ink tint.
  if (ctaRole.disabled !== undefined) {
    pinOptionalPair(ctaRole.disabled, "cta-disabled-bg", "cta-disabled-fg", { name: "bg", fills: [mixOklab(ink, bg, 0.07)], fg: inkMuted });
  }
  if (ctaRole.border !== undefined) pinOptional("cta-border", ctaRole.border);
  // The price pill in a primary button: its fill, and the struck price on it. The label is checked on a pinned fill;
  // a compare colour on the kit's own pill (the label at 14% over the buy fill).
  if (ctaRole.chip !== undefined) {
    const chipBg = ctaRole.chip.bg !== undefined ? pinOptional("cta-chip-bg", ctaRole.chip.bg) : undefined;
    if (chipBg) checkOptional("cta-fg", "cta-chip-bg", ctaFg, [chipBg]);
    if (ctaRole.chip.compare !== undefined) {
      const compare = pinOptional("cta-chip-compare", ctaRole.chip.compare);
      checkOptional("cta-chip-compare", chipBg ? "cta-chip-bg" : "cta-bg", compare, chipBg ? [chipBg] : [mixOklab(ctaFg, cta, 0.14)]);
    }
  }
  // A step reads the page's shadow scale; an offset is a hard shadow of its own in the shadowHard colour, else the ink.
  if (ctaRole.shadow !== undefined) {
    const hardColor =
      roles.shadowHard === undefined
        ? "var(--ec-ink)"
        : (() => {
            const color = typeof roles.shadowHard === "string" ? roles.shadowHard : roles.shadowHard.color;
            return color !== undefined ? formatOklchExact(clampSrgbGamut(parseColor(color))) : "var(--ec-ink)";
          })();
    optional.set(
      ctaRole.scope === "primary" ? "cta-primary-shadow" : "cta-shadow",
      typeof ctaRole.shadow === "string" ? `var(--ec-shadow-${ctaRole.shadow})` : `${ctaRole.shadow.x}px ${ctaRole.shadow.y}px 0 ${hardColor}`,
    );
  }
  if (roles.ctaAlt !== undefined) {
    const { hover, ...pair } = typeof roles.ctaAlt === "string" ? { bg: roles.ctaAlt } : roles.ctaAlt;
    const alt = pinOptionalPair(pair, "cta-alt-bg", "cta-alt-fg", { name: "cta-bg", fills: [cta], fg: brandFg });
    if (hover !== undefined) checkOptional("cta-alt-fg", "cta-alt-hover", alt.fg, [pinOptional("cta-alt-hover", hover)]);
  }
  // The secondary button's own fill and its hover, given or each stop shifted as the buy hover is. A stop with alpha
  // is laid over the page ground; the ink is checked on every stop of both.
  if (roles.ctaSecondary !== undefined) {
    const over = (input: string) => overGround(input, bg);
    const layers = (input: ColorInput | GradientInput) =>
      typeof input === "string"
        ? { angle: undefined, stops: [over(input)], positions: undefined }
        : { angle: input.angle, stops: input.stops.map(over), positions: input.positions };
    const paint = ({ angle, stops, positions }: { angle: number | undefined; stops: Oklch[]; positions: readonly number[] | undefined }) =>
      stops.length === 1 ? formatOklchExact(stops[0]!) : gradientCss(angle, stops.map(formatOklchExact), positions);
    const fill = layers(roles.ctaSecondary.bg);
    const hover =
      roles.ctaSecondary.hover !== undefined
        ? layers(roles.ctaSecondary.hover)
        : { angle: fill.angle, stops: fill.stops.map((stop) => shiftLightnessOklab(stop, hoverDelta(stop.l))), positions: fill.positions };
    optional.set("cta-secondary-fill", paint(fill));
    optional.set("cta-secondary-fill-hover", paint(hover));
    checkOptional("ink", "cta-secondary-fill", ink, fill.stops);
    checkOptional("ink", "cta-secondary-fill-hover", ink, hover.stops);
  }
  if (roles.shadowHard !== undefined) {
    const shadow = typeof roles.shadowHard === "string" ? { color: roles.shadowHard } : roles.shadowHard;
    const color = shadow.color !== undefined ? formatOklchExact(clampSrgbGamut(parseColor(shadow.color))) : "var(--ec-ink)";
    optional.set("shadow-hard", `${shadow.x ?? 4}px ${shadow.y ?? 4}px 0 ${color}`);
  }
  if (roles.accent?.hover !== undefined) checkOptional("accent-fg", "accent-hover", accentFg, [accentHoverOklch]);
  if (config.typography.buttonWeight !== undefined) {
    optional.set("cta-weight", String(config.typography.buttonWeight));
  }
  if (config.typography.fontUi !== undefined) optional.set("font-ui", config.typography.fontUi);
  if (config.typography.optionCase !== undefined) optional.set("option-case", config.typography.optionCase);
  if (config.typography.labelCase !== undefined) optional.set("label-case", config.typography.labelCase);
  if (config.typography.uiWeight !== undefined) optional.set("weight-ui", String(config.typography.uiWeight));
  if (config.typography.fontControl !== undefined) optional.set("font-control", config.typography.fontControl);
  if (config.typography.fontAccent !== undefined) optional.set("font-accent", config.typography.fontAccent);
  if (config.typography.fontCta !== undefined) optional.set("font-cta", config.typography.fontCta);
  if (config.geometry.ctaHeight !== undefined) optional.set("cta-height", `${config.geometry.ctaHeight}px`);
  if (config.typography.sizes?.cta !== undefined) optional.set("text-cta", formatTypeStep(config.typography.sizes.cta));
  for (const [step, leading] of Object.entries(config.typography.leadings ?? {})) {
    if (leading !== undefined) optional.set(`leading-${step}` as OptionalTokenName, String(leading));
  }

  // Typography, geometry, density, motion
  const typeScale = TYPE_SCALES[config.typography.typeScale];
  const radius = config.geometry.radius;
  const buttonRadius = config.geometry.buttonRadius;
  const radiusButton =
    buttonRadius === "pill"
      ? "9999px"
      : buttonRadius !== undefined
        ? `${buttonRadius}px`
        : radius >= 20
          ? "9999px"
          : "var(--ec-radius)";
  const inkFrames = config.geometry.borderTone === "ink";
  const radiusScale = config.geometry.radiusScale ?? {};
  const scaledRadius = (factor: number | undefined, fallback: string): string =>
    factor === undefined ? fallback : `calc(var(--ec-radius) * ${factor})`;
  const radiusBadge =
    radiusScale.chip === "pill"
      ? "9999px"
      : scaledRadius(radiusScale.chip, radius >= 12 ? "9999px" : "calc(var(--ec-radius) * 0.5)");
  const sizes = config.typography.sizes ?? {};
  const typeStep = (key: keyof typeof sizes): string => {
    const step = sizes[key];
    return step === undefined ? (typeScale[`text-${key}`] as string) : formatTypeStep(step);
  };
  const [shadowSm, shadowMd, shadowLg] = SHADOW_STYLES[config.geometry.shadowStyle];
  const spaceUnit = DENSITY_UNITS[config.density];
  const motion = MOTION_PRESETS[config.motion];

  const tokens: Record<CanonicalTokenName, string> = {
    // 1. Surfaces & Borders (8)
    bg: formatOklch(bg),
    surface: surfacePin ? formatOklchExact(surfacePin) : surfaceCss,
    "surface-raised": surfaceRaisedCss,
    "dark-surface": format("dark-surface", darkSurface),
    "on-dark": format("on-dark", onDark),
    "dark-muted": "color-mix(in oklab, var(--ec-on-dark) 74%, var(--ec-dark-surface))",
    border: borderCss,
    "border-strong": controlEdgePin ? formatOklchExact(controlEdgePin) : inkFrames ? "var(--ec-ink)" : borderStrongCss,

    // 2. Ink & Focus (4)
    ink: formatOklch(ink),
    "ink-muted": inkMutedCss,
    "ink-subtle": inkSubtleCss,
    ring: formatOklch(ring),

    // 3. Brand & Accent (10)
    brand: formatOklch(brand),
    "brand-fg": format("brand-fg", brandFg),
    "brand-hover": brandHoverCss,
    "brand-ink": format("brand-ink", brandInk),
    "brand-subtle": brandSubtleCss,
    accent: formatOklch(accent),
    "accent-fg": format("accent-fg", accentFg),
    "accent-hover": accentHoverCss,
    "accent-ink": format("accent-ink", accentInk),
    "accent-subtle": accentSubtleCss,

    // 4. Semantic Conversion & Commerce (19)
    "cta-bg": ctaBgCss,
    "cta-fg": ctaFg === brandFg ? "var(--ec-brand-fg)" : format("cta-fg", ctaFg),
    "cta-hover": ctaHoverCss,
    "savings-bg": pinnedTokens.has("savings-bg") ? formatOklchExact(savingsBgOklch) : savingsBgCss,
    "savings-fg": format("savings-fg", savingsFg),
    "sale-bg": format("sale-bg", saleBg),
    "sale-fg": format("sale-fg", saleFg),
    "badge-popular-bg": pinnedTokens.has("badge-popular-bg") ? formatOklchExact(popularBg) : "var(--ec-accent)",
    "badge-popular-fg": popularFg === accentFg ? "var(--ec-accent-fg)" : format("badge-popular-fg", popularFg),
    "urgent-bg": format("urgent-bg", urgentBg),
    "urgent-fg": format("urgent-fg", urgentFg),
    "positive-bg": format("positive-bg", positiveBg),
    "positive-fg": format("positive-fg", positiveFg),
    "star-fill": format("star-fill", starFill),
    // Ink frames leave empty stars on the soft mix.
    "star-empty": inkFrames ? borderStrongCss : "var(--ec-border-strong)",
    "selected-bg": selectedFill
      ? formatOklchExact(selectedFill)
      : "color-mix(in oklab, var(--ec-brand) 2.5%, var(--ec-bg))",
    "selected-border": selectedBorderCss,
    price: "var(--ec-ink)",
    "compare-at": compareAtCss,

    // 5. Typography (17)
    "font-display": config.typography.fontDisplay,
    "font-body": config.typography.fontBody,
    "font-mono": config.typography.fontMono,
    "text-hero": typeStep("hero"),
    "text-h1": typeStep("h1"),
    "text-h2": typeStep("h2"),
    "text-h3": typeStep("h3"),
    "text-lead": typeStep("lead"),
    "text-body": typeStep("body"),
    "text-sm": "14px",
    "text-xs": "12px",
    "leading-display": formatNumber(config.typography.displayLeading) ?? typeScale["leading-display"],
    "leading-body": formatNumber(config.typography.bodyLeading) ?? typeScale["leading-body"],
    "tracking-display":
      config.typography.displayTracking !== undefined
        ? `${formatNumber(config.typography.displayTracking)}em`
        : typeScale["tracking-display"],
    "tracking-caps": "0.08em",
    "weight-display":
      config.typography.displayWeight !== undefined
        ? String(config.typography.displayWeight)
        : typeScale["weight-display"],
    "case-button": config.typography.buttonCase ?? typeScale["case-button"],

    // 6. Geometry, Depth & Layout (12)
    radius: `${radius}px`,
    "radius-sm": "calc(var(--ec-radius) * 0.5)",
    "radius-card": scaledRadius(radiusScale.card, "calc(var(--ec-radius) * 1.5)"),
    "radius-button": radiusButton,
    "radius-input": scaledRadius(radiusScale.field, "calc(var(--ec-radius) * 0.75)"),
    "radius-badge": radiusBadge,
    "border-width": `${config.geometry.borderWidth}px`,
    "shadow-sm": shadowSm,
    "shadow-md": shadowMd,
    "shadow-lg": shadowLg,
    "page-max": `${config.geometry.pageMax ?? 1140}px`,
    "pad-x": "clamp(16px, 4vw, 24px)",

    // 7. Spacing & Density (5)
    "space-unit": spaceUnit,
    "space-xs": "calc(var(--ec-space-unit) * 1)",
    "space-sm": "calc(var(--ec-space-unit) * 2)",
    "space-md": "calc(var(--ec-space-unit) * 4)",
    "space-lg": "calc(var(--ec-space-unit) * 7)",

    // 8. Motion (4)
    "duration-fast": motion.fast,
    "duration-base": motion.base,
    "ease-out": motion.easeOut,
    "ease-spring": motion.easeSpring,
  };

  const resolvedOklch: Record<ColorTokenName, Oklch> = {
    bg,
    surface: surfaceOklch,
    "surface-raised": surfaceRaisedOklch,
    "dark-surface": darkSurface,
    "on-dark": onDark,
    "dark-muted": darkMutedOklch,
    border: borderOklch,
    "border-strong": controlEdgePin ?? (inkFrames ? ink : borderStrongRes.color),
    ink,
    "ink-muted": inkMuted,
    "ink-subtle": inkSubtleOklch,
    ring,
    brand,
    "brand-fg": brandFg,
    "brand-hover": brandHoverOklch,
    "brand-ink": brandInk,
    "brand-subtle": brandSubtleOklch,
    accent,
    "accent-fg": accentFg,
    "accent-hover": accentHoverOklch,
    "accent-ink": accentInk,
    "accent-subtle": accentSubtleOklch,
    "cta-bg": cta,
    "cta-fg": ctaFg,
    "cta-hover": ctaHoverSolid ?? (ctaOwnFill ? shiftLightnessOklab(cta, hoverDelta(cta.l)) : brandHoverOklch),
    "savings-bg": savingsBgOklch,
    "savings-fg": savingsFg,
    "sale-bg": saleBg,
    "sale-fg": saleFg,
    "badge-popular-bg": popularBg,
    "badge-popular-fg": popularFg,
    "urgent-bg": urgentBg,
    "urgent-fg": urgentFg,
    "positive-bg": positiveBg,
    "positive-fg": positiveFg,
    "star-fill": starFill,
    "star-empty": inkFrames ? borderStrongRes.color : (controlEdgePin ?? borderStrongRes.color),
    "selected-bg": selectedBgOklch,
    "selected-border": selectedBorderOklch,
    price: ink,
    "compare-at": compareAtOklch,
  };

  const checkPairs = (
    pairs: ReadonlyArray<readonly [ColorTokenName, ColorTokenName]>,
    minRatio: number,
  ): ContrastCheck[] =>
    pairs.map(([fgName, bgName]) => {
      const ratio = oklchContrast(resolvedOklch[fgName], resolvedOklch[bgName]);
      const check: ContrastCheck = { fg: fgName, bg: bgName, ratio, minRatio, passed: ratio >= minRatio };
      if (pinnedTokens.has(fgName) || pinnedTokens.has(bgName)) check.pinned = true;
      return check;
    });

  const textChecks = [...checkPairs(MANDATORY_TEXT_PAIRS, 4.5), ...optionalChecks];
  const uiChecks = checkPairs(MANDATORY_UI_PAIRS, 3.0);
  // A pinned hairline is reported on the ground at the kit's own floor for a visible rule.
  if (hairlinePin) {
    const ratio = oklchContrast(hairlinePin, bg);
    uiChecks.push({ fg: "border", bg: "bg", ratio, minRatio: 1.22, passed: ratio >= 1.22, pinned: true });
  }

  const optionalTokens: Partial<Record<OptionalTokenName, string>> = {};
  for (const name of OPTIONAL_TOKEN_NAMES) {
    const value = optional.get(name);
    if (value !== undefined) optionalTokens[name] = value;
  }

  const css = formatThemeCss(tokens, optionalTokens, {
    selector,
    colorScheme: isDark ? "dark" : "light",
    brandName: config.meta.brandName,
  });

  return {
    config,
    isDark,
    isWireframe,
    tokens,
    optionalTokens,
    resolvedOklch,
    css,
    repairs,
    contrastReport: {
      text: textChecks,
      ui: uiChecks,
      allPassed: textChecks.every((c) => c.passed) && uiChecks.every((c) => c.passed),
    },
  };
}

function formatThemeCss(
  tokens: Record<CanonicalTokenName, string>,
  optionalTokens: Partial<Record<OptionalTokenName, string>>,
  meta: { selector: string; colorScheme: "light" | "dark"; brandName: string },
): string {
  const sections: ReadonlyArray<{ label: string; keys: readonly CanonicalTokenName[] }> = [
    {
      label: "1. Surfaces & Borders (8)",
      keys: [
        "bg",
        "surface",
        "surface-raised",
        "dark-surface",
        "on-dark",
        "dark-muted",
        "border",
        "border-strong",
      ],
    },
    {
      label: "2. Ink & Focus (4)",
      keys: ["ink", "ink-muted", "ink-subtle", "ring"],
    },
    {
      label: "3. Brand & Accent (10)",
      keys: [
        "brand",
        "brand-fg",
        "brand-hover",
        "brand-ink",
        "brand-subtle",
        "accent",
        "accent-fg",
        "accent-hover",
        "accent-ink",
        "accent-subtle",
      ],
    },
    {
      label: "4. Semantic Conversion & Commerce (19)",
      keys: [
        "cta-bg",
        "cta-fg",
        "cta-hover",
        "savings-bg",
        "savings-fg",
        "sale-bg",
        "sale-fg",
        "badge-popular-bg",
        "badge-popular-fg",
        "urgent-bg",
        "urgent-fg",
        "positive-bg",
        "positive-fg",
        "star-fill",
        "star-empty",
        "selected-bg",
        "selected-border",
        "price",
        "compare-at",
      ],
    },
    {
      label: "5. Typography (17)",
      keys: [
        "font-display",
        "font-body",
        "font-mono",
        "text-hero",
        "text-h1",
        "text-h2",
        "text-h3",
        "text-lead",
        "text-body",
        "text-sm",
        "text-xs",
        "leading-display",
        "leading-body",
        "tracking-display",
        "tracking-caps",
        "weight-display",
        "case-button",
      ],
    },
    {
      label: "6. Geometry, Depth & Layout (12)",
      keys: [
        "radius",
        "radius-sm",
        "radius-card",
        "radius-button",
        "radius-input",
        "radius-badge",
        "border-width",
        "shadow-sm",
        "shadow-md",
        "shadow-lg",
        "page-max",
        "pad-x",
      ],
    },
    {
      label: "7. Spacing & Density (5)",
      keys: ["space-unit", "space-xs", "space-sm", "space-md", "space-lg"],
    },
    {
      label: "8. Motion (4)",
      keys: ["duration-fast", "duration-base", "ease-out", "ease-spring"],
    },
  ];

  const optionalEntries = Object.entries(optionalTokens);
  const count =
    optionalEntries.length > 0
      ? `${CANONICAL_TOKEN_NAMES.length} flat --ec-* tokens + ${optionalEntries.length} optional`
      : `${CANONICAL_TOKEN_NAMES.length} flat --ec-* tokens`;

  const lines: string[] = [
    `/* Generated by @ecommerceui/tokens (${meta.brandName}). ${count}. Do not hand-edit. */`,
    `${meta.selector} {`,
    `  color-scheme: ${meta.colorScheme};`,
  ];

  for (const section of sections) {
    lines.push("", `  /* ${section.label} */`);
    for (const key of section.keys) {
      lines.push(`  --ec-${key}: ${tokens[key]};`);
    }
  }

  if (optionalEntries.length > 0) {
    lines.push("", `  /* 9. Optional roles (${optionalEntries.length}) */`);
    for (const [key, value] of optionalEntries) {
      lines.push(`  --ec-${key}: ${value};`);
    }
  }

  lines.push(
    "}",
    "",
    "@media (prefers-reduced-motion: reduce) {",
    `  ${meta.selector} {`,
    "    --ec-duration-fast: 0ms;",
    "    --ec-duration-base: 0ms;",
    "  }",
    "}",
    "",
  );

  return lines.join("\n");
}

/**
 * Generates the Tailwind v4 `@theme inline` bridge CSS mapping semantic utilities
 * and Shadcn/ui drop-in aliases straight to `var(--ec-*)`.
 */
export function generateTailwindThemeCss(): string {
  return `/* Generated by @ecommerceui/tokens. Tailwind v4 @theme inline bridge. */
@theme inline {
  /* Surfaces & Ink */
  --color-bg: var(--ec-bg);
  --color-surface: var(--ec-surface);
  --color-surface-alt: var(--ec-surface);
  --color-surface-raised: var(--ec-surface-raised);
  --color-dark: var(--ec-dark-surface);
  --color-dark-surface: var(--ec-dark-surface);
  --color-on-dark: var(--ec-on-dark);
  --color-dark-muted: var(--ec-dark-muted);
  --color-ink: var(--ec-ink);
  --color-ink-muted: var(--ec-ink-muted);
  --color-ink-subtle: var(--ec-ink-subtle);
  --color-line: var(--ec-border);
  --color-border: var(--ec-border);
  --color-border-strong: var(--ec-border-strong);
  --color-ring: var(--ec-ring);

  /* Brand & Accent */
  --color-brand: var(--ec-brand);
  --color-brand-fg: var(--ec-brand-fg);
  --color-brand-hover: var(--ec-brand-hover);
  --color-brand-ink: var(--ec-brand-ink);
  --color-brand-subtle: var(--ec-brand-subtle);
  --color-accent: var(--ec-accent);
  --color-accent-fg: var(--ec-accent-fg);
  --color-accent-hover: var(--ec-accent-hover);
  --color-accent-ink: var(--ec-accent-ink);
  --color-accent-subtle: var(--ec-accent-subtle);

  /* Conversion & Commerce */
  --color-cta: var(--ec-cta-bg);
  --color-cta-fg: var(--ec-cta-fg);
  --color-cta-hover: var(--ec-cta-hover);
  --color-savings: var(--ec-savings-bg);
  --color-savings-fg: var(--ec-savings-fg);
  --color-sale: var(--ec-sale-bg);
  --color-sale-fg: var(--ec-sale-fg);
  --color-popular: var(--ec-badge-popular-bg);
  --color-popular-fg: var(--ec-badge-popular-fg);
  --color-urgent: var(--ec-urgent-bg);
  --color-urgent-fg: var(--ec-urgent-fg);
  --color-positive: var(--ec-positive-bg);
  --color-positive-fg: var(--ec-positive-fg);
  --color-star: var(--ec-star-fill);
  --color-star-empty: var(--ec-star-empty);
  --color-selected: var(--ec-selected-bg);
  --color-selected-border: var(--ec-selected-border);
  --color-price: var(--ec-price);
  --color-compare-at: var(--ec-compare-at);

  /* Typography */
  --font-display: var(--ec-font-display);
  --font-body: var(--ec-font-body);
  --font-mono: var(--ec-font-mono);

  /* Radii & Shadows */
  --radius-sm: var(--ec-radius-sm);
  --radius-card: var(--ec-radius-card);
  --radius-btn: var(--ec-radius-button);
  --radius-button: var(--ec-radius-button);
  --radius-input: var(--ec-radius-input);
  --radius-pill: var(--ec-radius-badge);
  --radius-badge: var(--ec-radius-badge);
  --shadow-ec-sm: var(--ec-shadow-sm);
  --shadow-ec-md: var(--ec-shadow-md);
  --shadow-ec-lg: var(--ec-shadow-lg);

  /* Spacing & Layout */
  --spacing-ec-xs: var(--ec-space-xs);
  --spacing-ec-sm: var(--ec-space-sm);
  --spacing-ec-md: var(--ec-space-md);
  --spacing-ec-lg: var(--ec-space-lg);

  /* Motion */
  --transition-duration-fast: var(--ec-duration-fast);
  --transition-duration-base: var(--ec-duration-base);
  --ease-ec-out: var(--ec-ease-out);
  --ease-ec-spring: var(--ec-ease-spring);

  /* Shadcn/ui drop-in semantic aliases */
  --color-background: var(--ec-bg);
  --color-foreground: var(--ec-ink);
  --color-card: var(--ec-surface-raised);
  --color-card-foreground: var(--ec-ink);
  --color-muted: var(--ec-surface);
  --color-muted-foreground: var(--ec-ink-muted);
  --color-primary: var(--ec-cta-bg);
  --color-primary-foreground: var(--ec-cta-fg);
  --color-secondary: var(--ec-surface);
  --color-secondary-foreground: var(--ec-ink);
}
`;
}

function withNativeStateSelectors(css: string): string {
  return css
    .replace(/(?<!:where\([^)]*)\[data-checked\]/g, ":where([data-checked], :checked, :has(> input:checked))")
    .replace(/(?<!:where\([^)]*)\[data-disabled\]/g, ":where([data-disabled], :disabled)");
}

/**
 * Compiles roles/component CSS into zero-declaration Shadow DOM `:host` CSS.
 *
 * 1. Rewrites `.ec-root` -> `:host` and `.ec-root[attr]` -> `:host([attr])`.
 * 2. Recursively expands every `var(--ec-x)` into `var(--ec-x, <resolved-fallback>)`
 *    so widgets render safely without a host theme while ANY `:root` `--ec-*` variable
 *    pierces straight into the Shadow DOM.
 * 3. Adds native HTML state selectors inside `:where()` so SSR paints identically pre-hydration.
 * 4. Hard-asserts ZERO `--ec-*` declarations exist inside shadow CSS.
 */
export function compileShadowCss(
  sourceCss: string,
  fallbackTokens: Record<string, string> | Map<string, string>,
): string {
  const defaults =
    fallbackTokens instanceof Map
      ? fallbackTokens
      : new Map<string, string>(
          Object.entries(fallbackTokens).map(([k, v]) => [k.replace(/^--ec-/, ""), v]),
        );

  const expanded = new Map<string, string>();
  const visiting = new Set<string>();

  const expandFallbacks = (css: string, from: string): string =>
    css.replace(/var\(\s*--ec-([a-z0-9-]+)\s*\)/g, (_match, name: string) => {
      if (!defaults.has(name)) {
        throw new Error(`${from} reads unknown token --ec-${name}`);
      }
      if (!expanded.has(name)) {
        if (visiting.has(name)) {
          throw new Error(`Circular token reference detected at --ec-${name}`);
        }
        visiting.add(name);
        expanded.set(name, expandFallbacks(defaults.get(name)!, `--ec-${name}`));
        visiting.delete(name);
      }
      return `var(--ec-${name}, ${expanded.get(name)!})`;
    });

  const hostRewritten = sourceCss
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\.ec-root((?:\[[^\]]+\])+)/g, ":host($1)")
    .replaceAll(".ec-root", ":host");

  const shadowCss = expandFallbacks(withNativeStateSelectors(hostRewritten), "shadow.css");

  if (/[{;\s]--ec-[a-z0-9-]+\s*:/.test(shadowCss)) {
    throw new Error("INVARIANT VIOLATION: shadow.css must never declare --ec-* tokens.");
  }

  return `/* Generated by @ecommerceui/tokens compileShadowCss(). Zero --ec-* declarations. */\n${shadowCss.trim()}\n`;
}

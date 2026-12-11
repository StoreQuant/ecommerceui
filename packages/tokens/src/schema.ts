/**
 * EcommerceUI Brand Config (`brand.json`) schema types, JSON Schema definition,
 * and zero-dependency runtime validator.
 *
 * Core visual inputs: 5 colors + 4 typography + 3 geometry + 1 density + 1 motion = 14 (8 required).
 * Brand system v2 adds optional inputs on top (button, type and frame knobs plus a `roles` block of pinned colours).
 * Every v2 input is optional: a file without them compiles exactly as before.
 */

export type ColorInput = string; // "#RRGGBB" | "#RGB" | "oklch(L C H)" | "oklab(L a b)" | "rgb(...)" | "hsl(...)"

export type TypeScale = "compact" | "default" | "editorial" | "display";
export type BorderWidth = 1 | 2;
export type ShadowStyle = "none" | "subtle" | "elevated" | "hard";
export type BorderTone = "soft" | "ink";
export type ButtonCase = "none" | "uppercase";
export type ShadowStep = "sm" | "md" | "lg";
export type CtaScope = "primary" | "all";
export type Density = "compact" | "default" | "spacious";
export type MotionPreset = "snappy" | "smooth" | "none";

export interface BrandColors {
  /** 1. Primary brand & buy CTA color (required). */
  brand: ColorInput;
  /** 2. Secondary highlight for badges, kickers, and heading <em> emphasis (required). */
  accent: ColorInput;
  /** 3. Page ground background (required; e.g. "#FFFFFF" or "#0B0D12"). */
  surface: ColorInput;
  /** 4. Primary body copy ink (required; hardened to >= 7:1 on surface). */
  ink: ColorInput;
  /** 5. Dark peak band & inverse surface (optional; auto-derived from brand/ink if omitted). */
  darkSurface?: ColorInput;
}

export interface BrandTypography {
  /** 6. Headings, prices, and primary CTA font stack (required). */
  fontDisplay: string;
  /** 7. Body copy and form controls font stack (required). */
  fontBody: string;
  /** 8. Monospace stack for countdown timers, SKUs, dosing tables, coupon codes (optional). */
  fontMono?: string;
  /** 9. Display scale, tracking, and button casing preset (optional; default: "default"). */
  typeScale?: TypeScale;
  /** Font stack for kit UI text: buttons, prices, tabs, accordions (optional; default: fontDisplay). */
  fontUi?: string;
  /** Heading weight, 100 to 900 (optional; default: from typeScale). */
  displayWeight?: number;
  /** Button label weight, 100 to 900 (optional; default: 600). */
  buttonWeight?: number;
  /** Button label casing (optional; default: from typeScale). */
  buttonCase?: ButtonCase;
  /** Selector option title casing (optional; default: as written). */
  optionCase?: ButtonCase;
  /** Badge and field-label casing (optional; default: uppercase). */
  labelCase?: ButtonCase;
  /** Weight of price amounts and option titles, 100 to 900 (optional; default: 600). */
  uiWeight?: number;
  /** Font stack for small controls: buttons, swatch labels and badges (optional; default: fontUi, then fontBody). */
  fontControl?: string;
  /** Font stack for an emphasised word in a heading, `.ec-font-accent` (optional; default: fontDisplay). */
  fontAccent?: string;
  /** Font stack for the largest button's label, `Button size="xl"` (optional; default: fontControl, then fontUi). */
  fontCta?: string;
  /**
   * One type step at a time, over `typeScale`: px, or `{ min, max }` px that grows from a 390px to a 1440px screen.
   * `cta` is the label of the largest button (`Button size="xl"`, `--ec-text-cta`); it has no step in `typeScale`.
   */
  sizes?: BrandTypeSizes;
  /** Line height per heading step, 0.8 to 1.6 (`--ec-leading-hero` … `--ec-leading-h3`; unset, `displayLeading`). */
  leadings?: BrandHeadingLeadings;
  /** Heading letter spacing in em, -0.1 to 0.2 (optional; default: from typeScale). */
  displayTracking?: number;
  /** Heading line height, 0.8 to 1.6 (optional; default: from typeScale). */
  displayLeading?: number;
  /** Body line height, 1 to 2 (optional; default: from typeScale). */
  bodyLeading?: number;
}

/** A type size in px, or one that grows from `min` at a 390px screen to `max` at 1440px. */
export type TypeStep = number | { min: number; max: number };

export const TYPE_STEP_KEYS = ["hero", "h1", "h2", "h3", "lead", "body"] as const;
/** `typography.sizes` keys: the core type steps, and `cta`, the largest button's label (an optional token). */
export const TYPE_SIZE_KEYS = [...TYPE_STEP_KEYS, "cta"] as const;
export type BrandTypeSizes = Partial<Record<(typeof TYPE_SIZE_KEYS)[number], TypeStep>>;
/** Heading steps that may take their own line height (`typography.leadings`). */
export const HEADING_LEADING_KEYS = ["hero", "h1", "h2", "h3"] as const;
export type BrandHeadingLeadings = Partial<Record<(typeof HEADING_LEADING_KEYS)[number], number>>;

/** Card, field and chip corners as multiples of `geometry.radius`. `chip` may be "pill". */
export interface BrandRadiusScale {
  card?: number;
  field?: number;
  chip?: number | "pill";
}

export interface BrandGeometry {
  /** 10. Base corner radius in px, 0 to 24 (required). Drives entire radius scale. */
  radius: number;
  /** 11. Card and control border thickness in px (optional; default: 1). */
  borderWidth?: BorderWidth;
  /** 12. Elevation shadow profile (optional; default: "subtle"). "hard" is a solid offset shadow in the ink colour. */
  shadowStyle?: ShadowStyle;
  /** Button corner radius in px (0 to 24) or "pill", independent of `radius` (optional; default: from radius). */
  buttonRadius?: number | "pill";
  /** "ink" draws strong borders in the ink colour (optional; default: "soft"). */
  borderTone?: BorderTone;
  /** Page container max width in px, 960 to 1440 (optional; default: 1140). */
  pageMax?: number;
  /** Card, field and chip corners as multiples of `radius`, 0 to 3 (optional; default: 1.5, 0.75 and 0.5 or a pill). */
  radiusScale?: BrandRadiusScale;
  /** Height in px of the largest button, `Button size="xl"`, 40 to 96 (optional; default: 1.5 times the button height). */
  ctaHeight?: number;
}

/**
 * A fill with its text. A bare colour is the fill; a given `fg` is pinned (reported, never repaired). `{ fg }` alone
 * pins only the text, over the derived fill.
 */
export type ColorPair = ColorInput | { bg: ColorInput; fg?: ColorInput } | { bg?: undefined; fg: ColorInput };

/**
 * A linear gradient: 2 to 4 colour stops at `angle` degrees (default 90). `positions` places each stop, in percent
 * from 0 to 100, one per stop and never going back; unset, the stops are evenly spaced.
 */
export interface GradientInput {
  angle?: number;
  stops: ColorInput[];
  positions?: number[];
}

/** A hard offset shadow for the buy button alone: `x` and `y` in px (-16 to 16), in the `shadowHard` colour. */
export interface HardShadowOffset {
  x: number;
  y: number;
}

/**
 * Pinned brand colours. A pinned value is used as given: the compiler does not repair it, and the contrast
 * report marks every pair that involves one with `pinned: true`.
 */
export interface BrandRoles {
  /**
   * Buy button: fill, text, hover fill, edge colour and shadow step. `bg` and `hover` may be a gradient: it goes
   * out as `--ec-cta-fill` / `--ec-cta-fill-hover`, which only backgrounds read, and `--ec-cta-bg` / `--ec-cta-hover`
   * stay solid, the stop the text reads worst on. `scope` says which buttons take the shadow: `all` (default) is
   * primary, secondary and outline; `primary` is the buy button alone. `disabled` paints a disabled or inactive
   * primary or secondary button flat: its fill and text (`--ec-cta-disabled-bg`, `--ec-cta-disabled-fg`). `chip` is
   * the price pill inside a primary button (`ButtonPrice`): its fill and the struck compare price on it
   * (`--ec-cta-chip-bg`, `--ec-cta-chip-compare`); the amount stays the button's label colour, checked on the fill.
   */
  cta?: {
    bg?: ColorInput | GradientInput;
    fg?: ColorInput;
    hover?: ColorInput | GradientInput;
    border?: ColorInput;
    shadow?: ShadowStep | HardShadowOffset;
    scope?: CtaScope;
    disabled?: ColorPair;
    chip?: { bg?: ColorInput; compare?: ColorInput };
  };
  /**
   * A second buy button pair: `Button tone="alt"`, and `tone="inverse"` on a dark or brand band. `hover` is its own
   * hover fill (`--ec-cta-alt-hover`); unset, hover lays 12% of the label colour over the fill.
   */
  ctaAlt?: ColorInput | { bg: ColorInput; fg?: ColorInput; hover?: ColorInput };
  /**
   * The secondary button's fill (`Button variant="secondary"`), a colour or a gradient, apart from the surface it
   * takes by default (`--ec-cta-secondary-fill`, read by backgrounds only). A stop with alpha is laid over the page
   * ground. `hover` is its hover fill (`--ec-cta-secondary-fill-hover`); unset, each stop shifts as the buy hover
   * does. The label stays `--ec-ink` and is checked on every stop of both.
   */
  ctaSecondary?: { bg: ColorInput | GradientInput; hover?: ColorInput | GradientInput };
  /**
   * A hard offset shadow apart from `geometry.shadowStyle` (`--ec-shadow-hard`), for the elements that ask for it:
   * `Button shadow="hard"` and `.ec-shadow-hard`. A colour alone is a 4px offset; `x` and `y` in px (-16 to 16).
   */
  shadowHard?: ColorInput | { color?: ColorInput; x?: number; y?: number };
  /**
   * Edges: `hairline` is every rule and card edge (`--ec-border`), `control` the resting edge of a control, a
   * checkbox, a radio, a swatch or an outline button on a dark ground (`--ec-border-strong`). Each is checked on the
   * page ground and reported (hairline 1.22:1, control 3:1), never repaired.
   */
  border?: { hairline?: ColorInput; control?: ColorInput };
  /**
   * The dark band as given (`--ec-dark-surface`) with its text (`--ec-on-dark`), where `colors.darkSurface` is
   * darkened until its derived ink reaches 7:1. A bare colour is the fill, with the derived text when that holds AA.
   */
  darkSurface?: ColorInput | { bg: ColorInput; fg?: ColorInput };
  /** Brand-coloured text on the page ground (`--ec-brand-ink`). */
  brandInk?: ColorInput;
  /**
   * Brand-coloured text on a dark band (`--ec-brand-ink-on-dark`). Unset, a dark band keeps a pinned `brandInk` that
   * holds AA on the dark surface, and otherwise writes the band's own ink.
   */
  brandInkOnDark?: ColorInput;
  /** Text on the brand fill (`--ec-brand-fg`); the fill is then used as given. */
  brandFg?: ColorInput;
  /**
   * Text on the accent fill, the accent tint and the accent hover fill (`--ec-accent-fg`, `--ec-accent-subtle`,
   * `--ec-accent-hover`). The accent pair is also the third button tone, `Button tone="accent"`. `ink` is accent text
   * on the ground and the accent tint (`--ec-accent-ink`), for a light accent the compiler would darken.
   */
  accent?: { fg?: ColorInput; subtle?: ColorInput; hover?: ColorInput; ink?: ColorInput };
  /** Secondary body copy (`--ec-ink-muted`). */
  inkMuted?: ColorInput;
  /** Meta text: captions, bylines, dates, counts (`--ec-ink-subtle`); compare-at prices follow it unless `compareAt` is set. */
  metaInk?: ColorInput;
  /**
   * The struck compare-at price (`--ec-compare-at`, `CompareAtText`), apart from the meta ink. A gift row's struck
   * value keeps the meta ink. Unset, the compare-at price is the meta ink, solved again on the urgent fill and the
   * chosen card fill when the meta ink does not hold there.
   */
  compareAt?: ColorInput;
  /** Alternate band and card tint (`--ec-surface`). */
  surfaceAlt?: ColorInput;
  /** A second band tint (`--ec-band-tint`, `.ec-band-tint`). */
  bandTint?: ColorInput;
  /** Resting option card fill (`--ec-option-bg`). */
  option?: ColorInput;
  /** Banner across an option card's edge (`SelectorCardHeader variant="solid" | "accent"`). */
  banner?: ColorPair;
  /**
   * Chosen option: ring, its width in px (0 to 4), card fill, text on that fill, the radio or check (`mark`), a
   * shadow step, and the banner on the chosen card.
   */
  selected?: {
    ring?: ColorInput;
    width?: number;
    fill?: ColorInput;
    fg?: ColorInput;
    mark?: ColorInput;
    shadow?: ShadowStep;
    banner?: ColorPair;
  };
  sale?: ColorPair;
  savings?: ColorPair;
  /**
   * Savings text on no fill (`--ec-savings-ink`): `OfferCardDiscount`, a plain `GiftBadge`, the saving beside a price.
   * Unset, it is the savings pair's text while that holds AA on the ground and the alternate surface; a pinned pair
   * whose text misses there gets a savings ink solved from the pair's fill.
   */
  savingsInk?: ColorInput;
  /** Divider rules (`--ec-rule`): accordion and item-group dividers and table rows, apart from control edges (`--ec-border`). */
  rule?: ColorInput;
  urgent?: ColorPair;
  positive?: ColorPair;
  /** "Most popular" badge (`Badge variant="popular"`, `.ec-badge-popular`). */
  popular?: ColorPair;
  /** Highlight badge (`Badge variant="accent"`), apart from the chosen ring it follows by default. */
  accentBadge?: ColorPair;
  /** Informational badge (`Badge variant="info"`). */
  info?: ColorPair;
  /**
   * Segmented groups and `pills` or `chips` tabs: the track, the resting labels on it, the chosen thumb with its
   * label, the thumb's shadow, and a ring around the thumb or chosen chip. `thumbFg` needs `thumb`.
   */
  control?: {
    track?: ColorInput;
    fg?: ColorInput;
    thumb?: ColorInput;
    thumbFg?: ColorInput;
    thumbShadow?: ShadowStep | "none";
    thumbBorder?: ColorInput;
  };
  star?: ColorInput;
  /** Heading colour when it differs from body ink. */
  headingInk?: ColorInput;
  /** Body copy on bands and in prose (`--ec-body-ink`), apart from `--ec-ink`, which headings, bold runs and controls keep. */
  bodyInk?: ColorInput;
  /** The eyebrow over a heading (`.ec-eyebrow`, `--ec-eyebrow-ink`), apart from the brand ink it takes by default. */
  eyebrowInk?: ColorInput;
  /**
   * Attention text on the page ground (`--ec-alert-ink`, `.ec-alert`): a lead-in, a stock line, a cross mark on an
   * excluded row. Unset, `.ec-alert` is the urgent text colour and an excluded row's cross is muted.
   */
  alertInk?: ColorInput;
  /** Emphasised words in a heading (`.ec-highlight`). */
  highlight?: ColorInput;
  /** Marker behind highlighted words (`.ec-mark`). */
  mark?: ColorInput;
  /** Neutral badge and included-list chip. */
  chip?: ColorPair;
  /** Boxed countdown tile and its figures. */
  countdown?: ColorPair;
  /** Promo bar, every variant. Only `bg` may be a gradient. */
  promo?: { bg?: ColorInput | GradientInput; fg?: ColorInput; title?: ColorInput };
}

export interface BrandMeta {
  brandName: string;
  logoUrl?: string;
  currency?: string; // ISO 4217, default "USD"
  locale?: string; // BCP 47, default "en-US"
  offerUrl?: string; // Default checkout / offer selector path
}

export interface BrandConfig {
  $schema?: string;
  colors: BrandColors;
  typography: BrandTypography;
  geometry: BrandGeometry;
  /** 13. Component padding & internal gap scale (required). */
  density: Density;
  /** 14. Transition duration & easing profile (optional; default: "snappy"). */
  motion?: MotionPreset;
  /** Optional storefront identity & formatting metadata (non-visual). */
  meta?: BrandMeta;
  /** Optional pinned brand colours. */
  roles?: BrandRoles;
}

export interface NormalizedBrandConfig {
  colors: {
    brand: string;
    accent: string;
    surface: string;
    ink: string;
    darkSurface?: string;
  };
  typography: {
    fontDisplay: string;
    fontBody: string;
    fontMono: string;
    typeScale: TypeScale;
    fontUi?: string;
    displayWeight?: number;
    buttonWeight?: number;
    buttonCase?: ButtonCase;
    optionCase?: ButtonCase;
    labelCase?: ButtonCase;
    uiWeight?: number;
    fontControl?: string;
    fontAccent?: string;
    fontCta?: string;
    sizes?: BrandTypeSizes;
    displayTracking?: number;
    displayLeading?: number;
    bodyLeading?: number;
    leadings?: BrandHeadingLeadings;
  };
  geometry: {
    radius: number;
    borderWidth: BorderWidth;
    shadowStyle: ShadowStyle;
    buttonRadius?: number | "pill";
    borderTone?: BorderTone;
    pageMax?: number;
    radiusScale?: BrandRadiusScale;
    ctaHeight?: number;
  };
  density: Density;
  motion: MotionPreset;
  meta: {
    brandName: string;
    logoUrl?: string;
    currency: string;
    locale: string;
    offerUrl?: string;
  };
  roles?: BrandRoles;
}

export const DEFAULT_FONT_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

export const TYPE_SCALE_VALUES = ["compact", "default", "editorial", "display"] as const;
export const BORDER_WIDTH_VALUES = [1, 2] as const;
export const SHADOW_STYLE_VALUES = ["none", "subtle", "elevated", "hard"] as const;
export const BORDER_TONE_VALUES = ["soft", "ink"] as const;
export const BUTTON_CASE_VALUES = ["none", "uppercase"] as const;
export const SHADOW_STEP_VALUES = ["sm", "md", "lg"] as const;
export const CTA_SCOPE_VALUES = ["primary", "all"] as const;

const COLOR_SCHEMA = { type: "string", minLength: 4 } as const;
const WEIGHT_SCHEMA = { type: "integer", minimum: 100, maximum: 900 } as const;
const TYPE_PX_SCHEMA = { type: "number", minimum: 10, maximum: 160 } as const;
const TYPE_STEP_SCHEMA = {
  anyOf: [
    TYPE_PX_SCHEMA,
    {
      type: "object",
      additionalProperties: false,
      required: ["min", "max"],
      properties: { min: TYPE_PX_SCHEMA, max: TYPE_PX_SCHEMA },
    },
  ],
} as const;
const COLOR_PAIR_SCHEMA = {
  anyOf: [
    COLOR_SCHEMA,
    {
      type: "object",
      additionalProperties: false,
      minProperties: 1,
      properties: { bg: COLOR_SCHEMA, fg: COLOR_SCHEMA },
    },
  ],
} as const;
const GRADIENT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["stops"],
  properties: {
    angle: { type: "number", minimum: 0, maximum: 360, default: 90 },
    stops: { type: "array", minItems: 2, maxItems: 4, items: COLOR_SCHEMA },
    positions: { type: "array", minItems: 2, maxItems: 4, items: { type: "number", minimum: 0, maximum: 100 } },
  },
} as const;
export const DENSITY_VALUES = ["compact", "default", "spacious"] as const;
export const MOTION_VALUES = ["snappy", "smooth", "none"] as const;

export const BRAND_JSON_SCHEMA = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://ecommerceui.com/schemas/brand.schema.json",
  title: "EcommerceUI Brand Config",
  type: "object",
  additionalProperties: false,
  required: ["colors", "typography", "geometry", "density"],
  properties: {
    $schema: { type: "string" },
    colors: {
      type: "object",
      additionalProperties: false,
      required: ["brand", "accent", "surface", "ink"],
      properties: {
        brand: { type: "string", minLength: 4 },
        accent: { type: "string", minLength: 4 },
        surface: { type: "string", minLength: 4 },
        ink: { type: "string", minLength: 4 },
        darkSurface: { type: "string", minLength: 4 },
      },
    },
    typography: {
      type: "object",
      additionalProperties: false,
      required: ["fontDisplay", "fontBody"],
      properties: {
        fontDisplay: { type: "string", minLength: 2 },
        fontBody: { type: "string", minLength: 2 },
        fontMono: { type: "string", minLength: 2 },
        typeScale: { enum: ["compact", "default", "editorial", "display"], default: "default" },
        fontUi: { type: "string", minLength: 2 },
        displayWeight: WEIGHT_SCHEMA,
        buttonWeight: WEIGHT_SCHEMA,
        buttonCase: { enum: ["none", "uppercase"] },
        optionCase: { enum: ["none", "uppercase"] },
        labelCase: { enum: ["none", "uppercase"] },
        uiWeight: WEIGHT_SCHEMA,
        fontControl: { type: "string", minLength: 2 },
        fontAccent: { type: "string", minLength: 2 },
        fontCta: { type: "string", minLength: 2 },
        sizes: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          properties: {
            hero: TYPE_STEP_SCHEMA,
            h1: TYPE_STEP_SCHEMA,
            h2: TYPE_STEP_SCHEMA,
            h3: TYPE_STEP_SCHEMA,
            lead: TYPE_STEP_SCHEMA,
            body: TYPE_STEP_SCHEMA,
            cta: TYPE_STEP_SCHEMA,
          },
        },
        leadings: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          properties: {
            hero: { type: "number", minimum: 0.8, maximum: 1.6 },
            h1: { type: "number", minimum: 0.8, maximum: 1.6 },
            h2: { type: "number", minimum: 0.8, maximum: 1.6 },
            h3: { type: "number", minimum: 0.8, maximum: 1.6 },
          },
        },
        displayTracking: { type: "number", minimum: -0.1, maximum: 0.2 },
        displayLeading: { type: "number", minimum: 0.8, maximum: 1.6 },
        bodyLeading: { type: "number", minimum: 1, maximum: 2 },
      },
    },
    geometry: {
      type: "object",
      additionalProperties: false,
      required: ["radius"],
      properties: {
        radius: { type: "number", minimum: 0, maximum: 24 },
        borderWidth: { enum: [1, 2], default: 1 },
        shadowStyle: { enum: ["none", "subtle", "elevated", "hard"], default: "subtle" },
        buttonRadius: { anyOf: [{ type: "number", minimum: 0, maximum: 24 }, { const: "pill" }] },
        borderTone: { enum: ["soft", "ink"], default: "soft" },
        pageMax: { type: "number", minimum: 960, maximum: 1440, default: 1140 },
        ctaHeight: { type: "number", minimum: 40, maximum: 96 },
        radiusScale: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          properties: {
            card: { type: "number", minimum: 0, maximum: 3 },
            field: { type: "number", minimum: 0, maximum: 3 },
            chip: { anyOf: [{ type: "number", minimum: 0, maximum: 3 }, { const: "pill" }] },
          },
        },
      },
    },
    density: { enum: ["compact", "default", "spacious"] },
    motion: { enum: ["snappy", "smooth", "none"], default: "snappy" },
    meta: {
      type: "object",
      additionalProperties: false,
      required: ["brandName"],
      properties: {
        brandName: { type: "string", minLength: 1 },
        logoUrl: { type: "string", format: "uri" },
        currency: { type: "string", pattern: "^[A-Z]{3}$", default: "USD" },
        locale: { type: "string", default: "en-US" },
        offerUrl: { type: "string" },
      },
    },
    roles: {
      type: "object",
      additionalProperties: false,
      properties: {
        cta: {
          type: "object",
          additionalProperties: false,
          properties: {
            bg: { anyOf: [COLOR_SCHEMA, GRADIENT_SCHEMA] },
            fg: COLOR_SCHEMA,
            hover: { anyOf: [COLOR_SCHEMA, GRADIENT_SCHEMA] },
            border: COLOR_SCHEMA,
            shadow: {
              anyOf: [
                { enum: ["sm", "md", "lg"] },
                {
                  type: "object",
                  additionalProperties: false,
                  required: ["x", "y"],
                  properties: { x: { type: "number", minimum: -16, maximum: 16 }, y: { type: "number", minimum: -16, maximum: 16 } },
                },
              ],
            },
            scope: { enum: ["primary", "all"], default: "all" },
            disabled: COLOR_PAIR_SCHEMA,
            chip: {
              type: "object",
              additionalProperties: false,
              minProperties: 1,
              properties: { bg: COLOR_SCHEMA, compare: COLOR_SCHEMA },
            },
          },
        },
        ctaAlt: {
          anyOf: [
            COLOR_SCHEMA,
            {
              type: "object",
              additionalProperties: false,
              required: ["bg"],
              properties: { bg: COLOR_SCHEMA, fg: COLOR_SCHEMA, hover: COLOR_SCHEMA },
            },
          ],
        },
        ctaSecondary: {
          type: "object",
          additionalProperties: false,
          required: ["bg"],
          properties: { bg: { anyOf: [COLOR_SCHEMA, GRADIENT_SCHEMA] }, hover: { anyOf: [COLOR_SCHEMA, GRADIENT_SCHEMA] } },
        },
        shadowHard: {
          anyOf: [
            COLOR_SCHEMA,
            {
              type: "object",
              additionalProperties: false,
              minProperties: 1,
              properties: {
                color: COLOR_SCHEMA,
                x: { type: "number", minimum: -16, maximum: 16 },
                y: { type: "number", minimum: -16, maximum: 16 },
              },
            },
          ],
        },
        border: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          properties: { hairline: COLOR_SCHEMA, control: COLOR_SCHEMA },
        },
        darkSurface: {
          anyOf: [
            COLOR_SCHEMA,
            {
              type: "object",
              additionalProperties: false,
              required: ["bg"],
              properties: { bg: COLOR_SCHEMA, fg: COLOR_SCHEMA },
            },
          ],
        },
        brandInk: COLOR_SCHEMA,
        brandInkOnDark: COLOR_SCHEMA,
        brandFg: COLOR_SCHEMA,
        accent: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          properties: { fg: COLOR_SCHEMA, subtle: COLOR_SCHEMA, hover: COLOR_SCHEMA, ink: COLOR_SCHEMA },
        },
        inkMuted: COLOR_SCHEMA,
        metaInk: COLOR_SCHEMA,
        compareAt: COLOR_SCHEMA,
        surfaceAlt: COLOR_SCHEMA,
        bandTint: COLOR_SCHEMA,
        option: COLOR_SCHEMA,
        banner: COLOR_PAIR_SCHEMA,
        selected: {
          type: "object",
          additionalProperties: false,
          properties: {
            ring: COLOR_SCHEMA,
            width: { type: "number", minimum: 0, maximum: 4 },
            fill: COLOR_SCHEMA,
            fg: COLOR_SCHEMA,
            mark: COLOR_SCHEMA,
            shadow: { enum: ["sm", "md", "lg"] },
            banner: COLOR_PAIR_SCHEMA,
          },
        },
        sale: COLOR_PAIR_SCHEMA,
        savings: COLOR_PAIR_SCHEMA,
        savingsInk: COLOR_SCHEMA,
        rule: COLOR_SCHEMA,
        urgent: COLOR_PAIR_SCHEMA,
        positive: COLOR_PAIR_SCHEMA,
        popular: COLOR_PAIR_SCHEMA,
        accentBadge: COLOR_PAIR_SCHEMA,
        info: COLOR_PAIR_SCHEMA,
        control: {
          type: "object",
          additionalProperties: false,
          minProperties: 1,
          dependentRequired: { thumbFg: ["thumb"] },
          properties: {
            track: COLOR_SCHEMA,
            fg: COLOR_SCHEMA,
            thumb: COLOR_SCHEMA,
            thumbFg: COLOR_SCHEMA,
            thumbShadow: { enum: ["none", "sm", "md", "lg"] },
            thumbBorder: COLOR_SCHEMA,
          },
        },
        star: COLOR_SCHEMA,
        headingInk: COLOR_SCHEMA,
        bodyInk: COLOR_SCHEMA,
        eyebrowInk: COLOR_SCHEMA,
        alertInk: COLOR_SCHEMA,
        highlight: COLOR_SCHEMA,
        mark: COLOR_SCHEMA,
        chip: COLOR_PAIR_SCHEMA,
        countdown: COLOR_PAIR_SCHEMA,
        promo: {
          type: "object",
          additionalProperties: false,
          properties: {
            bg: { anyOf: [COLOR_SCHEMA, GRADIENT_SCHEMA] },
            fg: COLOR_SCHEMA,
            title: COLOR_SCHEMA,
          },
        },
      },
    },
  },
} as const;

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function checkAllowedKeys(
  obj: Record<string, unknown>,
  allowed: readonly string[],
  prefix: string,
  errors: string[],
): void {
  const allowedSet = new Set(allowed);
  for (const key of Object.keys(obj)) {
    if (!allowedSet.has(key)) {
      errors.push(`Unknown property "${prefix}${key}"`);
    }
  }
}

export function validateBrandConfig(input: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(input)) {
    return { valid: false, errors: ["Brand config must be a JSON object"] };
  }

  checkAllowedKeys(
    input,
    ["$schema", "colors", "typography", "geometry", "density", "motion", "meta", "roles"],
    "",
    errors,
  );

  // colors
  if (!isRecord(input.colors)) {
    errors.push('Missing or invalid "colors" object');
  } else {
    checkAllowedKeys(
      input.colors,
      ["brand", "accent", "surface", "ink", "darkSurface"],
      "colors.",
      errors,
    );
    for (const key of ["brand", "accent", "surface", "ink"] as const) {
      const val = input.colors[key];
      if (typeof val !== "string" || val.trim().length < 4) {
        errors.push(`colors.${key} must be a valid color string (minLength 4)`);
      }
    }
    if (
      input.colors.darkSurface !== undefined &&
      (typeof input.colors.darkSurface !== "string" || input.colors.darkSurface.trim().length < 4)
    ) {
      errors.push("colors.darkSurface must be a valid color string (minLength 4)");
    }
  }

  // typography
  if (!isRecord(input.typography)) {
    errors.push('Missing or invalid "typography" object');
  } else {
    checkAllowedKeys(
      input.typography,
      [
        "fontDisplay", "fontBody", "fontMono", "typeScale", "fontUi", "displayWeight", "buttonWeight", "buttonCase",
        "optionCase", "labelCase", "uiWeight", "fontControl", "fontAccent", "fontCta", "sizes", "displayTracking", "displayLeading",
        "bodyLeading", "leadings",
      ],
      "typography.",
      errors,
    );
    for (const key of ["fontDisplay", "fontBody"] as const) {
      const val = input.typography[key];
      if (typeof val !== "string" || val.trim().length < 2) {
        errors.push(`typography.${key} must be a non-empty font stack string`);
      }
    }
    if (
      input.typography.fontMono !== undefined &&
      (typeof input.typography.fontMono !== "string" || input.typography.fontMono.trim().length < 2)
    ) {
      errors.push("typography.fontMono must be a non-empty font stack string");
    }
    if (
      input.typography.typeScale !== undefined &&
      !(TYPE_SCALE_VALUES as readonly string[]).includes(String(input.typography.typeScale))
    ) {
      errors.push(`typography.typeScale must be one of ${TYPE_SCALE_VALUES.join(", ")}`);
    }
    for (const key of ["fontUi", "fontControl", "fontAccent", "fontCta"] as const) {
      const val = input.typography[key];
      if (val !== undefined && (typeof val !== "string" || val.trim().length < 2)) {
        errors.push(`typography.${key} must be a non-empty font stack string`);
      }
    }
    for (const key of ["displayWeight", "buttonWeight", "uiWeight"] as const) {
      const val = input.typography[key];
      if (val !== undefined && (typeof val !== "number" || !Number.isInteger(val) || val < 100 || val > 900)) {
        errors.push(`typography.${key} must be an integer between 100 and 900`);
      }
    }
    for (const key of ["buttonCase", "optionCase", "labelCase"] as const) {
      const val = input.typography[key];
      if (val !== undefined && !(BUTTON_CASE_VALUES as readonly string[]).includes(String(val))) {
        errors.push(`typography.${key} must be one of ${BUTTON_CASE_VALUES.join(", ")}`);
      }
    }
    for (const [key, min, max] of TYPE_NUMBER_RANGES) {
      const val = input.typography[key];
      if (val !== undefined && !inRange(val, min, max)) {
        errors.push(`typography.${key} must be a finite number between ${min} and ${max}`);
      }
    }
    const sizes = input.typography.sizes;
    if (sizes !== undefined) {
      if (!isRecord(sizes)) {
        errors.push("typography.sizes must be an object");
      } else {
        checkAllowedKeys(sizes, TYPE_SIZE_KEYS, "typography.sizes.", errors);
        if (TYPE_SIZE_KEYS.every((key) => sizes[key] === undefined)) {
          errors.push(`typography.sizes needs one of ${TYPE_SIZE_KEYS.join(", ")}`);
        }
        for (const key of TYPE_SIZE_KEYS) {
          const step = sizes[key];
          if (step === undefined || inRange(step, 10, 160)) continue;
          if (!isRecord(step) || !inRange(step.min, 10, 160) || !inRange(step.max, 10, 160) || step.min > step.max) {
            errors.push(`typography.sizes.${key} must be px between 10 and 160, or { min, max } with min no larger than max`);
          } else {
            checkAllowedKeys(step, ["min", "max"], `typography.sizes.${key}.`, errors);
          }
        }
      }
    }
    const leadings = input.typography.leadings;
    if (leadings !== undefined) {
      if (!isRecord(leadings) || Object.keys(leadings).length === 0) {
        errors.push(`typography.leadings must be an object with one of ${HEADING_LEADING_KEYS.join(", ")}`);
      } else {
        checkAllowedKeys(leadings, HEADING_LEADING_KEYS, "typography.leadings.", errors);
        for (const key of HEADING_LEADING_KEYS) {
          if (leadings[key] !== undefined && !inRange(leadings[key], 0.8, 1.6)) {
            errors.push(`typography.leadings.${key} must be a number between 0.8 and 1.6`);
          }
        }
      }
    }
  }

  // geometry
  if (!isRecord(input.geometry)) {
    errors.push('Missing or invalid "geometry" object');
  } else {
    checkAllowedKeys(
      input.geometry,
      ["radius", "borderWidth", "shadowStyle", "buttonRadius", "borderTone", "pageMax", "radiusScale", "ctaHeight"],
      "geometry.",
      errors,
    );
    const radius = input.geometry.radius;
    if (typeof radius !== "number" || !Number.isFinite(radius) || radius < 0 || radius > 24) {
      errors.push("geometry.radius must be a finite number between 0 and 24");
    }
    if (
      input.geometry.borderWidth !== undefined &&
      input.geometry.borderWidth !== 1 &&
      input.geometry.borderWidth !== 2
    ) {
      errors.push("geometry.borderWidth must be 1 or 2");
    }
    if (
      input.geometry.shadowStyle !== undefined &&
      !(SHADOW_STYLE_VALUES as readonly string[]).includes(String(input.geometry.shadowStyle))
    ) {
      errors.push(`geometry.shadowStyle must be one of ${SHADOW_STYLE_VALUES.join(", ")}`);
    }
    const buttonRadius = input.geometry.buttonRadius;
    if (
      buttonRadius !== undefined &&
      buttonRadius !== "pill" &&
      (typeof buttonRadius !== "number" || !Number.isFinite(buttonRadius) || buttonRadius < 0 || buttonRadius > 24)
    ) {
      errors.push('geometry.buttonRadius must be "pill" or a finite number between 0 and 24');
    }
    if (
      input.geometry.borderTone !== undefined &&
      !(BORDER_TONE_VALUES as readonly string[]).includes(String(input.geometry.borderTone))
    ) {
      errors.push(`geometry.borderTone must be one of ${BORDER_TONE_VALUES.join(", ")}`);
    }
    const pageMax = input.geometry.pageMax;
    if (
      pageMax !== undefined &&
      (typeof pageMax !== "number" || !Number.isFinite(pageMax) || pageMax < 960 || pageMax > 1440)
    ) {
      errors.push("geometry.pageMax must be a finite number between 960 and 1440");
    }
    const ctaHeight = input.geometry.ctaHeight;
    if (ctaHeight !== undefined && !inRange(ctaHeight, 40, 96)) {
      errors.push("geometry.ctaHeight must be a finite number between 40 and 96");
    }
    const radiusScale = input.geometry.radiusScale;
    if (radiusScale !== undefined) {
      if (!isRecord(radiusScale)) {
        errors.push("geometry.radiusScale must be an object");
      } else {
        const keys = ["card", "field", "chip"];
        checkAllowedKeys(radiusScale, keys, "geometry.radiusScale.", errors);
        if (keys.every((key) => radiusScale[key] === undefined)) errors.push(`geometry.radiusScale needs one of ${keys.join(", ")}`);
        for (const key of keys) {
          const val = radiusScale[key];
          if (val === undefined || inRange(val, 0, 3) || (key === "chip" && val === "pill")) continue;
          errors.push(`geometry.radiusScale.${key} must be a finite number between 0 and 3${key === "chip" ? ' or "pill"' : ""}`);
        }
      }
    }
  }

  // density
  if (!(DENSITY_VALUES as readonly string[]).includes(String(input.density))) {
    errors.push(`density must be one of ${DENSITY_VALUES.join(", ")}`);
  }

  // motion
  if (
    input.motion !== undefined &&
    !(MOTION_VALUES as readonly string[]).includes(String(input.motion))
  ) {
    errors.push(`motion must be one of ${MOTION_VALUES.join(", ")}`);
  }

  // meta
  if (input.meta !== undefined) {
    if (!isRecord(input.meta)) {
      errors.push("meta must be an object");
    } else {
      checkAllowedKeys(
        input.meta,
        ["brandName", "logoUrl", "currency", "locale", "offerUrl"],
        "meta.",
        errors,
      );
      if (typeof input.meta.brandName !== "string" || input.meta.brandName.trim().length < 1) {
        errors.push("meta.brandName must be a non-empty string");
      }
      if (
        input.meta.currency !== undefined &&
        (typeof input.meta.currency !== "string" || !/^[A-Z]{3}$/.test(input.meta.currency))
      ) {
        errors.push("meta.currency must be a 3-letter uppercase ISO 4217 code");
      }
      if (input.meta.locale !== undefined && typeof input.meta.locale !== "string") {
        errors.push("meta.locale must be a string");
      }
      if (input.meta.logoUrl !== undefined && typeof input.meta.logoUrl !== "string") {
        errors.push("meta.logoUrl must be a string");
      }
      if (input.meta.offerUrl !== undefined && typeof input.meta.offerUrl !== "string") {
        errors.push("meta.offerUrl must be a string");
      }
    }
  }

  // roles
  if (input.roles !== undefined) {
    validateRoles(input.roles, errors);
  }

  return { valid: errors.length === 0, errors };
}

const TYPE_NUMBER_RANGES = [
  ["displayTracking", -0.1, 0.2],
  ["displayLeading", 0.8, 1.6],
  ["bodyLeading", 1, 2],
] as const;

function inRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

const ROLE_COLOR_KEYS = [
  "surfaceAlt", "bandTint", "star", "headingInk", "highlight", "mark", "option", "brandInk", "inkMuted", "brandInkOnDark", "brandFg",
  "bodyInk", "eyebrowInk", "alertInk", "metaInk", "compareAt", "savingsInk", "rule",
] as const;
const ROLE_PAIR_KEYS = [
  "sale", "savings", "urgent", "positive", "popular", "chip", "countdown", "banner", "accentBadge", "info",
] as const;

function isColorString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length >= 4;
}

function checkColorFields(
  obj: Record<string, unknown>,
  keys: readonly string[],
  prefix: string,
  errors: string[],
): void {
  for (const key of keys) {
    if (obj[key] !== undefined && !isColorString(obj[key])) {
      errors.push(`${prefix}${key} must be a valid color string (minLength 4)`);
    }
  }
}

function checkColorPair(pair: unknown, path: string, errors: string[]): void {
  if (pair === undefined || isColorString(pair)) return;
  if (!isRecord(pair)) {
    errors.push(`${path} must be a color string or { bg?, fg? }`);
    return;
  }
  checkAllowedKeys(pair, ["bg", "fg"], `${path}.`, errors);
  if (pair.bg === undefined && pair.fg === undefined) errors.push(`${path} needs bg, fg or both`);
  checkColorFields(pair, ["bg", "fg"], `${path}.`, errors);
}

function validateRoles(roles: unknown, errors: string[]): void {
  if (!isRecord(roles)) {
    errors.push("roles must be an object");
    return;
  }
  checkAllowedKeys(
    roles,
    ["cta", "ctaAlt", "ctaSecondary", "shadowHard", "border", "darkSurface", "accent", "control", "selected", "promo", ...ROLE_COLOR_KEYS, ...ROLE_PAIR_KEYS],
    "roles.",
    errors,
  );
  checkColorFields(roles, ROLE_COLOR_KEYS, "roles.", errors);

  for (const key of ROLE_PAIR_KEYS) checkColorPair(roles[key], `roles.${key}`, errors);

  if (roles.cta !== undefined) {
    if (!isRecord(roles.cta)) {
      errors.push("roles.cta must be an object");
    } else {
      checkAllowedKeys(roles.cta, ["bg", "fg", "hover", "border", "shadow", "scope", "disabled", "chip"], "roles.cta.", errors);
      checkColorPair(roles.cta.disabled, "roles.cta.disabled", errors);
      if (roles.cta.chip !== undefined) {
        if (!isRecord(roles.cta.chip)) {
          errors.push("roles.cta.chip must be an object { bg?, compare? }");
        } else {
          checkAllowedKeys(roles.cta.chip, ["bg", "compare"], "roles.cta.chip.", errors);
          if (roles.cta.chip.bg === undefined && roles.cta.chip.compare === undefined) errors.push("roles.cta.chip needs bg, compare or both");
          checkColorFields(roles.cta.chip, ["bg", "compare"], "roles.cta.chip.", errors);
        }
      }
      checkColorFields(roles.cta, ["fg", "border"], "roles.cta.", errors);
      checkColorOrGradient(roles.cta.bg, "roles.cta.bg", errors);
      checkColorOrGradient(roles.cta.hover, "roles.cta.hover", errors);
      if (isRecord(roles.cta.shadow)) {
        const offset = roles.cta.shadow;
        checkAllowedKeys(offset, ["x", "y"], "roles.cta.shadow.", errors);
        for (const axis of ["x", "y"] as const) {
          if (!inRange(offset[axis], -16, 16)) errors.push(`roles.cta.shadow.${axis} must be a finite number between -16 and 16`);
        }
      } else if (
        roles.cta.shadow !== undefined &&
        !(SHADOW_STEP_VALUES as readonly string[]).includes(String(roles.cta.shadow))
      ) {
        errors.push(`roles.cta.shadow must be one of ${SHADOW_STEP_VALUES.join(", ")} or a hard offset { x, y }`);
      }
      if (roles.cta.scope !== undefined && !(CTA_SCOPE_VALUES as readonly string[]).includes(String(roles.cta.scope))) {
        errors.push(`roles.cta.scope must be one of ${CTA_SCOPE_VALUES.join(", ")}`);
      }
    }
  }

  if (roles.ctaAlt !== undefined && !isColorString(roles.ctaAlt)) {
    if (!isRecord(roles.ctaAlt)) {
      errors.push("roles.ctaAlt must be a color string or { bg, fg?, hover? }");
    } else {
      checkAllowedKeys(roles.ctaAlt, ["bg", "fg", "hover"], "roles.ctaAlt.", errors);
      if (roles.ctaAlt.bg === undefined) errors.push("roles.ctaAlt needs bg");
      checkColorFields(roles.ctaAlt, ["bg", "fg", "hover"], "roles.ctaAlt.", errors);
    }
  }

  if (roles.ctaSecondary !== undefined) {
    if (!isRecord(roles.ctaSecondary)) {
      errors.push("roles.ctaSecondary must be an object { bg, hover? }");
    } else {
      checkAllowedKeys(roles.ctaSecondary, ["bg", "hover"], "roles.ctaSecondary.", errors);
      if (roles.ctaSecondary.bg === undefined) errors.push("roles.ctaSecondary needs bg");
      checkColorOrGradient(roles.ctaSecondary.bg, "roles.ctaSecondary.bg", errors);
      checkColorOrGradient(roles.ctaSecondary.hover, "roles.ctaSecondary.hover", errors);
    }
  }

  if (roles.shadowHard !== undefined && !isColorString(roles.shadowHard)) {
    if (!isRecord(roles.shadowHard)) {
      errors.push("roles.shadowHard must be a color string or { color?, x?, y? }");
    } else {
      const shadow = roles.shadowHard;
      checkAllowedKeys(shadow, ["color", "x", "y"], "roles.shadowHard.", errors);
      if (shadow.color === undefined && shadow.x === undefined && shadow.y === undefined) errors.push("roles.shadowHard needs color, x or y");
      checkColorFields(shadow, ["color"], "roles.shadowHard.", errors);
      for (const axis of ["x", "y"] as const) {
        if (shadow[axis] !== undefined && !inRange(shadow[axis], -16, 16)) errors.push(`roles.shadowHard.${axis} must be a finite number between -16 and 16`);
      }
    }
  }

  if (roles.border !== undefined) {
    if (!isRecord(roles.border)) {
      errors.push("roles.border must be an object { hairline?, control? }");
    } else {
      checkAllowedKeys(roles.border, ["hairline", "control"], "roles.border.", errors);
      if (roles.border.hairline === undefined && roles.border.control === undefined) errors.push("roles.border needs hairline, control or both");
      checkColorFields(roles.border, ["hairline", "control"], "roles.border.", errors);
    }
  }

  if (roles.darkSurface !== undefined && !isColorString(roles.darkSurface)) {
    if (!isRecord(roles.darkSurface)) {
      errors.push("roles.darkSurface must be a color string or { bg, fg? }");
    } else {
      checkAllowedKeys(roles.darkSurface, ["bg", "fg"], "roles.darkSurface.", errors);
      if (roles.darkSurface.bg === undefined) errors.push("roles.darkSurface needs bg");
      checkColorFields(roles.darkSurface, ["bg", "fg"], "roles.darkSurface.", errors);
    }
  }

  if (roles.accent !== undefined) {
    if (!isRecord(roles.accent)) {
      errors.push("roles.accent must be an object");
    } else {
      checkAllowedKeys(roles.accent, ["fg", "subtle", "hover", "ink"], "roles.accent.", errors);
      if (roles.accent.fg === undefined && roles.accent.subtle === undefined && roles.accent.hover === undefined && roles.accent.ink === undefined) {
        errors.push("roles.accent needs fg, subtle, hover or ink");
      }
      checkColorFields(roles.accent, ["fg", "subtle", "hover", "ink"], "roles.accent.", errors);
    }
  }

  if (roles.control !== undefined) {
    if (!isRecord(roles.control)) {
      errors.push("roles.control must be an object");
    } else {
      const control = roles.control;
      const keys = ["track", "fg", "thumb", "thumbFg", "thumbShadow", "thumbBorder"];
      checkAllowedKeys(control, keys, "roles.control.", errors);
      if (keys.every((key) => control[key] === undefined)) errors.push(`roles.control needs one of ${keys.join(", ")}`);
      checkColorFields(control, ["track", "fg", "thumb", "thumbFg", "thumbBorder"], "roles.control.", errors);
      if (control.thumbFg !== undefined && control.thumb === undefined) errors.push("roles.control.thumbFg needs thumb");
      if (
        control.thumbShadow !== undefined &&
        control.thumbShadow !== "none" &&
        !(SHADOW_STEP_VALUES as readonly string[]).includes(String(control.thumbShadow))
      ) {
        errors.push(`roles.control.thumbShadow must be one of none, ${SHADOW_STEP_VALUES.join(", ")}`);
      }
    }
  }

  if (roles.selected !== undefined) {
    if (!isRecord(roles.selected)) {
      errors.push("roles.selected must be an object");
    } else {
      checkAllowedKeys(roles.selected, ["ring", "width", "fill", "fg", "mark", "shadow", "banner"], "roles.selected.", errors);
      checkColorFields(roles.selected, ["ring", "fill", "fg", "mark"], "roles.selected.", errors);
      if (roles.selected.width !== undefined && !inRange(roles.selected.width, 0, 4)) {
        errors.push("roles.selected.width must be a finite number between 0 and 4");
      }
      if (
        roles.selected.shadow !== undefined &&
        !(SHADOW_STEP_VALUES as readonly string[]).includes(String(roles.selected.shadow))
      ) {
        errors.push(`roles.selected.shadow must be one of ${SHADOW_STEP_VALUES.join(", ")}`);
      }
      checkColorPair(roles.selected.banner, "roles.selected.banner", errors);
    }
  }

  if (roles.promo !== undefined) {
    if (!isRecord(roles.promo)) {
      errors.push("roles.promo must be an object");
    } else {
      checkAllowedKeys(roles.promo, ["bg", "fg", "title"], "roles.promo.", errors);
      checkColorFields(roles.promo, ["fg", "title"], "roles.promo.", errors);
      checkColorOrGradient(roles.promo.bg, "roles.promo.bg", errors);
    }
  }
}

function checkColorOrGradient(value: unknown, path: string, errors: string[]): void {
  if (value === undefined || isColorString(value)) return;
  if (!isRecord(value)) {
    errors.push(`${path} must be a color string or a gradient { angle?, stops }`);
    return;
  }
  checkAllowedKeys(value, ["angle", "stops", "positions"], `${path}.`, errors);
  if (
    value.angle !== undefined &&
    (typeof value.angle !== "number" || !Number.isFinite(value.angle) || value.angle < 0 || value.angle > 360)
  ) {
    errors.push(`${path}.angle must be a finite number between 0 and 360`);
  }
  if (!Array.isArray(value.stops) || value.stops.length < 2 || value.stops.length > 4 || !value.stops.every(isColorString)) {
    errors.push(`${path}.stops must be 2 to 4 color strings`);
  }
  if (value.positions !== undefined) {
    const positions = value.positions;
    const count = Array.isArray(value.stops) ? value.stops.length : -1;
    if (
      !Array.isArray(positions) ||
      positions.length !== count ||
      !positions.every((at, index) => inRange(at, 0, 100) && (index === 0 || (at as number) >= (positions[index - 1] as number)))
    ) {
      errors.push(`${path}.positions must be one percent (0 to 100) per stop, never going back`);
    }
  }
}

export function normalizeBrandConfig(config: BrandConfig): NormalizedBrandConfig {
  const result = validateBrandConfig(config);
  if (!result.valid) {
    throw new Error(`Invalid BrandConfig:\n  - ${result.errors.join("\n  - ")}`);
  }
  return {
    colors: {
      brand: config.colors.brand.trim(),
      accent: config.colors.accent.trim(),
      surface: config.colors.surface.trim(),
      ink: config.colors.ink.trim(),
      ...(config.colors.darkSurface !== undefined
        ? { darkSurface: config.colors.darkSurface.trim() }
        : {}),
    },
    typography: {
      fontDisplay: config.typography.fontDisplay.trim(),
      fontBody: config.typography.fontBody.trim(),
      fontMono: config.typography.fontMono?.trim() || DEFAULT_FONT_MONO,
      typeScale: config.typography.typeScale ?? "default",
      ...(config.typography.fontUi !== undefined ? { fontUi: config.typography.fontUi.trim() } : {}),
      ...(config.typography.displayWeight !== undefined
        ? { displayWeight: config.typography.displayWeight }
        : {}),
      ...(config.typography.buttonWeight !== undefined
        ? { buttonWeight: config.typography.buttonWeight }
        : {}),
      ...(config.typography.buttonCase !== undefined ? { buttonCase: config.typography.buttonCase } : {}),
      ...(config.typography.optionCase !== undefined ? { optionCase: config.typography.optionCase } : {}),
      ...(config.typography.labelCase !== undefined ? { labelCase: config.typography.labelCase } : {}),
      ...(config.typography.uiWeight !== undefined ? { uiWeight: config.typography.uiWeight } : {}),
      ...(config.typography.fontControl !== undefined ? { fontControl: config.typography.fontControl.trim() } : {}),
      ...(config.typography.fontAccent !== undefined ? { fontAccent: config.typography.fontAccent.trim() } : {}),
      ...(config.typography.fontCta !== undefined ? { fontCta: config.typography.fontCta.trim() } : {}),
      ...(config.typography.sizes !== undefined ? { sizes: config.typography.sizes } : {}),
      ...(config.typography.displayTracking !== undefined ? { displayTracking: config.typography.displayTracking } : {}),
      ...(config.typography.displayLeading !== undefined ? { displayLeading: config.typography.displayLeading } : {}),
      ...(config.typography.bodyLeading !== undefined ? { bodyLeading: config.typography.bodyLeading } : {}),
      ...(config.typography.leadings !== undefined ? { leadings: config.typography.leadings } : {}),
    },
    geometry: {
      radius: config.geometry.radius,
      borderWidth: config.geometry.borderWidth ?? 1,
      shadowStyle: config.geometry.shadowStyle ?? "subtle",
      ...(config.geometry.buttonRadius !== undefined ? { buttonRadius: config.geometry.buttonRadius } : {}),
      ...(config.geometry.borderTone !== undefined ? { borderTone: config.geometry.borderTone } : {}),
      ...(config.geometry.pageMax !== undefined ? { pageMax: config.geometry.pageMax } : {}),
      ...(config.geometry.radiusScale !== undefined ? { radiusScale: config.geometry.radiusScale } : {}),
      ...(config.geometry.ctaHeight !== undefined ? { ctaHeight: config.geometry.ctaHeight } : {}),
    },
    density: config.density,
    motion: config.motion ?? "snappy",
    meta: {
      brandName: config.meta?.brandName?.trim() || "Storefront",
      ...(config.meta?.logoUrl !== undefined ? { logoUrl: config.meta.logoUrl } : {}),
      currency: config.meta?.currency ?? "USD",
      locale: config.meta?.locale ?? "en-US",
      ...(config.meta?.offerUrl !== undefined ? { offerUrl: config.meta.offerUrl } : {}),
    },
    ...(config.roles !== undefined ? { roles: config.roles } : {}),
  };
}

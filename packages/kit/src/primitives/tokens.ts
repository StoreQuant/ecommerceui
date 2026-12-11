import type { CSSProperties } from "react";
export type ComponentTokenName = string;

export type TokenGroup =
  | "Color"
  | "Status"
  | "Commerce"
  | "Type"
  | "Shape"
  | "Space"
  | "Motion";

/** One token: its default value, the group the Tokens page lists it under, and what it is for. */
export type TokenDefinition = { value: string; group: TokenGroup; description: string };

/** A component's own tokens (`<component>.tokens.ts`): each may set a value per theme. */
export type ComponentTokens = Record<string, TokenDefinition & { themes?: Partial<Record<CommerceTheme, string>> }>;

/**
 * The brand API: every value a component reads. Defaults are the ecommerceui look (the `light` theme) and live on
 * `.cui-root`, never `:root`. A theme overrides a subset; components never read anything else. Colors are authored
 * in oklch(). A fill has a `-foreground` partner that is legible on it. A component that needs values of its own
 * declares them in `<component>.tokens.ts` beside it; `pnpm registry` merges them into tokens.css.
 */
export const tokens = {
  // Color: surfaces, text and the neutral controls.
  background: { value: "oklch(100% 0 0)", group: "Color", description: "Card and control background." },
  foreground: { value: "oklch(17.76% 0 0)", group: "Color", description: "Primary text." },
  muted: { value: "oklch(98.51% 0 0)", group: "Color", description: "Media wells, strips, hovered rows and quiet surfaces." },
  "muted-strong": { value: "oklch(95.51% 0 0)", group: "Color", description: "A pressed or emphasized quiet surface." },
  "muted-foreground": { value: "oklch(51.03% 0 0)", group: "Color", description: "Descriptions and supporting text." },
  "subtle-foreground": { value: "oklch(54% 0 0)", group: "Color", description: "Helper text, captions and placeholders; 5.0:1 on white, 4.8:1 on muted." },
  border: { value: "oklch(92.19% 0 0)", group: "Color", description: "Default card and control border." },
  "border-strong": { value: "oklch(86.99% 0 0)", group: "Color", description: "Hovered or emphasized borders." },
  "border-control": { value: "oklch(60% 0 0)", group: "Color", description: "Boundary of a control whose state it conveys: an unchecked box, a switch track, a radio ring, a swatch box (3.9:1 on white)." },
  ring: { value: "oklch(17.76% 0 0)", group: "Color", description: "Keyboard focus outline." },
  primary: { value: "oklch(17.76% 0 0)", group: "Color", description: "The buy color. Reserved for purchase actions." },
  "primary-hover": { value: "oklch(32.11% 0 0)", group: "Color", description: "The buy color under the pointer." },
  "primary-foreground": { value: "oklch(100% 0 0)", group: "Color", description: "Text on the buy color." },
  secondary: { value: "oklch(97.02% 0 0)", group: "Color", description: "Secondary buttons and neutral badges." },
  "secondary-hover": { value: "oklch(92.19% 0 0)", group: "Color", description: "Secondary fills under the pointer." },
  "secondary-foreground": { value: "oklch(17.76% 0 0)", group: "Color", description: "Text on secondary fills." },
  accent: { value: "oklch(17.76% 0 0)", group: "Color", description: "Highlight badges such as “Most popular” or “Best deal”." },
  "accent-foreground": { value: "oklch(100% 0 0)", group: "Color", description: "Text on accent fills." },
  selected: { value: "oklch(17.76% 0 0)", group: "Color", description: "Border and indicator of the chosen card." },
  "selected-foreground": { value: "oklch(100% 0 0)", group: "Color", description: "Dot or check on a filled indicator." },
  "selected-surface": { value: "oklch(98.51% 0 0)", group: "Color", description: "Background of the chosen card or option." },
  inverse: { value: "oklch(20.46% 0 0)", group: "Color", description: "Dark surfaces on a light page: tooltips, toasts." },
  "inverse-foreground": { value: "oklch(100% 0 0)", group: "Color", description: "Text on inverse surfaces." },
  scrim: { value: "oklch(21.03% 0 0 / 42%)", group: "Color", description: "Dialog, drawer and sheet backdrop." },
  "scrim-blur": { value: "8px", group: "Color", description: "Blur of the page behind a dialog, drawer or sheet backdrop." },

  // Status: labels and messages that are not commerce roles.
  info: { value: "oklch(54.61% 0.2152 262.88)", group: "Status", description: "Informational text, such as a “New” label." },
  "info-surface": { value: "oklch(97.05% 0.0142 254.6)", group: "Status", description: "Tint behind info text." },
  success: { value: "oklch(50% 0.122 161.23)", group: "Status", description: "Success text; 5.0:1 on its surface." },
  "success-surface": { value: "oklch(96.36% 0.0217 167.48)", group: "Status", description: "Tint behind success text." },
  warning: { value: "oklch(55.34% 0.1739 38.4)", group: "Status", description: "Warning text." },
  "warning-surface": { value: "oklch(97.96% 0.0158 73.68)", group: "Status", description: "Tint behind warning text." },
  danger: { value: "oklch(55% 0.2152 27.33)", group: "Status", description: "Error text; 4.9:1 on its surface." },
  "danger-surface": { value: "oklch(97.05% 0.0129 17.38)", group: "Status", description: "Tint behind error text." },
  highlight: { value: "oklch(45.87% 0.1697 3.82)", group: "Status", description: "A playful label color (pink)." },
  "highlight-surface": { value: "oklch(94.82% 0.0276 342.26)", group: "Status", description: "Tint behind highlight text." },

  // Commerce roles: each has one job, so nothing decorative may use them.
  sale: { value: "oklch(57.71% 0.2152 27.33)", group: "Commerce", description: "Discount fills: sale badges and ribbons." },
  "sale-foreground": { value: "oklch(100% 0 0)", group: "Commerce", description: "Text on sale fills." },
  "sale-text": { value: "oklch(55% 0.2152 27.33)", group: "Commerce", description: "Savings text on the background (“Save 35%”); 4.9:1 on the sale surface." },
  "sale-surface": { value: "oklch(97.05% 0.0129 17.38)", group: "Commerce", description: "Tint behind savings text." },
  urgency: { value: "oklch(55.34% 0.1739 38.4)", group: "Commerce", description: "Scarcity and deadline text." },
  "urgency-fill": { value: "oklch(64.61% 0.1943 41.12)", group: "Commerce", description: "Scale: the scarcity fill for stock bars and countdown chips; no component draws one yet, so only a brand's own parts read it." },
  "urgency-surface": { value: "oklch(97.96% 0.0158 73.68)", group: "Commerce", description: "Tint behind urgency text." },
  positive: { value: "oklch(50% 0.122 161.23)", group: "Commerce", description: "Reassurance text: guarantees, included, in stock; 5.0:1 on the positive surface." },
  "positive-fill": { value: "oklch(54% 0.14 160.41)", group: "Commerce", description: "Reassurance fills: progress toward a reward, trust checks. One green in both themes, deep enough that a white check, icon or number on it is 4.6:1, and 3.6:1 against a light track." },
  "positive-surface": { value: "oklch(96.36% 0.0217 167.48)", group: "Commerce", description: "Tint behind positive text." },
  rating: { value: "oklch(68.86% 0.1533 160.41)", group: "Commerce", description: "Filled review stars." },
  price: { value: "oklch(17.76% 0 0)", group: "Commerce", description: "The current price." },
  "compare-at": { value: "oklch(54% 0 0)", group: "Commerce", description: "The struck-through original price; 5.0:1 on white." },

  // Type. Fonts are supplied by the host; none are bundled.
  "font-sans": { value: "'Sofia Pro', system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif", group: "Type", description: "Body and control font." },
  "font-display": { value: "var(--cui-font-sans)", group: "Type", description: "Titles, prices and buttons." },
  "text-3xs": { value: "10px", group: "Type", description: "Scale: 10px, below the 11px floor for functional text; nothing in the library reads it." },
  "text-2xs": { value: "11px", group: "Type", description: "Micro labels and grid captions." },
  "text-xs": { value: "12px", group: "Type", description: "Badges, notes and legal." },
  "text-sm": { value: "14px", group: "Type", description: "Descriptions, controls and supporting copy." },
  "text-base": { value: "16px", group: "Type", description: "Card titles, prices and buttons." },
  "text-lg": { value: "18px", group: "Type", description: "Scale: 18px, between a price and a section title; nothing in the library reads it." },
  "text-xl": { value: "20px", group: "Type", description: "Section titles and totals." },
  "text-2xl": { value: "24px", group: "Type", description: "Sheet titles and large prices." },
  "text-3xl": { value: "30px", group: "Type", description: "Hero prices and sheet titles on a wide screen." },
  "text-4xl": { value: "36px", group: "Type", description: "Scale: 36px, the largest step; nothing in the library reads it." },
  "weight-normal": { value: "400", group: "Type", description: "Body copy and struck-through prices." },
  "weight-medium": { value: "500", group: "Type", description: "Controls and labels." },
  "weight-semibold": { value: "600", group: "Type", description: "Option names, badges and prices." },
  "weight-bold": { value: "700", group: "Type", description: "Titles, prices and buttons." },
  "leading-none": { value: "1", group: "Type", description: "Single-line figures and markers." },
  "leading-tight": { value: "1.2", group: "Type", description: "Prices and single-line titles." },
  "leading-snug": { value: "1.35", group: "Type", description: "Controls, two-line titles and dense captions." },
  "leading-normal": { value: "1.5", group: "Type", description: "Body copy." },
  "tracking-tight": { value: "-0.025em", group: "Type", description: "Scale: -0.025em for display text at 30px and up; nothing in the library reads it, and small labels never should." },
  "tracking-wide": { value: "0.025em", group: "Type", description: "Small uppercase labels." },
  "tracking-wider": { value: "0.06em", group: "Type", description: "Eyebrows and tiny uppercase tags." },
  "case-button": { value: "none", group: "Type", description: "Button letter case: none or uppercase." },
  "tracking-button": { value: "0", group: "Type", description: "Button letter spacing; widen it with uppercase." },
  "case-badge": { value: "uppercase", group: "Type", description: "Badge letter case: none or uppercase." },
  "tracking-badge": { value: "var(--cui-tracking-wide)", group: "Type", description: "Badge letter spacing; widen it with uppercase." },

  // Shape: one radius knob and the scale derived from it, then the roles components read. Set `radius` to 0 for a
  // square brand or raise it for a soft one; override a role only when one family should break from the scale.
  radius: { value: "8px", group: "Shape", description: "The base radius. Every radius below derives from it; 0 squares every corner." },
  "radius-xs": { value: "calc(var(--cui-radius) * 0.25)", group: "Shape", description: "Scale: marks, bars and tiny tags (2px at the default)." },
  "radius-sm": { value: "calc(var(--cui-radius) * 0.5)", group: "Shape", description: "Scale: the smallest checkbox, small tags and inner wells (4px)." },
  "radius-md": { value: "calc(var(--cui-radius) * 0.75)", group: "Shape", description: "Scale: controls and images (6px)." },
  "radius-lg": { value: "var(--cui-radius)", group: "Shape", description: "Scale: cards and buttons (8px)." },
  "radius-xl": { value: "calc(var(--cui-radius) * 1.5)", group: "Shape", description: "Scale: dialogs and sheets (12px)." },
  "radius-2xl": { value: "calc(var(--cui-radius) * 2)", group: "Shape", description: "Scale: large panels (16px)." },
  "radius-full": { value: "9999px", group: "Shape", description: "Scale: pills and dots, whatever the base." },
  "radius-card": { value: "var(--cui-radius-lg)", group: "Shape", description: "Role: selector cards, rows, gifts and panels." },
  "radius-button": { value: "var(--cui-radius-lg)", group: "Shape", description: "Role: buttons." },
  "radius-control": { value: "var(--cui-radius-md)", group: "Shape", description: "Role: dropdowns, steppers, swatches, checkboxes and small controls." },
  "radius-image": { value: "var(--cui-radius-md)", group: "Shape", description: "Role: product images and media wells." },
  "radius-badge": { value: "var(--cui-radius-full)", group: "Shape", description: "Role: badges and labels." },
  "radius-dialog": { value: "var(--cui-radius-xl)", group: "Shape", description: "Role: dialogs, drawers and sheets." },
  "corner-shape": {
    value: "round",
    group: "Shape",
    description: "CSS corner-shape for cards, buttons and images. `round` renders the same everywhere; `squircle` only in browsers that support it.",
  },
  "border-width": { value: "2px", group: "Shape", description: "Card and control borders." },
  "selected-width": { value: "2px", group: "Shape", description: "Border width of the chosen card, drawn without shifting layout." },
  "shadow-sm": { value: "0 1px 3px 0 oklch(0% 0 0 / 10%), 0 1px 2px -1px oklch(0% 0 0 / 10%)", group: "Shape", description: "Scale: the smallest shadow; nothing in the library reads it, because a resting surface carries no shadow." },
  "shadow-md": { value: "0 4px 6px -1px oklch(0% 0 0 / 10%), 0 2px 4px -2px oklch(0% 0 0 / 10%)", group: "Shape", description: "Scale: raised surfaces; nothing in the library rests or lifts on it, since depth is drawn with borders." },
  "shadow-lg": { value: "0 10px 15px -3px oklch(0% 0 0 / 10%), 0 4px 6px -4px oklch(0% 0 0 / 10%)", group: "Shape", description: "Menus and popovers." },
  "shadow-xl": { value: "0 20px 25px -5px oklch(0% 0 0 / 10%), 0 8px 10px -6px oklch(0% 0 0 / 10%)", group: "Shape", description: "Dialogs, drawers and sheets." },

  // Space: one spacing unit and the scale derived from it (gaps, padding, margins), then component measurements.
  spacing: { value: "4px", group: "Space", description: "The spacing unit. Every `space-*` step is a multiple of it; change it to tighten or loosen every component." },
  "space-0-5": { value: "calc(var(--cui-spacing) * 0.5)", group: "Space", description: "Scale: 2px at the default unit." },
  "space-1": { value: "calc(var(--cui-spacing) * 1)", group: "Space", description: "Scale: 4px at the default unit." },
  "space-1-5": { value: "calc(var(--cui-spacing) * 1.5)", group: "Space", description: "Scale: 6px at the default unit." },
  "space-2": { value: "calc(var(--cui-spacing) * 2)", group: "Space", description: "Scale: 8px at the default unit." },
  "space-2-5": { value: "calc(var(--cui-spacing) * 2.5)", group: "Space", description: "Scale: 10px at the default unit." },
  "space-3": { value: "calc(var(--cui-spacing) * 3)", group: "Space", description: "Scale: 12px at the default unit." },
  "space-3-5": { value: "calc(var(--cui-spacing) * 3.5)", group: "Space", description: "Scale: 14px at the default unit." },
  "space-4": { value: "calc(var(--cui-spacing) * 4)", group: "Space", description: "Scale: 16px at the default unit." },
  "space-5": { value: "calc(var(--cui-spacing) * 5)", group: "Space", description: "Scale: 20px at the default unit." },
  "space-6": { value: "calc(var(--cui-spacing) * 6)", group: "Space", description: "Scale: 24px at the default unit." },
  "space-8": { value: "calc(var(--cui-spacing) * 8)", group: "Space", description: "Scale: 32px at the default unit." },
  "space-10": { value: "calc(var(--cui-spacing) * 10)", group: "Space", description: "Scale: 40px at the default unit." },
  "space-12": { value: "calc(var(--cui-spacing) * 12)", group: "Space", description: "Scale: 48px at the default unit." },
  "card-padding-x": { value: "var(--cui-space-4)", group: "Space", description: "Card inline padding." },
  "card-padding-y": { value: "var(--cui-space-3-5)", group: "Space", description: "Card block padding." },
  "card-gap": { value: "var(--cui-space-3)", group: "Space", description: "Space between a card's indicator, media, content and price." },
  "card-row-gap": { value: "var(--cui-space-2-5)", group: "Space", description: "Space between a card's rows." },
  "group-gap": { value: "var(--cui-space-3)", group: "Space", description: "Space between cards in a group." },
  "media-size": { value: "48px", group: "Space", description: "Media beside content in a row." },
  "media-height": { value: "120px", group: "Space", description: "Media above content in a column card." },
  "indicator-size": { value: "18px", group: "Space", description: "Radio and checkbox indicators." },
  "control-height": { value: "48px", group: "Space", description: "The md control height: dropdown triggers, inputs, native selects and the default quantity stepper, equal to the default button." },
  "button-height": { value: "48px", group: "Space", description: "Default (md) button height; sm 44, lg 56 and xl 72 are the same map every control follows." },
  "button-padding-x": { value: "var(--cui-space-5)", group: "Space", description: "Default button inline padding." },
  "button-ledge": { value: "3px", group: "Space", description: "Depth of the solid edge under a `shadow=\"ledge\"` button." },
  "badge-padding-x": { value: "var(--cui-space-2)", group: "Space", description: "The sm badge's inline inset; md adds a half step, 2px, on each side." },
  "badge-padding-y": { value: "var(--cui-space-1)", group: "Space", description: "The sm badge's block inset; md adds a half step, 2px, on each side, so with the 12px line it is 24px tall." },
  "gift-columns": { value: "4", group: "Space", description: "Gift grid columns in a wide container." },
  "gift-card-min-width": { value: "120px", group: "Space", description: "Narrowest gift card column. Four cards go four across while each keeps it and two by two below that; three cards share one row at every width; any other count wraps at the column count." },
  "gift-media-height": { value: "72px", group: "Space", description: "Gift artwork well." },
  "dialog-width": { value: "420px", group: "Space", description: "Dialog maximum width." },
  "dialog-padding": { value: "var(--cui-space-6)", group: "Space", description: "Dialog padding." },

  // Motion: one scale, shared by every component. Only transform, opacity and filter animate.
  "duration-fast": { value: "150ms", group: "Motion", description: "Hover and state colors." },
  "duration-base": { value: "200ms", group: "Motion", description: "Menus, quantity changes, dialogs." },
  "duration-slow": { value: "300ms", group: "Motion", description: "Price pop-in, value swaps and gift reveal." },
  "ease-out": { value: "cubic-bezier(0, 0, 0.2, 1)", group: "Motion", description: "Entrances." },
  "ease-in-out": { value: "cubic-bezier(0.65, 0, 0.35, 1)", group: "Motion", description: "Moves between two states." },
  "ease-spring": { value: "cubic-bezier(0.34, 1.56, 0.64, 1)", group: "Motion", description: "Menus opening, number and reward pop-in." },
  "motion-distance": { value: "8px", group: "Motion", description: "Travel of an entering value." },
  "motion-blur": { value: "2px", group: "Motion", description: "Blur of an entering value." },
  stagger: { value: "50ms", group: "Motion", description: "Delay between staggered items." },
} as const satisfies Record<string, TokenDefinition>;

export type TokenName = keyof typeof tokens;
/** Every token a brand may set: the core tokens and every component's own. */
export type CommerceTokenName = TokenName | ComponentTokenName;
/** A `style` that may set any token by name (`--cui-radius`, `--cui-variant-select-padding-x`); a misspelled one does not compile. */
export type CommerceStyle = CSSProperties & { [K in `--cui-${string}` | `--ec-${string}`]?: string | number | undefined };

/**
 * The kit's on-dark scope: the roles a component re-points to sit on a dark band (`--ec-dark-surface` with its
 * `--ec-on-dark` text). The ground, the inks, the edges and every role derived from them are written again, because
 * a derived role keeps the value it had at the root; a brand's chosen text, option fill and control track are
 * cleared, since they belong to the light page. `tone="inverse"` on Accordion, SelectorGroup, ItemGroup and Carousel
 * sets it; spread it on any wrapper (`style={onDarkRoles}`) for other parts.
 */
export const onDarkRoles = {
  "--ec-bg": "var(--ec-dark-surface)",
  "--ec-surface": "color-mix(in oklab, var(--ec-on-dark) 7%, var(--ec-dark-surface))",
  "--ec-surface-raised": "color-mix(in oklab, var(--ec-on-dark) 11%, var(--ec-dark-surface))",
  "--ec-ink": "var(--ec-on-dark)",
  "--ec-ink-muted": "var(--ec-dark-muted)",
  "--ec-ink-subtle": "color-mix(in oklab, var(--ec-on-dark) 62%, var(--ec-dark-surface))",
  "--ec-border": "color-mix(in oklab, var(--ec-on-dark) 20%, var(--ec-dark-surface))",
  "--ec-border-strong": "color-mix(in oklab, var(--ec-on-dark) 46%, var(--ec-dark-surface))",
  "--ec-star-empty": "color-mix(in oklab, var(--ec-on-dark) 46%, var(--ec-dark-surface))",
  "--ec-price": "var(--ec-on-dark)",
  "--ec-compare-at": "var(--ec-dark-muted)",
  "--ec-selected-bg": "color-mix(in oklab, var(--ec-on-dark) 9%, var(--ec-dark-surface))",
  "--ec-selected-fg": "initial",
  "--ec-selected-border": "var(--ec-on-dark)",
  "--ec-selected-border-fg": "var(--ec-dark-surface)",
  "--ec-selected-mark": "initial",
  "--ec-option-bg": "initial",
  "--ec-ring": "var(--ec-on-dark)",
  "--ec-brand-ink": "var(--ec-brand-ink-on-dark, var(--ec-on-dark))",
  "--ec-brand-subtle": "color-mix(in oklab, var(--ec-brand) 18%, var(--ec-dark-surface))",
  "--ec-control-track": "initial",
  "--ec-control-fg": "initial",
  "--ec-control-thumb": "color-mix(in oklab, var(--ec-on-dark) 18%, var(--ec-dark-surface))",
  "--ec-control-thumb-fg": "var(--ec-on-dark)",
  "--ec-rule": "initial",
} as const satisfies CommerceStyle;

/** A component's `style` with the on-dark scope under it when `tone` is `inverse`. */
export function toneStyle(tone: "default" | "inverse" | undefined, style?: CSSProperties): CSSProperties | undefined {
  return tone === "inverse" ? ({ ...onDarkRoles, ...style } as CSSProperties) : style;
}

type ThemeDefinition = {
  label: string;
  description: string;
  colorScheme: "light" | "dark";
  values: Partial<Record<TokenName, string>>;
};

const dark = {
  label: "Dark",
  description: "Neutral grayscale on a dark ground.",
  colorScheme: "dark",
  values: {
    background: "oklch(17% 0 0)",
    foreground: "oklch(97% 0 0)",
    muted: "oklch(23% 0 0)",
    "muted-strong": "oklch(27% 0 0)",
    "muted-foreground": "oklch(70% 0 0)",
    "subtle-foreground": "oklch(64% 0 0)",
    border: "oklch(32% 0 0)",
    "border-strong": "oklch(40% 0 0)",
    "primary-hover": "oklch(84% 0 0)",
    "secondary-hover": "oklch(32% 0 0)",
    inverse: "oklch(94% 0 0)",
    "inverse-foreground": "oklch(20% 0 0)",
    info: "oklch(75% 0.12 255)",
    "info-surface": "oklch(27% 0.05 260)",
    success: "oklch(80% 0.13 155)",
    "success-surface": "oklch(26% 0.04 155)",
    warning: "oklch(80% 0.13 70)",
    "warning-surface": "oklch(27% 0.04 70)",
    danger: "oklch(72% 0.17 25)",
    "danger-surface": "oklch(27% 0.05 25)",
    highlight: "oklch(80% 0.1 350)",
    "highlight-surface": "oklch(28% 0.05 350)",
    "sale-surface": "oklch(27% 0.05 25)",
    "urgency-fill": "oklch(72% 0.16 50)",
    rating: "oklch(80% 0.13 155)",
    ring: "oklch(92% 0 0)",
    primary: "oklch(94% 0 0)",
    "primary-foreground": "oklch(20% 0 0)",
    secondary: "oklch(26% 0 0)",
    "secondary-foreground": "oklch(97% 0 0)",
    accent: "oklch(94% 0 0)",
    "accent-foreground": "oklch(20% 0 0)",
    selected: "oklch(92% 0 0)",
    "selected-foreground": "oklch(20% 0 0)",
    "selected-surface": "oklch(21% 0 0)",
    sale: "oklch(58% 0.2 25)",
    "sale-text": "oklch(72% 0.17 25)",
    urgency: "oklch(80% 0.13 70)",
    "urgency-surface": "oklch(27% 0.04 70)",
    positive: "oklch(80% 0.13 155)",
    "positive-surface": "oklch(26% 0.04 155)",
    price: "oklch(97% 0 0)",
    "compare-at": "oklch(62% 0 0)",
  },
} as const satisfies ThemeDefinition;

/**
 * Named looks over light or dark: each is a theme (`<CommerceRoot theme="grove">`, `data-theme="grove"`), so
 * tokens.css, shadow.css, the Tokens page, `tokenValue` and `CommerceStyle` pick it up. The names are ours and live
 * only here, so renaming one is one key.
 */
const presets = {
  studio: {
    label: "Studio",
    description: "Ink blue on cool white, softer 12px corners and quiet badges.",
    colorScheme: "light",
    values: {
      muted: "oklch(98.4% 0.004 262)",
      "muted-strong": "oklch(95.4% 0.008 262)",
      border: "oklch(92% 0.008 262)",
      "border-strong": "oklch(86% 0.012 262)",
      ring: "oklch(45% 0.15 262)",
      primary: "oklch(45% 0.15 262)",
      "primary-hover": "oklch(38% 0.14 262)",
      accent: "oklch(45% 0.15 262)",
      selected: "oklch(45% 0.15 262)",
      "selected-surface": "oklch(97.4% 0.014 262)",
      radius: "12px",
      "case-badge": "none",
      "tracking-badge": "0",
    },
  },
  midnight: {
    label: "Midnight",
    description: "Navy ground with a periwinkle buy color.",
    colorScheme: "dark",
    values: {
      ...dark.values,
      background: "oklch(20% 0.03 265)",
      foreground: "oklch(96% 0.01 265)",
      muted: "oklch(24% 0.035 265)",
      "muted-strong": "oklch(28% 0.04 265)",
      "muted-foreground": "oklch(76% 0.03 265)",
      "subtle-foreground": "oklch(70% 0.03 265)",
      border: "oklch(32% 0.04 265)",
      "border-strong": "oklch(40% 0.045 265)",
      "border-control": "oklch(60% 0.04 265)",
      ring: "oklch(80% 0.11 270)",
      primary: "oklch(80% 0.11 270)",
      "primary-hover": "oklch(86% 0.09 270)",
      "primary-foreground": "oklch(20% 0.03 265)",
      secondary: "oklch(28% 0.04 265)",
      "secondary-hover": "oklch(33% 0.045 265)",
      "secondary-foreground": "oklch(96% 0.01 265)",
      accent: "oklch(80% 0.11 270)",
      "accent-foreground": "oklch(20% 0.03 265)",
      selected: "oklch(80% 0.11 270)",
      "selected-foreground": "oklch(20% 0.03 265)",
      "selected-surface": "oklch(25% 0.05 268)",
      inverse: "oklch(94% 0.01 265)",
      "inverse-foreground": "oklch(20% 0.03 265)",
      price: "oklch(96% 0.01 265)",
      "compare-at": "oklch(68% 0.03 265)",
      radius: "10px",
    },
  },
  editorial: {
    label: "Editorial",
    description: "Ink on paper: square corners, hairline borders, serif titles and uppercase buttons.",
    colorScheme: "light",
    values: {
      background: "oklch(99.2% 0.005 85)",
      muted: "oklch(97.2% 0.008 85)",
      "muted-strong": "oklch(94.4% 0.012 85)",
      border: "oklch(88% 0.012 85)",
      "border-strong": "oklch(78% 0.014 85)",
      "selected-surface": "oklch(97.2% 0.008 85)",
      "font-display": "Georgia, \"Times New Roman\", serif",
      "case-button": "uppercase",
      "tracking-button": "var(--cui-tracking-wider)",
      radius: "0px",
      "border-width": "1px",
    },
  },
  grove: {
    label: "Grove",
    description: "Forest green on a warm white, 10px corners.",
    colorScheme: "light",
    values: {
      muted: "oklch(98.2% 0.008 120)",
      "muted-strong": "oklch(95.2% 0.014 130)",
      border: "oklch(91.5% 0.014 130)",
      "border-strong": "oklch(85% 0.02 135)",
      ring: "oklch(43% 0.09 155)",
      primary: "oklch(43% 0.09 155)",
      "primary-hover": "oklch(36% 0.08 155)",
      accent: "oklch(43% 0.09 155)",
      selected: "oklch(43% 0.09 155)",
      "selected-surface": "oklch(97.2% 0.02 150)",
      radius: "10px",
    },
  },
  candy: {
    label: "Candy",
    description: "Raspberry on blush, round 16px corners and pill buttons.",
    colorScheme: "light",
    values: {
      muted: "oklch(98.2% 0.01 350)",
      "muted-strong": "oklch(95.4% 0.02 350)",
      border: "oklch(92% 0.025 350)",
      "border-strong": "oklch(85% 0.04 350)",
      ring: "oklch(52% 0.2 355)",
      primary: "oklch(52% 0.2 355)",
      "primary-hover": "oklch(46% 0.19 355)",
      accent: "oklch(52% 0.2 355)",
      selected: "oklch(52% 0.2 355)",
      "selected-surface": "oklch(97.4% 0.02 350)",
      radius: "16px",
      "radius-button": "var(--cui-radius-full)",
      "case-badge": "none",
      "tracking-badge": "0",
    },
  },
  terminal: {
    label: "Terminal",
    description: "Phosphor green on black, monospace, square corners.",
    colorScheme: "dark",
    values: {
      ...dark.values,
      background: "oklch(15% 0 0)",
      foreground: "oklch(93% 0.02 145)",
      muted: "oklch(19% 0.01 145)",
      "muted-strong": "oklch(23% 0.015 145)",
      "muted-foreground": "oklch(75% 0.04 145)",
      "subtle-foreground": "oklch(69% 0.04 145)",
      border: "oklch(30% 0.03 145)",
      "border-strong": "oklch(40% 0.05 145)",
      "border-control": "oklch(58% 0.06 145)",
      ring: "oklch(85% 0.2 145)",
      primary: "oklch(85% 0.2 145)",
      "primary-hover": "oklch(90% 0.17 145)",
      "primary-foreground": "oklch(15% 0 0)",
      accent: "oklch(85% 0.2 145)",
      "accent-foreground": "oklch(15% 0 0)",
      selected: "oklch(85% 0.2 145)",
      "selected-foreground": "oklch(15% 0 0)",
      "selected-surface": "oklch(20% 0.04 145)",
      price: "oklch(93% 0.02 145)",
      "font-sans": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
      "case-button": "uppercase",
      "tracking-button": "var(--cui-tracking-wide)",
      radius: "0px",
    },
  },
} as const satisfies Record<string, ThemeDefinition>;

/** Light, dark and the presets: what a root selects with `theme`. `light` is the token defaults; a brand overrides tokens on its root. */
export const themes = {
  light: {
    label: "Light",
    description: "Near-black on white, 8px cards, 2px borders. The default.",
    colorScheme: "light",
    values: {},
  },
  dark,
  ...presets,
} as const satisfies Record<string, ThemeDefinition>;

export type CommerceTheme = keyof typeof themes;

/** The resolved value of a token under a theme. */
export function tokenValue(name: TokenName, theme: CommerceTheme = "light"): string {
  const values: Partial<Record<TokenName, string>> = themes[theme].values;
  return values[name] ?? tokens[name].value;
}

/**
 * Single source of truth for the Tailwind v4 `@theme` mapping shipped in the base registry item (`cssVars.theme`).
 * Every key is `cui`-prefixed inside its Tailwind namespace so user code around kit components can write
 * `bg-cui-primary`, `text-cui-foreground`, `rounded-cui-card`, `font-cui-display`, `shadow-cui-md`, etc.
 * without ever adding, changing, or shadowing any shadcn/ui or Tailwind built-in token.
 */
export const cuiTailwindTheme: Record<string, string> = {
  // Colors: surfaces, borders, text, brand & selection
  "color-cui-background": "var(--cui-background)",
  "color-cui-foreground": "var(--cui-foreground)",
  "color-cui-muted": "var(--cui-muted)",
  "color-cui-muted-strong": "var(--cui-muted-strong)",
  "color-cui-muted-foreground": "var(--cui-muted-foreground)",
  "color-cui-subtle-foreground": "var(--cui-subtle-foreground)",
  "color-cui-border": "var(--cui-border)",
  "color-cui-border-strong": "var(--cui-border-strong)",
  "color-cui-border-control": "var(--cui-border-control)",
  "color-cui-ring": "var(--cui-ring)",
  "color-cui-primary": "var(--cui-primary)",
  "color-cui-primary-hover": "var(--cui-primary-hover)",
  "color-cui-primary-foreground": "var(--cui-primary-foreground)",
  "color-cui-secondary": "var(--cui-secondary)",
  "color-cui-secondary-hover": "var(--cui-secondary-hover)",
  "color-cui-secondary-foreground": "var(--cui-secondary-foreground)",
  "color-cui-accent": "var(--cui-accent)",
  "color-cui-accent-foreground": "var(--cui-accent-foreground)",
  "color-cui-selected": "var(--cui-selected)",
  "color-cui-selected-foreground": "var(--cui-selected-foreground)",
  "color-cui-selected-surface": "var(--cui-selected-surface)",
  "color-cui-inverse": "var(--cui-inverse)",
  "color-cui-inverse-foreground": "var(--cui-inverse-foreground)",
  "color-cui-scrim": "var(--cui-scrim)",

  // Status colors
  "color-cui-info": "var(--cui-info)",
  "color-cui-info-surface": "var(--cui-info-surface)",
  "color-cui-success": "var(--cui-success)",
  "color-cui-success-surface": "var(--cui-success-surface)",
  "color-cui-warning": "var(--cui-warning)",
  "color-cui-warning-surface": "var(--cui-warning-surface)",
  "color-cui-danger": "var(--cui-danger)",
  "color-cui-danger-surface": "var(--cui-danger-surface)",
  "color-cui-highlight": "var(--cui-highlight)",
  "color-cui-highlight-surface": "var(--cui-highlight-surface)",

  // Commerce roles
  "color-cui-sale": "var(--cui-sale)",
  "color-cui-sale-foreground": "var(--cui-sale-foreground)",
  "color-cui-sale-text": "var(--cui-sale-text)",
  "color-cui-sale-surface": "var(--cui-sale-surface)",
  "color-cui-urgency": "var(--cui-urgency)",
  "color-cui-urgency-fill": "var(--cui-urgency-fill)",
  "color-cui-urgency-surface": "var(--cui-urgency-surface)",
  "color-cui-positive": "var(--cui-positive)",
  "color-cui-positive-fill": "var(--cui-positive-fill)",
  "color-cui-positive-surface": "var(--cui-positive-surface)",
  "color-cui-rating": "var(--cui-rating)",
  "color-cui-price": "var(--cui-price)",
  "color-cui-compare-at": "var(--cui-compare-at)",

  // Fonts
  "font-cui-sans": "var(--cui-font-sans)",
  "font-cui-display": "var(--cui-font-display)",

  // Radii
  "radius-cui-xs": "var(--cui-radius-xs)",
  "radius-cui-sm": "var(--cui-radius-sm)",
  "radius-cui-md": "var(--cui-radius-md)",
  "radius-cui-lg": "var(--cui-radius-lg)",
  "radius-cui-xl": "var(--cui-radius-xl)",
  "radius-cui-2xl": "var(--cui-radius-2xl)",
  "radius-cui-full": "var(--cui-radius-full)",
  "radius-cui-card": "var(--cui-radius-card)",
  "radius-cui-button": "var(--cui-radius-button)",
  "radius-cui-control": "var(--cui-radius-control)",
  "radius-cui-image": "var(--cui-radius-image)",
  "radius-cui-badge": "var(--cui-radius-badge)",
  "radius-cui-dialog": "var(--cui-radius-dialog)",

  // Shadows
  "shadow-cui-sm": "var(--cui-shadow-sm)",
  "shadow-cui-md": "var(--cui-shadow-md)",
  "shadow-cui-lg": "var(--cui-shadow-lg)",
  "shadow-cui-xl": "var(--cui-shadow-xl)",
};

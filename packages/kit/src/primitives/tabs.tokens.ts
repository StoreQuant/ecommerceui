import type { ComponentTokens } from "./tokens";

/**
 * Tabs' own measurements. Their colors are roles: scope --ec-* on the list to recolor the track, indicator and words.
 * Read with a fallback and unset by default, for the `pills` look: --cui-tabs-track-border (1px solid --ec-border),
 * --cui-tabs-track-radius (--ec-radius-card) and --cui-tabs-thumb-radius (--ec-radius-input). For `chips`:
 * --cui-tabs-chip-bg and --cui-tabs-chip-fg, a resting chip's fill and label (--ec-bg, --ec-ink-muted). For
 * `underline`: --cui-tabs-underline-bg, a resting tab's fill (none), and --cui-tabs-underline-chosen-fg, the chosen
 * tab's label (--ec-ink). For `folder`: --cui-tabs-folder-bg and --cui-tabs-folder-fg, the chosen tab's and the panel's
 * fill and text (--ec-bg, --ec-ink), --cui-tabs-folder-rest-bg, a resting tab's fill (none), --cui-tabs-folder-radius, the
 * tabs' top corners and the panel's other corners (--ec-radius-card), and --cui-tabs-folder-padding, the panel's padding
 * (--cui-space-5). Every variant: --cui-tabs-trigger-height (the drawn height; its padding otherwise),
 * --cui-tabs-trigger-font-family, --cui-tabs-trigger-font-size and --cui-tabs-trigger-font-weight (the UI face,
 * the size step's type, semibold).
 */
export const tokens = {
  "tabs-indicator-size": { value: "2px", group: "Space", description: "Thickness of the underline variant's line under the chosen tab." },
  "tabs-columns": { value: "2", group: "Space", description: "Columns of a `TabsList layout=\"grid\"`; the tabs wrap into rows of this many equal tracks." },
} satisfies ComponentTokens;

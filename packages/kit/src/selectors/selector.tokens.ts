import type { ComponentTokens } from "../primitives/tokens";

/**
 * Selector card's own measurements. Colors, radii, type and the shared card spacing come from the core tokens.
 * Read with a fallback and unset by default: --cui-selector-indicator-dot, the dot of a radio indicator (a third of
 * its ring); --cui-selector-indicator-ring, the edge of an unchosen indicator (the strong border); --cui-selector-segment-height and --cui-selector-segment-font-size, the least height of a `segmented`
 * group's cards and the size of their titles (both follow the group's `size`).
 */
export const tokens = {
  "selector-padding-y": { value: "var(--cui-space-3-5)", group: "Space", description: "Selector card block padding; the inline padding is the shared card padding." },
  "selector-padding-sm": { value: "var(--cui-space-2-5)", group: "Space", description: "Selector card padding at `size=\"sm\"`, for dense grids." },
  "selector-gap-sm": { value: "var(--cui-space-2)", group: "Space", description: "Space between a selector card's parts and rows at `size=\"sm\"`." },
  "selector-border-width": {
    value: "var(--cui-border-width)",
    group: "Shape",
    description: "Frame of a selector card, a checkbox card and a joined list: the shared border width unless a brand sets it. A line inside the card is half of it, never under 1px; the chosen ring is --cui-selected-width.",
  },
  "selector-label-radius": {
    value: "var(--cui-radius-badge)",
    group: "Shape",
    description: "Corners of a selector card's edge label: the badge's own unless a brand sets it. An outside tab is square where it meets the card and never rounder than the card elsewhere.",
  },
  "selector-column-min-width": {
    value: "112px",
    group: "Space",
    description: "Narrowest selector grid column; the grid becomes a list (four columns become two first) rather than go below it. Also the width centered text keeps beside an indicator before it centers on the card.",
  },
  "selector-extra-column-min-width": {
    value: "160px",
    group: "Space",
    description: "Narrowest selector grid column when its cards hold an extra: room for a control such as a quantity stepper beside the card's padding.",
  },
  "selector-price-line-height": {
    value: "calc(1em + var(--cui-space-0-5))",
    group: "Type",
    description: "Line height of a Price inside a selector card: each figure's type size and a half step, a whole number of pixels at every size.",
  },
  "selector-segment-radius": {
    value: "var(--cui-radius-full)",
    group: "Shape",
    description: "Corners of a `segmented` group's track; the thumb is inset by --cui-selector-segment-inset, so its corners follow at that distance.",
  },
  "selector-segment-inset": { value: "var(--cui-space-1)", group: "Space", description: "Space between a `segmented` group's track and its thumb." },
  "selector-segment-border": { value: "none", group: "Shape", description: "Edge of a `segmented` group's track, as a border value such as `1px solid var(--ec-border)`; none by default." },
  "selector-min-height": { value: "0px", group: "Space", description: "Least height of a selector card. Cards that share a grid's rows all take it; the room goes under each card's parts." },
  "selector-media-ratio": { value: "16 / 9", group: "Space", description: "Aspect ratio of full-width and bleeding selector media." },
  "selector-media-bleed-width": { value: "80px", group: "Space", description: "Width of media that bleeds down the end edge of a selector row." },
  "selector-strip-media-size": { value: "40px", group: "Space", description: "Media inside a selector card header or footer." },
  "selector-product-media-size": { value: "32px", group: "Space", description: "Media beside each product a selector option contains." },
  "selector-feature-icon-size": { value: "20px", group: "Space", description: "A feature's own icon; the default check is smaller." },
  "selector-indicator-size-sm": { value: "16px", group: "Space", description: "Compact radio or check indicator diameter (`size=\"sm\"`)." },
  "selector-indicator-size-lg": { value: "20px", group: "Space", description: "Large radio or check indicator diameter (`size=\"lg\"`)." },
  "selector-indicator-size-xl": { value: "24px", group: "Space", description: "Largest radio or check indicator diameter (`size=\"xl\"`)." },
} satisfies ComponentTokens;

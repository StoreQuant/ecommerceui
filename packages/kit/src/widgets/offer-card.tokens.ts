import type { ComponentTokens } from "../primitives/tokens";

/**
 * OfferCard's own values. Its colors are the sale, positive and urgency roles. More are set per card and unset
 * by default: --cui-offer-card-radius (--ec-radius-card), --cui-offer-card-title-weight (--ec-weight-display),
 * --cui-offer-card-ribbon-radius (--ec-radius-badge), --cui-offer-card-terms-fg, the terms row's text (--ec-urgent-fg;
 * `var(--ec-ink)` restores the ink labels), --cui-offer-card-border, the card's edge colour (--ec-border, or
 * --ec-selected-border when featured), --cui-offer-card-ribbon-font-size and --cui-offer-card-ribbon-padding (the
 * ribbon `size` step's; set them per breakpoint for a ribbon that grows) and --cui-offer-card-guarantee-weight
 * (semibold).
 */
export const tokens = {
  "offer-card-padding": { value: "var(--cui-space-6)", group: "Space", description: "Offer card padding on a wide card; a narrow card tightens it to 16px." },
  "offer-card-split-from": {
    value: "520px",
    group: "Space",
    description: "Width inside the card's border from which a split offer card sets its shot beside the copy; narrower, the two stack.",
  },
  "offer-card-border-style": {
    value: "solid",
    group: "Shape",
    description: "Line style of the card's edge, such as `dashed`. Its color is --cui-offer-card-border (--ec-border, or --ec-selected-border when featured).",
  },
  "offer-card-ribbon-weight": { value: "var(--cui-weight-semibold)", group: "Type", description: "Weight of an offer card's ribbon label." },
  "offer-card-terms-border": {
    value: "color-mix(in oklab, var(--cui-urgency) 30%, var(--cui-urgency-surface))",
    group: "Color",
    description: "The dashed border of an offer card's terms strip.",
  },
} satisfies ComponentTokens;

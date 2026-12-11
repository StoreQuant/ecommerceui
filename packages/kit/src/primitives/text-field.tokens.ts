import type { ComponentTokens } from "./tokens";

/**
 * TextField's own measurements. Its colors are roles: the page ground, the ink, the control edge and the buy colour
 * for a solid action. Read with a fallback and unset by default, each set on one field or a band:
 * --cui-text-field-bg, the box's fill (--ec-bg; set --ec-surface for a tinted field); --cui-text-field-radius, its
 * corners (--ec-radius-input; 9999px for a pill); --cui-text-field-border, its edge colour (--ec-border-strong);
 * --cui-text-field-edge-width, the edge's width (--ec-border-width); --cui-text-field-edge-image, a gradient drawn over
 * the edge (none); --cui-text-field-placeholder, the placeholder ink (--ec-ink-muted); --cui-text-field-icon-color
 * (--ec-ink-muted); the input's type: --cui-text-field-font-family (--ec-font-body), --cui-text-field-font-size
 * (16px, or --ec-text-sm when larger; iOS keeps 16px), --cui-text-field-text-transform (none) and
 * --cui-text-field-letter-spacing (normal); and the label's: --cui-text-field-label-font-family (--ec-font-ui),
 * --cui-text-field-label-weight (semibold) and --cui-text-field-label-color (--ec-ink).
 */
export const tokens = {
  "text-field-height": { value: "48px", group: "Space", description: "Height of a text field's box, its edge included; never under the 44px press size." },
  "text-field-padding": {
    value: "var(--cui-space-1)",
    group: "Space",
    description: "Room between the box's edge and a trailing action, which is as tall as the box less this room on both sides.",
  },
  "text-field-inset": {
    value: "var(--cui-space-4)",
    group: "Space",
    description: "Room between the box's edge and the input or a leading icon, and at the end when no action ends the box.",
  },
  "text-field-icon-size": { value: "var(--cui-space-5)", group: "Space", description: "An icon's size in the box, leading or trailing, and in an action." },
} satisfies ComponentTokens;

import type { ComponentTokens } from "./tokens";

/** Dialog's own line, and the layer it shares with the bottom sheet. Its width and padding are in the shared tokens. */
export const tokens = {
  "dialog-rule-width": { value: "1px", group: "Shape", description: "The line around a dialog, and the rules that show its content has more above or below." },
  "dialog-media-height": {
    value: "min(calc(var(--ec-space-unit) * 40), 30dvh)",
    group: "Space",
    description: "Height of a dialog's media frame: 160px at default density, and never more than 30% of the screen. Raise it for a tall clip, such as a 9:16 video.",
  },
  "dialog-z-index": {
    value: "1000",
    group: "Space",
    description: "Stacking order of a dialog's or a bottom sheet's backdrop; the popup sits one above it. Raise it past a storefront header or chat widget that would cover either.",
  },
} satisfies ComponentTokens;

import type { ComponentTokens } from "./tokens";

/** FreeShippingProgress's own values. Re-skin the card by overriding its two colors. */
export const tokens = {
  "free-shipping-progress-surface": {
    value: "var(--cui-positive-surface)",
    group: "Color",
    description: "Background of the free-shipping card: progress toward a reward is the positive role.",
  },
  "free-shipping-progress-fill": {
    value: "var(--cui-positive-fill)",
    group: "Color",
    description: "The free-shipping meter's fill while the cart has not qualified yet.",
  },
  "free-shipping-progress-bar": { value: "6px", group: "Space", description: "Thickness of the free-shipping meter." },
  "free-shipping-progress-wide-from": {
    value: "360px",
    group: "Space",
    description: "Width of the status line itself, border to border, from which its message reads at 14px; a narrower line reads at 12px. Also the line's width in a parent that shrinks to fit it.",
  },
} satisfies ComponentTokens;

import type { ComponentTokens } from "./tokens";

/** PriceBreakdown's own values. Colors come from the sale role. */
export const tokens = {
  "price-breakdown-stack-below": {
    value: "420px",
    group: "Space",
    description:
      "Container width under which a price breakdown stacks its figures (callout) or puts its aside underneath (row). The default is wider than a phone's buy box, so every phone gets the stacked layout.",
  },
} satisfies ComponentTokens;

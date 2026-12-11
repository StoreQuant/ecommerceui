import type { ComponentTokens } from "../primitives/tokens";

/** PromoBar's own measurements. Its colors are the sale, savings and inverse roles, and the promo roles over every variant. */
export const tokens = {
  "promo-bar-min-height": { value: "44px", group: "Space", description: "Height of a promo bar with one line of copy: the sm control height. A description or a clock makes it taller." },
  "promo-bar-z-index": { value: "40", group: "Space", description: "Stacking order of a sticky promo bar, above page content and below dialogs." },
} satisfies ComponentTokens;

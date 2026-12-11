import type { ComponentTokens } from "../primitives/tokens";

/** VariantMatrix's own measurements. Colors, radii and type come from the core tokens. */
export const tokens = {
  "variant-matrix-number-col": {
    value: "2rem",
    group: "Space",
    description: "Width of the leading unit-number rail when `numberStyle` is `step` or `hash`.",
  },
  "variant-matrix-step-size": {
    value: "1.75rem",
    group: "Space",
    description: "Diameter of the circled step badge when `numberStyle` is `step`.",
  },
  "variant-matrix-gap": {
    value: "var(--cui-space-2)",
    group: "Space",
    description: "Gap between rows and columns in the per-unit variant matrix.",
  },
} satisfies ComponentTokens;

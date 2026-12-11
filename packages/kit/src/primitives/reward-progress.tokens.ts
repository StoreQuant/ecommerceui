import type { ComponentTokens } from "./tokens";

/** RewardProgress's own values. Re-skin what is reached by overriding its two colors; the rest come from the core tokens. */
export const tokens = {
  "reward-progress-fill": {
    value: "var(--cui-positive-fill)",
    group: "Color",
    description: "The bar, the connector into a reached step and every reached marker: progress toward a reward is the positive role.",
  },
  "reward-progress-fill-foreground": {
    value: "oklch(100% 0 0)",
    group: "Color",
    description: "The number, check or icon on a reached marker. White in both themes: 4.6:1 on the fill.",
  },
  "reward-progress-marker-size": { value: "24px", group: "Space", description: "Step marker in the steps layout (md)." },
  "reward-progress-marker-size-sm": { value: "20px", group: "Space", description: "Step marker, sm." },
  "reward-progress-marker-size-lg": { value: "32px", group: "Space", description: "Step marker, lg." },
  "reward-progress-connector": { value: "2px", group: "Space", description: "Thickness of the line between steps (sm and md)." },
  "reward-progress-connector-lg": { value: "3px", group: "Space", description: "Thickness of the line between steps, lg." },
  "reward-progress-tier-width": {
    value: "calc(var(--cui-spacing) * 20)",
    group: "Space",
    description: "Widest column of each tier in the tiers layout; narrower containers share the width evenly. The bar runs between column centers.",
  },
  "reward-progress-tier-marker": { value: "48px", group: "Space", description: "Icon marker in the tiers layout." },
  "reward-progress-tier-bar": { value: "4px", group: "Space", description: "Bar behind the tier markers." },
  "reward-progress-meter-marker": { value: "24px", group: "Space", description: "Marker in the meter layout, the size of a tier track's stop." },
  "reward-progress-meter-bar": { value: "4px", group: "Space", description: "Bar in the meter layout, as thick as a tier track's line." },
  "reward-progress-meter-radius": { value: "var(--cui-radius-card)", group: "Shape", description: "Corners of the meter panel." },
} satisfies ComponentTokens;

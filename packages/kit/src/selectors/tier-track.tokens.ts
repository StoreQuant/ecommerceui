import type { ComponentTokens } from "../primitives/tokens";

/** TierTrack's own measurements. Colors come from the core tokens (selected, border, muted…). */
export const tokens = {
  "tier-track-stop-size": { value: "24px", group: "Space", description: "The drawn stop on the tier track; its hit area stays 44px." },
  "tier-track-bar": { value: "4px", group: "Space", description: "Thickness of the line between tier stops." },
} satisfies ComponentTokens;

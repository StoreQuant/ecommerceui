import type { ComponentTokens } from "../primitives/tokens";

/** ScratchCard's own measurements and cover colors. The reward reads the core type and commerce roles. */
export const tokens = {
  "scratch-card-min-height": { value: "160px", group: "Space", description: "Shortest scratch card; the reward's content can make it taller." },
  "scratch-card-brush": { value: "24px", group: "Space", description: "Radius of the stroke a finger or pointer scratches." },
  "scratch-card-cover": {
    value: "var(--cui-inverse)",
    group: "Color",
    description: "The scratchable cover: an inverse surface. Painted into a canvas, so it must be a solid color.",
  },
  "scratch-card-cover-hover": {
    value: "color-mix(in oklab, var(--cui-scratch-card-cover) 85%, var(--cui-scratch-card-cover-foreground))",
    group: "Color",
    description: "The untouched cover under the pointer: the cover a step toward its label, as the buy color steps under the pointer.",
  },
  "scratch-card-cover-foreground": { value: "var(--cui-inverse-foreground)", group: "Color", description: "The label on the cover." },
} satisfies ComponentTokens;

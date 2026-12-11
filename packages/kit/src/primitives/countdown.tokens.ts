import type { ComponentTokens } from "./tokens";

/**
 * Countdown's own measurements: the width each unit keeps, so two digits never move the clock, and the side of a boxed tile.
 * Read with a fallback and unset by default: --cui-countdown-tile, the tile behind each unit of a boxed clock (the ink at
 * 7% over the ground where the clock sits, so it follows a scoped dark band); --cui-countdown-value-weight, the figures'
 * weight (--ec-weight-display); --cui-countdown-panel-border, the edge of a panel clock as a border value (none); and
 * --cui-countdown-panel-radius, its corners (--ec-radius-input).
 */
export const tokens = {
  "countdown-cell-sm": { value: "32px", group: "Space", description: "Width of a unit of the small countdown clock; a longer caption widens it." },
  "countdown-cell-md": { value: "40px", group: "Space", description: "Width of a unit of the default countdown clock; a longer caption widens it." },
  "countdown-cell-lg": { value: "56px", group: "Space", description: "Width of a unit of the large countdown clock; a longer caption widens it." },
  "countdown-tile-size-sm": { value: "44px", group: "Space", description: "Side of a tile of the small boxed countdown clock: the sm control height." },
  "countdown-tile-size-md": { value: "48px", group: "Space", description: "Side of a tile of the default boxed countdown clock: the md control height." },
  "countdown-tile-size-lg": { value: "56px", group: "Space", description: "Side of a tile of the large boxed countdown clock: the lg control height." },
  "countdown-tile-padding": {
    value: "var(--cui-space-1) var(--cui-space-1-5)",
    group: "Space",
    description: "Padding round the figure of a boxed clock's tile at `caption=\"below\"` and `tile=\"fit\"`.",
  },
  "countdown-panel-padding": { value: "var(--cui-space-1-5) var(--cui-space-3)", group: "Space", description: "Padding of the one tile behind a panel countdown clock." },
} satisfies ComponentTokens;

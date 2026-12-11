import type { ComponentTokens } from "../primitives/tokens";

/**
 * Gift's own measurement. Its columns, its card floor and its artwork height are core tokens. --cui-gift-tile-width,
 * set by `GiftList tileWidth`, is the width of every tile in a fixed strip. --cui-gift-compare-fg, unset by default, is
 * the struck value's colour (--ec-compare-at when unset), apart from the offer's struck price; inside a chosen card the
 * card's text on its fill still wins.
 */
export const tokens = {
  "gift-tile-min-width": {
    value: "112px",
    group: "Space",
    description: "Narrowest gift tile column; the grid drops columns rather than go below it, so four tiles go two by two on a phone. A card's floor is --cui-gift-card-min-width.",
  },
} satisfies ComponentTokens;

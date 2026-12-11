import type { ComponentTokens } from "../primitives/tokens";

/** PrizeCards' own measurements. Colors come from the core tokens (muted, selected, positive…). */
export const tokens = {
  "prize-card-min-width": { value: "88px", group: "Space", description: "Narrowest prize card; the deck drops a column rather than go below it." },
  "prize-card-max-width": { value: "200px", group: "Space", description: "Widest prize card; in a wide container the deck stops growing once every column reaches it." },
  "prize-card-ratio": { value: "4 / 5", group: "Space", description: "Aspect ratio of a prize card. A narrow card grows taller than this to keep its picture's shape." },
  "prize-card-media-ratio": { value: "4 / 3", group: "Space", description: "The flattest a prize's picture gets above a caption whose status keeps to one line; a card too narrow to keep it at the card's own ratio grows taller instead." },
  "prize-card-icon-size": { value: "32px", group: "Space", description: "The gift mark on a face-down card." },
} satisfies ComponentTokens;

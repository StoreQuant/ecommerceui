import type { ComponentTokens } from "./tokens";

/** Item's own measurements. Colors come from the core tokens. */
export const tokens = {
  "item-flush-media-size": { value: "80px", group: "Space", description: "Width of the `flush` media well down the start of an item row, and the row's least height, so the well is never shorter than it is wide." },
  "item-actions-width": { value: "116px", group: "Space", description: "Room an item keeps for its control: the width of the actions column of a row whose control has a rating under it, and of a tile's control at its narrowest. A `sm` quantity stepper fits it with − and + at full size. A row too narrow for it gives up to 20px before the actions wrap." },
  "item-tag-size": { value: "var(--cui-text-2xs)", group: "Type", description: "Tag on an item's top edge; the small badge size." },
  "item-tile-padding": { value: "var(--cui-space-3)", group: "Space", description: "Padding of an item tile in a grid group." },
  "item-tile-min": { value: "calc(var(--cui-item-actions-width) + 2 * (var(--cui-item-tile-padding) + var(--cui-border-width)))", group: "Space", description: "Narrowest item tile, 144px: the room for its control and the tile's padding and border. A grid group drops a column below it." },
  "item-tile-title-size": { value: "var(--cui-text-sm)", group: "Type", description: "Product name on an item tile." },
} satisfies ComponentTokens;

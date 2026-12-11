import type { ComponentTokens } from "./tokens";

/**
 * The checkbox card's own look: a compact header, a divided body and quiet tints. Colors are mixed from
 * the core foreground and background where the card sits, so they follow light, dark and a scoped dark band.
 * Read with a fallback and unset by default: --cui-checkbox-card-border, the frame at rest, the rule under its header
 * and the lines between included items (--ec-border); --cui-checkbox-card-soft, the media well in its body (the ink at
 * 4% over the ground).
 */
export const tokens = {
  "checkbox-card-focus-shadow": {
    value: "none",
    group: "Shape",
    description: "A halo around a checkbox card whose control has keyboard focus, added to the shared ring outline. None by default: the ring alone marks focus.",
  },
  "checkbox-card-padding-x": { value: "var(--cui-space-3)", group: "Space", description: "Checkbox card header inline padding." },
  "checkbox-card-padding-y": {
    value: "var(--cui-space-2-5)",
    group: "Space",
    description: "Checkbox card header block padding, at least; the header grows it to stay 44px tall.",
  },
  "checkbox-card-body-padding": { value: "var(--cui-space-3)", group: "Space", description: "Padding of a checkbox card's body, and the block padding of its included items." },
  "checkbox-card-media-size": { value: "80px", group: "Space", description: "Product art in a checkbox card's body." },
  "checkbox-card-item-media-width": { value: "64px", group: "Space", description: "Art of each included item in a checkbox card." },
  "checkbox-card-item-media-height": { value: "48px", group: "Space", description: "Height of each included item's art." },
  "checkbox-card-text-size": { value: "var(--cui-text-xs)", group: "Type", description: "Body copy in a checkbox card: a step under the title, the size of its feature lines." },
  "checkbox-card-feature-size": { value: "var(--cui-text-xs)", group: "Type", description: "Feature lines in a checkbox card's body." },
  "checkbox-card-tag-size": { value: "var(--cui-text-2xs)", group: "Type", description: "Tags in a checkbox card: the small badge recipe on the neutral fill." },
} satisfies ComponentTokens;

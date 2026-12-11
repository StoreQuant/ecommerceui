import type { ComponentTokens } from "./tokens";

/** VariantSwatch's own measurements. Colors, radii and type come from the core tokens. */
export const tokens = {
  "variant-swatch-gap": { value: "var(--cui-space-2)", group: "Space", description: "Space between swatches, and between the label and the swatches. Dots and chips wear a ring outside their body, so they stand 4px further apart and 4px further under the label. Options narrower than a 44px hit area stand further apart still, until each has 44px of its own." },
  "variant-swatch-color-size": { value: "28px", group: "Space", description: "Diameter of a color swatch at the default size (sm); xs is 4px under it, md 4px and lg 8px over it. A dot is a mark, so it stays off the control height map." },
  "variant-swatch-text-height": { value: "calc(var(--cui-control-height) - var(--cui-space-1))", group: "Space", description: "Height and minimum width of a text swatch (S, M, L) at the default size (sm): 44px, the sm step of the control height map. xs is 12px under it (32), md 4px (48) and lg 12px (56) over it." },
  "variant-swatch-text-padding-x": { value: "var(--cui-space-2)", group: "Space", description: "Inline padding of a text swatch: XS to XXL and two-digit sizes still fit the square. The xs size takes 6px at most." },
  "variant-swatch-outline-height": { value: "calc(var(--cui-control-height) - var(--cui-space-1))", group: "Space", description: "Height of an outline swatch at the default size (sm): 44px, on the control height map like a text swatch (xs 32, md 48, lg 56)." },
  "variant-swatch-outline-border-width": { value: "1px", group: "Shape", description: "Border of every bordered swatch (text, outline, image, card, chip) and the edge of a pale dot; a chosen outline swatch thickens it to --cui-selected-width inside the box." },
  "variant-swatch-image-size": { value: "calc(var(--cui-control-height) - var(--cui-space-1))", group: "Space", description: "Side of an image swatch at the default size (sm): 44px, on the control height map like a text swatch (xs 32, md 48, lg 56)." },
  "variant-swatch-ring-offset": { value: "3px", group: "Space", description: "Gap between a chosen color dot and its ring. The ring of a chosen thumbnail or outline box is its own border, with no gap." },
  "variant-swatch-dot-size": { value: "24px", group: "Space", description: "Color dot in a card option." },
  "variant-swatch-chip-dot-size": { value: "20px", group: "Space", description: "Color dot in a chip option." },
  "variant-swatch-card-min-width": { value: "140px", group: "Space", description: "Narrowest a card option gets before the grid drops a column." },
  "variant-swatch-card-radius": { value: "var(--cui-radius-card)", group: "Shape", description: "Corner radius of a card option." },
  "variant-swatch-card-text-size": { value: "var(--cui-text-sm)", group: "Type", description: "Name in a card option." },
  "variant-swatch-description-size": { value: "var(--cui-text-sm)", group: "Type", description: "The line describing the chosen option, under any variant; under cards it sits in a panel." },
  "variant-swatch-on-color": {
    value: "oklch(100% 0 0)",
    group: "Color",
    description: "Text and checks on a product color. Product colors do not change with the theme, so neither does this.",
  },
  "variant-swatch-on-light-color": {
    value: "oklch(17.76% 0 0)",
    group: "Color",
    description: "Text and checks on a pale product color (`light` options).",
  },
} satisfies ComponentTokens;

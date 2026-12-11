import type { ComponentTokens } from "./tokens";

/** VariantSelect's own measurements. Colors, radii and type come from the core tokens. */
export const tokens = {
  "variant-select-border-width": { value: "var(--cui-border-width)", group: "Shape", description: "Frame of the variant select trigger and native select: the shared control border, so a select stands in one frame with the quantity stepper or the outline button beside it. The menu and a color dot keep a hairline, half of it." },
  "variant-select-padding-x": { value: "var(--cui-space-3)", group: "Space", description: "Variant select trigger inline padding." },
  "variant-select-padding-y": { value: "var(--cui-space-2)", group: "Space", description: "Variant select trigger block padding." },
  "variant-select-item-padding": { value: "var(--cui-space-2-5)", group: "Space", description: "Block padding of each option in the variant select menu: a two-line row is 56px, a one-line row the 44px hit area. A row's inline inset follows the trigger's padding, so names line up." },
  "variant-select-menu-padding": { value: "var(--cui-space-1)", group: "Space", description: "Inset between the variant select menu and its options." },
  "variant-select-icon-size": { value: "20px", group: "Space", description: "Variant select chevron, and the column the chosen row's check stands in." },
  "variant-select-swatch-size": { value: "16px", group: "Space", description: "Color dot before an option's name." },
  "variant-select-media-size": { value: "48px", group: "Space", description: "Thumbnail before an option's name." },
  "variant-select-media-size-large": { value: "60px", group: "Space", description: "The `lg` thumbnail, and the one an xl trigger draws; with its inset it makes the 72px control." },
  "variant-select-description-size": { value: "var(--cui-text-xs)", group: "Type", description: "Description and note text in an option." },
  "variant-select-line-height": {
    value: "calc(1em + 6px)",
    group: "Type",
    description: "Line of the trigger's value and of an option's name and price: the type size and 6px, 20px at the default 14px, so every box lands on the 4px grid.",
  },
  "variant-select-description-line-height": {
    value: "calc(1em + 4px)",
    group: "Type",
    description: "Line of a description or a note: the type size and 4px, 16px at the default 12px.",
  },
  "variant-select-z-index": {
    value: "calc(var(--cui-dialog-z-index) + 100)",
    group: "Space",
    description: "Stacking order of the variant select menu: a hundred above the dialog's layer, which a sheet shares, so a select inside one opens over it however high a brand raises `dialog-z-index`.",
  },
  "variant-select-focus-shadow": {
    value: "none",
    group: "Shape",
    description: "Shadow of a variant select trigger while its menu is open. None by default: the frame in the text color marks the open select, as the ring marks a chosen card, and a halo around it would read as a second border. Keyboard focus is the shared ring alone.",
  },
  "variant-select-field-gap": {
    value: "var(--cui-space-1-5)",
    group: "Space",
    description: "Gap between a VariantSelectFieldLabel and its select control.",
  },
  "variant-select-field-label-size": {
    value: "var(--cui-text-xs)",
    group: "Type",
    description: "Text size of a VariantSelectFieldLabel.",
  },
  "variant-select-field-label-case": {
    value: "uppercase",
    group: "Type",
    description: "Letter case of a VariantSelectFieldLabel: `uppercase` or `none`.",
  },
} satisfies ComponentTokens;

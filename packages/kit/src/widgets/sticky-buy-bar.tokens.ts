import type { ComponentTokens } from "../primitives/tokens";

/**
 * StickyBuyBar's own measurements. It is a floating surface, so it is one of the few parts that casts a shadow. Four
 * more are set per bar and unset by default: --cui-sticky-buy-bar-bg (--ec-bg), --cui-sticky-buy-bar-fg (--ec-ink;
 * the description and note take it too, else --ec-ink-muted), --cui-sticky-buy-bar-border (--ec-border) and
 * --cui-sticky-buy-bar-font-family, the bar's own face for its words (the body face, and the UI face for the title);
 * its button keeps the button face.
 */
export const tokens = {
  "sticky-buy-bar-max-width": { value: "1000px", group: "Space", description: "Widest the sticky buy bar's content runs; set it to your page's content width." },
  "sticky-buy-bar-action-width": { value: "320px", group: "Space", description: "Widest the sticky buy bar's button column gets beside a product line." },
  "sticky-buy-bar-action-min-width": {
    value: "240px",
    group: "Space",
    description: "Narrowest the sticky buy bar's button column gets beside a product line; past it the product line shortens with an ellipsis.",
  },
  "sticky-buy-bar-media-size": { value: "48px", group: "Space", description: "The sticky buy bar's product thumbnail; as tall as its default button." },
  "sticky-buy-bar-narrow-below": {
    value: "556px",
    group: "Space",
    description:
      "Bar width under which the product line leaves and the button takes the whole row. The default is the width at which a product line of about 208px fits beside the narrowest button column.",
  },
  "sticky-buy-bar-corner-padding": {
    value: "var(--cui-space-1-5)",
    group: "Space",
    description: "Room between a corner pill's edge and its button (`placement=\"corner-start\" | \"corner-end\"`).",
  },
  "sticky-buy-bar-corner-offset": {
    value: "var(--cui-space-4)",
    group: "Space",
    description: "Distance of a corner pill from the bottom and the side of the screen (`placement=\"corner-start\" | \"corner-end\"`); the bottom never goes under the safe area.",
  },
  "sticky-buy-bar-z-index": { value: "30", group: "Space", description: "Stacking order of the sticky buy bar, above page content and below dialogs." },
  "sticky-buy-bar-shadow": {
    value: "0 -4px 12px -2px oklch(0% 0 0 / 8%)",
    group: "Shape",
    description: "The upward shadow that lifts the sticky buy bar off the page under it.",
    themes: { dark: "0 -4px 12px -2px oklch(0% 0 0 / 40%)" },
  },
} satisfies ComponentTokens;

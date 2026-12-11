import type { ComponentTokens } from "./tokens";

/**
 * Carousel's own measurements. Read with a fallback and unset by default: --cui-carousel-control, the fill of an arrow,
 * the counter or the dots' pill laid over a slide (the page color, 92% opaque, so it follows roles scoped on a band);
 * --cui-carousel-active-slide, the current slide's width (every slide's width); --cui-carousel-inactive-scale;
 * --cui-carousel-control-border, the edge of an arrow (a hairline; the text colour for `look="ring"`);
 * --cui-carousel-control-fg, the arrows' and play button's ink (the text colour), apart from the page's ink;
 * --cui-carousel-dot-active-width and --cui-carousel-dot-radius, the current dot's length and every dot's corners
 * (2.5 dots long, round: set the width to the dot size and the radius to 2px for square dots);
 * --cui-carousel-dot-active-size, the current dot's height, and its width when no active width is set (a larger
 * circle: 12px);
 * --cui-carousel-thumb-opacity, a resting thumbnail's opacity (full); --cui-carousel-thumb-size, a thumbnail's fixed
 * size at every width (the `thumbSize` prop; `perView` across by default);
 * --cui-carousel-thumb-radius, a thumbnail's corners (the image radius); --cui-carousel-thumbs, -md and -lg, the
 * thumbnails across per width (the `perView` prop);
 * --cui-carousel-progress-fill and --cui-carousel-progress-track, the progress bar's passed and coming segments
 * (the text colour and the hairline).
 */
export const tokens = {
  "carousel-gap": { value: "var(--cui-space-3)", group: "Space", description: "Space between slides; the `gap` prop sets it per carousel and per container width." },
  "carousel-control-size": { value: "40px", group: "Space", description: "Side of a round arrow or play button: the arrow tap target, larger than its 16px chevron." },
  "carousel-control-inset": { value: "var(--cui-space-3)", group: "Space", description: "How far overlaid arrows, dots and the counter sit inside the viewport's edges." },
  "carousel-dot-size": { value: "8px", group: "Space", description: "A dot's drawn size. Each dot's button is 24px across, so it stays easy to tap." },
  "carousel-bleed": { value: "0px", group: "Space", description: "Room above and below the slides inside the scrolling row, so a card's shadow or an overhanging badge is not cut; the row gives it back as a negative margin." },
  "carousel-bleed-inline": { value: "0px", group: "Space", description: "Room before and after the slides inside the scrolling row, given back as a negative margin: a few px for a card's offset shadow, or the page gutter so the next card peeks past a contained carousel. The slides rest where they did." },
  "carousel-progress-height": { value: "3px", group: "Space", description: "Height of the progress bar's segments (`CarouselProgress`)." },
  "carousel-thumb-gap": { value: "var(--cui-space-2)", group: "Space", description: "Space between thumbnails." },
} satisfies ComponentTokens;

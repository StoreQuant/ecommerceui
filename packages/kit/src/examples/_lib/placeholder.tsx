import type { CSSProperties } from "react";

/**
 * The one stand-in for product imagery in examples: the canonical ratio-locked neutral placeholder files a host serves
 * from `/placeholders/` (`apps/web/public/placeholders/` here). Nothing pretends to be a product; a storefront swaps
 * `src` for its own photography and the markup stays as it is.
 */
export type PlaceholderRatio =
  | "square-1x1"
  | "portrait-4x5"
  | "portrait-9x16"
  | "landscape-4x3"
  | "landscape-3x2"
  | "wide-16x9";

export const placeholderSrc = (ratio: PlaceholderRatio = "square-1x1") => `/placeholders/${ratio}.svg`;

/** A loaded photo for the image examples (fade, swap, ratios): the 3:2 placeholder, so a square frame crops it. */
export const SAMPLE_PHOTO = placeholderSrc("landscape-3x2");

/**
 * Fills whatever frame holds it (a media slot, a dialog's media, a tile) and takes the frame's corners. The frame is a
 * box with no size of its own, so it stretches to the slot and never spills out of one that is wider than tall; the
 * image covers that box from its centre, which keeps the mark in view at any shape. `style` is the frame's.
 */
export function Placeholder({ ratio = "square-1x1", style }: { ratio?: PlaceholderRatio; style?: CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      data-placeholder=""
      style={{
        position: "relative",
        display: "grid",
        placeSelf: "stretch",
        inlineSize: "100%",
        blockSize: "100%",
        minBlockSize: "inherit",
        overflow: "hidden",
        borderRadius: "inherit",
        ...style,
      }}
    >
      <img
        src={placeholderSrc(ratio)}
        alt=""
        draggable={false}
        style={{ position: "absolute", inset: 0, inlineSize: "100%", blockSize: "100%", objectFit: "cover" }}
      />
    </span>
  );
}

const ICON_SIZES = { sm: 32, md: 48, lg: 64, xl: 80 } as const;
const RADII = { sm: "var(--cui-radius-sm)", md: "var(--cui-radius-image)", lg: "var(--cui-radius-card)", full: "var(--cui-radius-full)" } as const;

/** The same placeholder as a fixed square, for a row that has no media frame of its own. */
export function IconPlaceholder({
  size = "lg",
  radius = "md",
  style,
}: {
  size?: keyof typeof ICON_SIZES;
  radius?: keyof typeof RADII;
  style?: CSSProperties;
}) {
  return (
    <Placeholder
      style={{ inlineSize: ICON_SIZES[size], blockSize: ICON_SIZES[size], flex: "none", borderRadius: RADII[radius], ...style }}
    />
  );
}

"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CommerceScope } from "./_lib/scope";
import "./rating.css";

export type RatingProps = ComponentProps<"span"> & {
  /** The full reading for screen readers, such as "Rated 4.8 out of 5 from 8,242 reviews". */
  label: string;
  /**
   * The review count after the score, such as "(8,242)". Where the rating is wider than its column the count leaves
   * whole and the score stays, so a shopper never reads a count cut mid-figure as a smaller number.
   */
  count?: ReactNode | undefined;
  /**
   * Draw five stars for this score, 0 to 5, instead of the single star. The last star fills as far as the score
   * reaches, to the tenth: 4.7 fills seven tenths of the fifth star's shape. The score is the host's; this only draws it.
   */
  stars?: number | undefined;
  /** `sm` 12px stars, `md` 16px, `lg` 24px stars with body-size text, for a rating that leads a hero or a review summary. */
  size?: "sm" | "md" | "lg" | undefined;
};

const STAR =
  "M10.79 3.21c.45-1.08 1.97-1.08 2.42 0l2.08 5.01 5.41.43c1.16.09 1.64 1.55.75 2.3l-4.12 3.53 1.26 5.28c.27 1.13-.97 2.03-1.96 1.42L12 18.35l-4.63 2.83c-.99.61-2.23-.29-1.96-1.42l1.26-5.28-4.12-3.53c-.89-.75-.41-2.21.75-2.3l5.41-.43 2.08-5.01Z";

function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d={STAR} />
    </svg>
  );
}

const FIVE = [0, 1, 2, 3, 4];

/** The star's shape spans x 2.2 to 21.8 of its 24px box: a part star is measured across the shape, not the box. */
const STAR_START = 2.2 / 24;
const STAR_SPAN = 19.6 / 24;

/**
 * How far across the five stars to fill, in percent: whole stars, then the score's tenth across the next star's
 * shape. A score that is not a number fills none: it must never read as five.
 */
function ratingFill(stars: number): number {
  if (!Number.isFinite(stars)) return 0;
  const score = Math.min(5, Math.max(0, Math.round(stars * 10) / 10));
  const whole = Math.floor(score);
  const part = score - whole;
  return (whole + (part > 0 ? STAR_START + part * STAR_SPAN : 0)) * 20;
}

const shown = (node: ReactNode) => node !== undefined && node !== null;

/**
 * A star and a short, formatted rating: “4.8 (8,242)”, or five stars drawn for `stars` with the text after them.
 * The star and the score are one group that always shows; a `count` follows it and leaves whole when the column is
 * too narrow for both. The visible text is hidden from screen readers, which hear `label` instead. It shows what the
 * caller passes and computes nothing.
 */
export function Rating({ label, count, stars, size = "md", className, children, ...props }: RatingProps) {
  return (
    <CommerceScope as="span">
      <span data-slot="rating" part="rating" data-size={size} className={className} {...props}>
      <span data-slot="rating-score" part="rating-score">
        {stars === undefined ? (
          <Star />
        ) : (
          <span
            data-slot="rating-stars" part="rating-stars"
            aria-hidden="true"
            style={{ "--_cui-rating-fill": `${Number(ratingFill(stars).toFixed(2))}%` } as CSSProperties}
          >
            <span data-slot="rating-stars-track" part="rating-stars-track">
              {FIVE.map((star) => (
                <Star key={star} />
              ))}
            </span>
            <span data-slot="rating-stars-fill" part="rating-stars-fill">
              {FIVE.map((star) => (
                <Star key={star} />
              ))}
            </span>
          </span>
        )}
        {shown(children) ? (
          <span data-slot="rating-text" part="rating-text" aria-hidden="true">
            {children}
          </span>
        ) : null}
      </span>
      {shown(count) ? (
        <span data-slot="rating-count" part="rating-count" aria-hidden="true">
          {count}
        </span>
      ) : null}
      <span className="cui-sr-only">{label}</span>
    </span>
    </CommerceScope>
  );
}

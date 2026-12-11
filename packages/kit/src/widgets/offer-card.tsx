"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";
import { CommerceScope } from "../primitives/_lib/scope";
import "./offer-card.css";

/* ---------------------------------------------------------------------------------------------
 * OfferCard: one offer, closed in a single card at the end of an article or a landing page. From
 * the top: a ribbon on the edge, the product shot, a perk line, the deal as a heading with its
 * discount in the sale color, then the buy cluster: the button with its guarantee, deadline and
 * terms tight against it. Every part is optional and renders in the order written. It composes
 * the library's own parts for the rest: `Button`, `Rating`, `IncludedList`, `Countdown`, `Price`.
 * The deal, the deadline and the stock claim are the host's; nothing here computes them.
 * ------------------------------------------------------------------------------------------- */

export type OfferCardProps = ComponentProps<"div"> & {
  /** `stacked` puts the shot above the copy; `split` puts them side by side once the card is `--cui-offer-card-split-from` wide inside its border. */
  layout?: "stacked" | "split" | undefined;
  /** `outline` is a bordered card, `featured` borders it in the selected color, `muted` is a quiet panel without a border. */
  variant?: "outline" | "featured" | "muted" | undefined;
  /** How the copy is set. Defaults to `center` when stacked and `start` when split. */
  align?: "start" | "center" | undefined;
  /** Split: the side the shot takes beside the copy, whichever is written first. Stacked, the written order holds, so a shot written first sits on top of a phone card and at the `end` of a wide one. */
  mediaSide?: "start" | "end" | undefined;
  /** Split: the copy's width to the shot's. `5:4` gives the copy the wider half; `3:2` gives the shot 40%. */
  split?: "1:1" | "5:4" | "3:2" | undefined;
  /** `ink` sets the perk and guarantee lines in the text color instead of the positive role. */
  tone?: "default" | "ink" | undefined;
};

export function OfferCard({ layout = "stacked", variant = "outline", align, mediaSide, split, tone, className, ...props }: OfferCardProps) {
  return (
    <CommerceScope>
      <div
        data-slot="offer-card" part="offer-card"
        data-layout={layout}
        data-variant={variant}
        data-align={align ?? (layout === "split" ? "start" : "center")}
        data-media-side={layout === "split" ? mediaSide : undefined}
        data-split={layout === "split" && split !== "1:1" ? split : undefined}
        data-tone={tone === "ink" ? tone : undefined}
        className={className}
        {...props}
      />
    </CommerceScope>
  );
}

export type OfferCardRibbonProps = ComponentProps<"span"> & {
  /** The badge's roles: `accent` is a highlight (“Most popular”, “Reader offer”), `sale` is for a discount only (“Save 33%”), `urgency` for a deadline or scarcity (“Today only”). */
  variant?: "accent" | "sale" | "urgency" | undefined;
  /** `lg` sets the label in 14px type with more padding, for a ribbon that leads the card; `xl` in 18px type. Corners and weight are `--cui-offer-card-ribbon-radius` and `--cui-offer-card-ribbon-weight`. */
  size?: "md" | "lg" | "xl" | undefined;
};

/** A label centered on the card's top edge: “Most popular”, “Save 33%”, “Today only”. One short line. */
export function OfferCardRibbon({ variant = "accent", size = "md", className, ...props }: OfferCardRibbonProps) {
  return (
    <span
      data-slot="offer-card-ribbon"
      part="offer-card-ribbon"
      data-variant={variant}
      data-size={size === "md" ? undefined : size}
      className={className}
      {...props}
    />
  );
}

export type OfferCardRatio = "16:9" | "4:3" | "1:1" | "4:5";

export type OfferCardMediaProps = ComponentProps<"div"> & {
  /**
   * The frame's shape, width by height. Default 16:9 stacked; in a split card a set ratio is kept and centered instead
   * of taking the copy's height. `{ stacked, split }` gives a split card one shape while it stacks and another beside the copy.
   */
  ratio?: OfferCardRatio | { stacked?: OfferCardRatio | undefined; split?: OfferCardRatio | undefined } | undefined;
  /** No inset: the shot runs to the card's edges and takes its outer corners. */
  flush?: boolean | undefined;
};

const MEDIA_RATIOS = { "16:9": "wide", "4:3": "landscape", "1:1": "square", "4:5": "portrait" } as const;

/** The product shot: an `img`, a `picture` or a `video`. Give the image an `alt` that says what is in the offer; the frame crops any shape to fill. */
export function OfferCardMedia({ ratio, flush, className, ...props }: OfferCardMediaProps) {
  const perLayout = typeof ratio === "object" ? ratio : undefined;
  return (
    <div
      data-slot="offer-card-media"
      part="offer-card-media"
      data-ratio={typeof ratio === "string" ? MEDIA_RATIOS[ratio] : undefined}
      data-ratio-stacked={perLayout?.stacked ? MEDIA_RATIOS[perLayout.stacked] : undefined}
      data-ratio-split={perLayout?.split ? MEDIA_RATIOS[perLayout.split] : undefined}
      data-flush={flush || undefined}
      className={className}
      {...props}
    />
  );
}

/** The copy column: everything except the ribbon and the shot. Write it before the shot or after it. */
export function OfferCardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="offer-card-content" part="offer-card-content" className={className} {...props} />;
}

/** What comes with the order, in the positive color: “Free tumbler with your first bag”. */
export function OfferCardPerk({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="offer-card-perk" part="offer-card-perk" className={className} {...props} />;
}

export type OfferCardTitleProps = useRender.ComponentProps<"h3">;

/** The deal, as a heading (`h3`; pass `render={<h2 />}` for another level). Put the figure in an `OfferCardDiscount`. */
export function OfferCardTitle({ className, render, ...props }: OfferCardTitleProps) {
  return useRender({
    defaultTagName: "h3",
    render,
    props: mergeProps<"h3">({ className, "data-slot": "offer-card-title", part: "offer-card-title" } as object, props),
  });
}

/** The discount inside the title, in the sale color: “50% off”. */
export function OfferCardDiscount({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="offer-card-discount" part="offer-card-discount" className={className} {...props} />;
}

/** A sentence under the deal. */
export function OfferCardDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="offer-card-description" part="offer-card-description" className={className} {...props} />;
}

/** The buy cluster: the `Button`, then `OfferCardGuarantee`, `OfferCardDeadline` and `OfferCardTerms`, kept tight to it. */
export function OfferCardActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="offer-card-actions" part="offer-card-actions" className={className} {...props} />;
}

/** The risk reversal, right under the button: “30-day money-back guarantee”. */
export function OfferCardGuarantee({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="offer-card-guarantee" part="offer-card-guarantee" className={className} {...props} />;
}

/** When the offer ends. A `strong` or a `Countdown` inside takes the urgency color; a boxed `CountdownClock` sets its figures on the urgency tint. */
export function OfferCardDeadline({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="offer-card-deadline" part="offer-card-deadline" className={className} {...props} />;
}

export type OfferCardTermsProps = ComponentProps<"ul"> & {
  /** `plain`: a hairline row on the card's ground, ink labels and `strong` values in the alert ink, instead of the dashed urgency strip. */
  variant?: "strip" | "plain" | undefined;
};

/** A dashed strip of short terms: stock, shipping. Each is an `OfferCardTerm`. */
export function OfferCardTerms({ variant = "strip", className, ...props }: OfferCardTermsProps) {
  // Safari drops list semantics from a list without markers; the role keeps it a list.
  return <ul role="list" data-slot="offer-card-terms" part="offer-card-terms" data-variant={variant === "strip" ? undefined : variant} className={className} {...props} />;
}

/** One term: “Free shipping”. A `strong` inside takes the urgency color: “Sell-out risk: <strong>High</strong>”. */
export function OfferCardTerm({ className, ...props }: ComponentProps<"li">) {
  return <li data-slot="offer-card-term" part="offer-card-term" className={className} {...props} />;
}

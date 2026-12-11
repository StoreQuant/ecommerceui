"use client";

import type { ComponentProps } from "react";
import { CompareAtText } from "./_lib/compare-at";
import { CommerceScope } from "./_lib/scope";
import "./price-breakdown.css";

/**
 * The savings math written out: each figure under its label, such as offer price, original price and
 * amount saved. Values arrive formatted; nothing here computes them. In a narrow container the figures stack.
 */
export type PriceBreakdownProps = ComponentProps<"div"> & {
  /** `callout` boxes the figures under a tab; `row` sets them on a rule with an aside at the end. */
  variant?: "callout" | "row" | undefined;
};
export function PriceBreakdown({ variant = "callout", className, ...props }: PriceBreakdownProps) {
  return (
    <CommerceScope>
      <div data-slot="price-breakdown" part="price-breakdown" data-variant={variant} className={className} {...props} />
    </CommerceScope>
  );
}

/** The tab above a callout, such as “Save 69% + free shipping”. A long one wraps inside the box's corners. */
export function PriceBreakdownTab({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="price-breakdown-tab" part="price-breakdown-tab" className={className} {...props} />;
}

/** The figures, in the order written. */
export function PriceBreakdownList({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="price-breakdown-list" part="price-breakdown-list" className={className} {...props} />;
}

/** One figure: a label over a value. */
export function PriceBreakdownItem({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="price-breakdown-item" part="price-breakdown-item" className={className} {...props} />;
}

/** What the figure is, such as “Original price”. It is read before the value, so it names the value for a screen reader too. */
export function PriceBreakdownLabel({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="price-breakdown-label" part="price-breakdown-label" className={className} {...props} />;
}

export type PriceBreakdownValueProps = ComponentProps<"span"> & {
  /** Strikes the value through. The label above already says what the value is, so nothing more is announced. */
  compare?: boolean | undefined;
  /** With `compare`: hidden words read before the value, for a label that does not say it is the price before the offer. */
  compareLabel?: string | undefined;
  /** `sale` sets the value in the savings color, for the amount saved. A struck value keeps its own color. */
  tone?: "default" | "sale" | undefined;
};
export function PriceBreakdownValue({ compare, compareLabel, tone = "default", className, children, ...props }: PriceBreakdownValueProps) {
  // A struck value under “Original price” would be announced as “Original price Original price $409.95” with the
  // shared default, so the hidden words are written only when asked for.
  const struck = compareLabel ? <CompareAtText label={compareLabel}>{children}</CompareAtText> : <s>{children}</s>;
  return (
    <span data-slot="price-breakdown-value" part="price-breakdown-value" data-compare={compare || undefined} data-tone={tone} className={className} {...props}>
      {compare ? struck : children}
    </span>
  );
}

/** A rule between two figures; it turns horizontal when the figures stack. */
export function PriceBreakdownDivider({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="price-breakdown-divider" part="price-breakdown-divider" aria-hidden="true" className={className} {...props} />;
}

/**
 * The end of a `row`: a note over a chip, on the end edge. When the figures and the aside do not fit one line, or the
 * container is narrow, it takes the line under the figures, the note at its start and the chip at its end.
 */
export function PriceBreakdownAside({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="price-breakdown-aside" part="price-breakdown-aside" className={className} {...props} />;
}

/** The saving in one bold line, such as “You save $301.98”, in the savings color. */
export function PriceBreakdownNote({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="price-breakdown-note" part="price-breakdown-note" className={className} {...props} />;
}

/** A short flag on a neutral badge, such as “Sell-out risk: high”; `<strong>` inside takes the urgency color. */
export function PriceBreakdownChip({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="price-breakdown-chip" part="price-breakdown-chip" className={className} {...props} />;
}

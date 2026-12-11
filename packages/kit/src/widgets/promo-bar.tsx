"use client";

import type { ComponentProps } from "react";
import { CloseIcon } from "../primitives/_lib/icons";
import { CommerceScope } from "../primitives/_lib/scope";
import { useControllableState } from "../primitives/_lib/utils";
import "./promo-bar.css";

/* ---------------------------------------------------------------------------------------------
 * PromoBar: the sale strip across the top of a page. One or two lines of copy, then how long the
 * offer lasts: a `PromoBarDeadline` in words, or a `Countdown`. The host decides the sale and
 * its end; this only says them, so the host closes the bar or changes its copy in the countdown's
 * `onExpire`. `PromoBarAction` links to the offer and `PromoBarClose` lets the shopper put it away.
 * ------------------------------------------------------------------------------------------- */

export type PromoBarProps = ComponentProps<"div"> & {
  /**
   * `sale` is the discount fill, `tint` its quiet surface, `inverse` the inverse strip (dark on a light page, light
   * on a dark one) for news that is not a discount.
   */
  variant?: "sale" | "tint" | "inverse" | undefined;
  /**
   * Holds the top of the scroller while the content after the bar scrolls under it. The bar sticks inside its parent,
   * so render it in the element that holds the page's content. A `CommerceRoot` that holds only the bar sticks with it.
   */
  sticky?: boolean | undefined;
  /**
   * Where a `Countdown` sits on a bar narrower than 448px: `stacked` (default) gives it a row of its own; `inline`
   * leaves it beside the copy, for a short title and a small clock that fit one row.
   */
  countdown?: "stacked" | "inline" | undefined;
  /** Shown, controlled. A closed bar renders nothing. */
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  /** Called with `false` when `PromoBarClose` is pressed; remember it here so the bar stays away. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** The region's name for assistive technology. */
  "aria-label"?: string | undefined;
};

export function PromoBar({
  variant = "sale",
  sticky,
  countdown,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  "aria-label": ariaLabel = "Promotion",
  className,
  onClick,
  ...props
}: PromoBarProps) {
  const [open, setOpen] = useControllableState<boolean>({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  if (!open) return null;
  return (
    <CommerceScope>
      <div
        role="region"
        aria-label={ariaLabel}
        data-slot="promo-bar" part="promo-bar"
        data-variant={variant}
        data-sticky={sticky || undefined}
        data-countdown={countdown === "inline" ? "inline" : undefined}
        className={className}
        onClick={(event) => {
          onClick?.(event);
          // The close button is a part anywhere inside; its press reaches the bar here.
          if (!event.defaultPrevented && (event.target as Element).closest?.("[data-slot=promo-bar-close]")) setOpen(false);
        }}
        {...props}
      />
    </CommerceScope>
  );
}

/** The copy: a `PromoBarTitle`, and a `PromoBarDescription` under it. */
export function PromoBarContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="promo-bar-content" part="promo-bar-content" className={className} {...props} />;
}

/** The offer in a few words: “Fall sale: 30% off everything”. */
export function PromoBarTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="promo-bar-title" part="promo-bar-title" className={className} {...props} />;
}

/** A second, lighter line: “Free shipping on orders over $50”. */
export function PromoBarDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="promo-bar-description" part="promo-bar-description" className={className} {...props} />;
}

/** When the offer ends, in words: “Ends Sunday at midnight”. Use a `Countdown` instead for a running clock. */
export function PromoBarDeadline({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="promo-bar-deadline" part="promo-bar-deadline" className={className} {...props} />;
}

/**
 * The link to what the bar announces: “Shop the sale”. An anchor in the bar's own text color, so it reads on the
 * sale fill, the tint and the inverse strip alike. Give it the `href` of the collection or the offer's page.
 */
export function PromoBarAction({ className, ...props }: ComponentProps<"a">) {
  return <a data-slot="promo-bar-action" part="promo-bar-action" className={className} {...props} />;
}

export type PromoBarCloseProps =Omit<ComponentProps<"button">, "children"> & {
  /** The button's name for assistive technology. */
  "aria-label"?: string | undefined;
};

/** Puts the bar away. A 44px target at the bar's end edge. */
export function PromoBarClose({ "aria-label": ariaLabel = "Dismiss promotion", className, type = "button", ...props }: PromoBarCloseProps) {
  return (
    <button type={type} aria-label={ariaLabel} data-slot="promo-bar-close" part="promo-bar-close" className={className} {...props}>
      <CloseIcon />
    </button>
  );
}

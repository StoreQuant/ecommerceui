"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Meter } from "@base-ui/react/meter";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";
import { fillStyle, trackFraction } from "./_lib/progress";
import { CommerceScope } from "./_lib/scope";
import "./free-shipping-progress.css";

/* ---------------------------------------------------------------------------------------------
 * FreeShippingProgress: how close the cart is to free shipping. The caller owns the threshold,
 * the amounts and the copy; this only shows them. Three looks share the parts:
 *   banner  a quiet strip with an icon and one line (“Free shipping on orders $75+”)
 *   card    a tinted panel with a title, a meter and a message
 *   status  a dashed line, grey until the cart qualifies
 * `unlocked` is the one state: the banner and the status line take the positive surface, and the icon and the
 * message read in the positive text color on all three.
 * The meter is Base UI Meter (role="meter" with aria-valuenow), and the message is a polite live
 * region, so a screen reader hears the new amount when the cart changes.
 * ------------------------------------------------------------------------------------------- */

export type FreeShippingProgressProps = ComponentProps<"div"> & {
  variant?: "banner" | "card" | "status" | undefined;
  /** The cart qualifies: the banner and the status line take the positive surface, the icon and the message the positive text color, and the meter's fill the positive fill. */
  unlocked?: boolean | undefined;
};

export function FreeShippingProgress({ variant = "banner", unlocked, className, ...props }: FreeShippingProgressProps) {
  return (
    <CommerceScope>
      <div
        data-slot="free-shipping-progress" part="free-shipping-progress"
        data-variant={variant}
        data-unlocked={unlocked ? "" : undefined}
        className={className}
        {...props}
      />
    </CommerceScope>
  );
}

/** A delivery truck by default; pass your own icon or image as children. Decorative. */
export function FreeShippingProgressIcon({ className, children, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="free-shipping-progress-icon" part="free-shipping-progress-icon" aria-hidden="true" className={className} {...props}>
      {children ?? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {/* The body line stops at each wheel, so the truck reads on any surface without a fill behind it. */}
          <path d="M5.31 15.25H2.75v-9.5h10.5v9.5M8.19 15.25h7.62M13.25 8.75h4.1l3.9 3.6v2.9h-2.56" />
          <circle cx="6.75" cy="16.25" r="1.75" />
          <circle cx="17.25" cy="16.25" r="1.75" />
        </svg>
      )}
    </span>
  );
}

export type FreeShippingProgressTitleProps = useRender.ComponentProps<"div">;

/**
 * The heading of a card: “Free shipping”. A `div` by default, since the heading level is the page's to decide:
 * pass `render={<h3 />}` (or the level your outline needs) so the card can be reached by heading.
 */
export function FreeShippingProgressTitle({ className, render, ...props }: FreeShippingProgressTitleProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">({ className, "data-slot": "free-shipping-progress-title", part: "free-shipping-progress-title" } as object, props),
  });
}

export type FreeShippingProgressMeterProps = Omit<ComponentProps<typeof Meter.Root>, "children"> & {
  /** Accessible name of the meter. */
  "aria-label"?: string | undefined;
};

/**
 * How far along the cart is. `value` between `min` (0) and `max` (100 by default): pass the cart
 * subtotal and the threshold directly if you prefer, and describe it with `getAriaValueText`
 * (“$27.25 of $80”).
 */
export function FreeShippingProgressMeter({
  value,
  min = 0,
  max = 100,
  className,
  "aria-label": ariaLabel = "Progress to free shipping",
  ...props
}: FreeShippingProgressMeterProps) {
  return (
    <Meter.Root
      data-slot="free-shipping-progress-meter" part="free-shipping-progress-meter"
      value={value}
      min={min}
      max={max}
      aria-label={ariaLabel}
      className={className}
      {...props}
    >
      <Meter.Track data-slot="free-shipping-progress-track" part="free-shipping-progress-track">
        <Meter.Indicator
          data-slot="free-shipping-progress-fill" part="free-shipping-progress-fill"
          style={{ width: "100%", ...fillStyle(trackFraction(value, [min, max])) }}
        />
      </Meter.Track>
    </Meter.Root>
  );
}

/** What is left to spend, or that shipping is free. A polite live region. */
export function FreeShippingProgressMessage({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="free-shipping-progress-message" part="free-shipping-progress-message"
      role="status"
      className={className}
      {...props}
    />
  );
}

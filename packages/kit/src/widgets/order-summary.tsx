"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { CheckIcon } from "../primitives/_lib/icons";
import { CommerceScope } from "../primitives/_lib/scope";
import "./order-summary.css";

/* ---------------------------------------------------------------------------------------------
 * OrderSummary: what the order holds and what it costs, line by line down to the total. Every
 * figure arrives formatted from the host; nothing here adds anything up. Lines, sections and
 * disclosures are separated by one rule each; rows of subtotals and the total carry their own.
 * ------------------------------------------------------------------------------------------- */

export type OrderSummaryProps = ComponentProps<"div"> & {
  /** `card` draws a border around the summary. */
  variant?: "plain" | "card" | undefined;
};
export function OrderSummary({ variant = "plain", className, ...props }: OrderSummaryProps) {
  return (
    <CommerceScope>
      <div data-slot="order-summary" part="order-summary" data-variant={variant} className={className} {...props} />
    </CommerceScope>
  );
}

export type OrderSummaryHeaderProps = useRender.ComponentProps<"div">;

/**
 * The title line, such as “Your cart (3 items)”. A `div` by default, since the heading level is the page's to decide:
 * pass `render={<h2 />}` (or the level your outline needs) so the summary can be reached by heading.
 */
export function OrderSummaryHeader({ className, render, ...props }: OrderSummaryHeaderProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">({ className, "data-slot": "order-summary-header", part: "order-summary-header" } as object, props),
  });
}

/** One thing in the order: optional media, then its content. */
export function OrderSummaryLine({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-line" part="order-summary-line" className={className} {...props} />;
}

export type OrderSummaryMediaProps = ComponentProps<"div"> & {
  /** Shown as a count on the corner when above 1. */
  quantity?: number | undefined;
  /** Read before the count by screen readers. */
  quantityLabel?: string | undefined;
};

/** A thumbnail for a line. The image inside is decorative; the count on its corner is announced. */
export function OrderSummaryMedia({ quantity, quantityLabel = "Quantity", className, children, ...props }: OrderSummaryMediaProps) {
  return (
    <div data-slot="order-summary-media" part="order-summary-media" className={className} {...props}>
      <span data-slot="order-summary-media-frame" part="order-summary-media-frame" aria-hidden="true">
        {children}
      </span>
      {quantity !== undefined && quantity > 1 ? (
        <span data-slot="order-summary-quantity" part="order-summary-quantity">
          <span className="cui-sr-only">{quantityLabel} </span>
          {quantity}
        </span>
      ) : null}
    </div>
  );
}

/** Title and description on the left, prices on the right, level with the title; the prices stack before the words wrap. */
export function OrderSummaryContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-content" part="order-summary-content" className={className} {...props} />;
}

export function OrderSummaryTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-title" part="order-summary-title" className={className} {...props} />;
}

export function OrderSummaryDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-description" part="order-summary-description" className={className} {...props} />;
}

/** The figures for a line or the total: `PriceCompare`, `PriceAmount` and `PriceBadge`, in the order written. */
export function OrderSummaryPrices({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-prices" part="order-summary-prices" className={className} {...props} />;
}

/** A group of lines under a small heading, such as what a first order includes. */
export function OrderSummarySection({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-section" part="order-summary-section" className={className} {...props} />;
}

export function OrderSummarySectionTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-section-title" part="order-summary-section-title" className={className} {...props} />;
}

/** A quiet label and value, such as Subtotal or Shipping: write the label, then the value. */
export function OrderSummaryRow({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-row" part="order-summary-row" className={className} {...props} />;
}

/** The last line: a label, then `OrderSummaryPrices`. */
export function OrderSummaryTotal({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="order-summary-total" part="order-summary-total" className={className} {...props} />;
}

export type OrderSummaryDisclosureProps = ComponentProps<typeof Collapsible.Root>;

/*
 * A disabled disclosure stays reachable by keyboard and is announced as unavailable; it only stops opening and closing.
 * Base UI gives a disabled trigger the native `disabled` attribute, which takes it out of the tab order, so the state
 * is held here and the trigger declines the click instead.
 */
const DisclosureDisabled = createContext(false);

/** Contents the shopper can open, such as what a box includes. Base UI Collapsible: `open`, `defaultOpen`, `onOpenChange`, `disabled`. */
export function OrderSummaryDisclosure({ className, disabled = false, ...props }: OrderSummaryDisclosureProps) {
  return (
    <DisclosureDisabled.Provider value={disabled}>
      <Collapsible.Root
        data-slot="order-summary-disclosure" part="order-summary-disclosure"
        data-disabled={disabled ? "" : undefined}
        className={className}
        {...props}
      />
    </DisclosureDisabled.Provider>
  );
}

export type OrderSummaryDisclosureTriggerProps = ComponentProps<typeof Collapsible.Trigger> & {
  /** Replaces the chevron. */
  icon?: ReactNode;
};

/** The button that opens and closes the contents; a chevron at the end edge turns when it is open. */
export function OrderSummaryDisclosureTrigger({ icon, className, children, disabled: ownDisabled, onClick, ...props }: OrderSummaryDisclosureTriggerProps) {
  const disabled = useContext(DisclosureDisabled) || !!ownDisabled;
  return (
    <Collapsible.Trigger
      data-slot="order-summary-disclosure-trigger" part="order-summary-disclosure-trigger"
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "" : undefined}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (disabled) event.preventBaseUIHandler();
      }}
      {...props}
    >
      <span data-slot="order-summary-disclosure-label" part="order-summary-disclosure-label">{children}</span>
      {icon ?? (
        <svg data-slot="order-summary-disclosure-icon" part="order-summary-disclosure-icon" viewBox="2 0 12 16" fill="none" aria-hidden="true">
          <path d="m2.75 5.5 5.25 5.25 5.25-5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Collapsible.Trigger>
  );
}

export function OrderSummaryDisclosurePanel({ className, ...props }: ComponentProps<typeof Collapsible.Panel>) {
  return (
    <Collapsible.Panel
      data-slot="order-summary-disclosure-panel" part="order-summary-disclosure-panel"
      className={className}
      {...props}
    />
  );
}

/** A checked list: what a box includes, or the perks of an order. */
export function OrderSummaryList({ className, ...props }: ComponentProps<"ul">) {
  // `list-style: none` drops the list role in Safari, so it is said outright.
  return <ul role="list" data-slot="order-summary-list" part="order-summary-list" className={className} {...props} />;
}

export function OrderSummaryListItem({ className, children, ...props }: ComponentProps<"li">) {
  return (
    <li data-slot="order-summary-list-item" part="order-summary-list-item" className={className} {...props}>
      <CheckIcon data-slot="order-summary-list-icon" part="order-summary-list-icon" weight={1.5} />
      <span data-slot="order-summary-list-text" part="order-summary-list-text">{children}</span>
    </li>
  );
}

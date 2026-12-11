"use client";

import { useRef, type ComponentProps, type ReactNode } from "react";
import { useOnChange } from "./_lib/changes";
import { motionAllowed, motionMs, popIn } from "./_lib/motion";
import { CompareAtText } from "./_lib/compare-at";
import { CommerceScope } from "./_lib/scope";
import "./price.css";

/**
 * Formatted money, arranged. Values are strings the caller formats; nothing here computes a
 * price, a discount or a currency. Parts render in the order they are written.
 */
export type PriceProps = ComponentProps<"div"> & {
  /**
   * `compact` sits inside a card: the original price and a label one step smaller than the amount. `display` is a
   * price block on its own: both at the amount's size.
   */
  variant?: "compact" | "display" | undefined;
  /** `stacked` puts each part on its own line; a `PriceGroup` keeps some of them on one. */
  layout?: "inline" | "stacked" | undefined;
  /** `between` pushes the first and last parts to the two ends of the line. */
  align?: "start" | "center" | "end" | "between" | undefined;
  /**
   * Size of the amount: 12, 14, 16 or 20px. The original price, a label and a suffix follow it; badges, the unit and
   * notes keep their own. `xs` is for a small per-unit price, such as "$23.95/each" under a card's title.
   */
  size?: "xs" | "sm" | "md" | "lg" | undefined;
  /** Aligns figures in equal-width columns (`tabular-nums`) for stacked price rails and total rows. */
  tabular?: boolean | undefined;
};
export function Price({ variant = "compact", layout = "inline", align = "start", size = "md", tabular, className, ...props }: PriceProps) {
  return (
    <CommerceScope>
      <div
        data-slot="price" part="price"
        data-variant={variant}
        data-layout={layout}
        data-align={align}
        data-size={size}
        data-tabular={tabular || undefined}
        className={className}
        {...props}
      />
    </CommerceScope>
  );
}

export type PriceAmountProps = ComponentProps<"span"> & {
  /** `sale` sets the amount in the sale text color. */
  tone?: "default" | "sale" | undefined;
  /** Semibold when not set; `bold` for a heavier amount beside a label or an original price, `normal` for a quiet per-unit price. */
  weight?: "normal" | "semibold" | "bold" | undefined;
};

/** The price the shopper pays. */
export function PriceAmount({ tone = "default", weight, className, ...props }: PriceAmountProps) {
  return <span data-slot="price-amount" part="price-amount" data-tone={tone} data-weight={weight} className={className} {...props} />;
}

/** A unit written inside the amount in smaller type, such as “/bag” in “$24.95/bag”. */
export function PriceSuffix({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="price-suffix" part="price-suffix" className={className} {...props} />;
}

export type PriceLabelProps = ComponentProps<"span"> & {
  /**
   * `muted` for quiet words beside the amounts (“Only”); `strong` for a message that closes the price story
   * (“You’re saving 59%”, “Total:”). A `<strong>` inside sets its figure in bold.
   */
  emphasis?: "muted" | "strong" | undefined;
};

/** Words beside the amounts, such as “Only”, “Total:” or “You’re saving 64%”. */
export function PriceLabel({ emphasis = "muted", className, ...props }: PriceLabelProps) {
  return <span data-slot="price-label" part="price-label" data-emphasis={emphasis} className={className} {...props} />;
}

/** Keeps parts together on one side of the line, for example with `align="between"`. */
export function PriceGroup({ className, ...props }: ComponentProps<"span">) {
  return (
    <CommerceScope as="span">
      <span data-slot="price-group" part="price-group" className={className} {...props} />
    </CommerceScope>
  );
}

/** The original price, struck through and announced as such. */
export function PriceCompare({
  className,
  children,
  label,
  ...props
}: ComponentProps<"span"> & {
  /** Announced before the value. Default “Original price”. */
  label?: string | undefined;
}) {
  return (
    <span data-slot="price-compare" part="price-compare" className={className} {...props}>
      <CompareAtText label={label}>{children}</CompareAtText>
    </span>
  );
}

/** A unit note such as "$1.30/serving" or "per delivery". */
export function PriceUnit({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="price-unit" part="price-unit" className={className} {...props} />;
}

export type PriceSavingsProps = ComponentProps<"span"> & {
  /** `default` sets savings copy in foreground ink at semibold weight; `sale` sets it in the sale text color. */
  tone?: "default" | "sale" | undefined;
};

/** Savings copy such as "Save 35%", in ink by default or in the sale text color when `tone="sale"`. */
export function PriceSavings({ tone = "default", className, ...props }: PriceSavingsProps) {
  return <span data-slot="price-savings" part="price-savings" data-tone={tone} className={className} {...props} />;
}

/** A line of body text under the amounts: a per-unit price, a first-order condition, a footnote. */
export function PriceNote({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="price-note" part="price-note" className={className} {...props} />;
}

export type PriceBadgeProps = ComponentProps<"span"> & {
  /**
   * `solid` (default) is a restrained ink flag matching selector edge labels (“Save 25%”, “Launch price”).
   * `sale` uses the sale discount fill explicitly, and `positive` is a perk the order earns (“Free shipping”, “Gifts unlocked”).
   */
  variant?: "sale" | "positive" | "solid" | undefined;
  /** `pill` is the badge radius every badge reads; `rounded` is the control radius. */
  shape?: "pill" | "rounded" | undefined;
  size?: "sm" | "md" | undefined;
};

/** A tag beside a price: a saving (“50% off”, “Save $25”) or a perk (“Free shipping”). Drawn like a Badge; the letter case follows `--cui-case-badge`. */
export function PriceBadge({ variant = "solid", shape = "pill", size = "md", className, ...props }: PriceBadgeProps) {
  return <span data-slot="price-badge" part="price-badge" data-variant={variant} data-shape={shape} data-size={size} className={className} {...props} />;
}

export type PriceCodeProps = ComponentProps<"span"> & {
  /** The words before the code. */
  label?: ReactNode;
};

/** A discount code the price depends on, on two lines: “with code” over the code. */
export function PriceCode({ label = "with code", className, children, ...props }: PriceCodeProps) {
  return (
    <span data-slot="price-code" part="price-code" className={className} {...props}>
      <span data-slot="price-code-label" part="price-code-label">{label}</span>
      <strong data-slot="price-code-value" part="price-code-value">{children}</strong>
    </span>
  );
}

/**
 * A formatted value whose changed digits pop in. The new value is in the DOM at once; motion only
 * marks the change, never runs on first render, and is skipped for reduced motion.
 */
export function AnimatedPrice({ value, className, ...props }: Omit<ComponentProps<"span">, "children"> & { value: string }) {
  const element = useRef<HTMLSpanElement>(null);
  useOnChange(value, (before) => {
    const node = element.current;
    if (!node || !motionAllowed(node)) return;
    const digits = Array.from(node.querySelectorAll<HTMLElement>("[data-slot=animated-price-char]"));
    // Only the characters that changed move, and the last few stagger like a counter settling.
    const changed = digits.filter((digit, index) => digit.textContent !== before[index] || before.length !== value.length);
    const animations = changed.map((digit, index) =>
      popIn(digit, { delay: Math.max(0, index - (changed.length - 3)) * motionMs(node, "stagger") }),
    );
    return () => animations.forEach((animation) => animation.cancel());
  });
  return (
    <CommerceScope as="span">
      <span data-slot="animated-price" part="animated-price" className={className} ref={element} {...props}>
        <span className="cui-sr-only">{value}</span>
        <span data-slot="animated-price-chars" part="animated-price-chars" aria-hidden="true">
          {Array.from(value).map((character, index) => (
            <span data-slot="animated-price-char" part="animated-price-char" key={index}>
              {character}
            </span>
          ))}
        </span>
      </span>
    </CommerceScope>
  );
}

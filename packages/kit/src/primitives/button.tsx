"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { cloneElement, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { CompareAtText } from "./_lib/compare-at";
import { CommerceScope } from "./_lib/scope";
import "./button.css";

type LinkTarget = { href?: unknown; to?: unknown; role?: string | undefined };

/** An element that navigates: an anchor with an `href`, or a link component given `href` or `to`. */
function isLink(element: unknown): element is ReactElement<LinkTarget> {
  return isValidElement<LinkTarget>(element) && (element.props.href != null || element.props.to != null);
}

export type ButtonTone = "default" | "inverse" | "alt" | "accent";

export type ButtonProps = ComponentProps<typeof BaseButton> & {
  /** `primary` is the buy action: the only variant painted with the buy color. */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link" | undefined;
  /** Height on the control map: 44, 48, 56 or 72px; `sm` also sets 14px type. `xl` is the buy button of a buy box or a checkout. */
  size?: "sm" | "md" | "lg" | "xl" | undefined;
  /**
   * `inverse` for a dark or brand band: primary fills with `--ec-on-dark` and writes in `--ec-dark-surface`, or wears
   * the brand's second CTA pair (brand.json `roles.ctaAlt`) when it sets one; the other variants write in
   * `--ec-on-dark`. `alt` paints a primary button with that second pair on any ground (its hover is
   * `roles.ctaAlt.hover` when set), and with the buy pair when the brand sets none. `accent` is a third buy colour:
   * the accent pair with its own hover (`roles.accent.hover`). The other variants do not change with `alt` or
   * `accent`. `{ base, md }` gives a primary button another tone from 768px: `{ base: "default", md: "alt" }`.
   */
  tone?: ButtonTone | { base?: ButtonTone | undefined; md: ButtonTone } | undefined;
  /**
   * A shadow on this button only, apart from the brand's CTA shadow: `hard` is the brand's hard offset
   * (`roles.shadowHard`, else the medium shadow) on a primary, secondary or outline button; `ledge` is a solid edge
   * under a primary button (`--cui-button-ledge`, 3px) in the darker shade of its own fill, its tone's hover colour.
   */
  shadow?: "hard" | "ledge" | undefined;
  /**
   * `ink` draws the edge of an outline, primary or secondary button in the ink (on a band, the band's text colour):
   * brighter than the resting control edge, or a frame beside `shadow="hard"`. Ghost and link stay boxless.
   */
  edge?: "default" | "ink" | undefined;
  /** `circle` is an icon-only button as wide as its `size` is tall. Name it with `aria-label`. */
  shape?: "default" | "circle" | undefined;
  /** Stretch to the container's width, as buy buttons usually do. */
  block?: boolean | undefined;
  /** `split` puts the last part at the end and the rest at the start: lock icon, “Checkout”, then “$24.95” at the far end. */
  layout?: "center" | "split" | undefined;
  /** Shows a spinner, keeps the width, and disables the button while an action runs. */
  loading?: boolean | undefined;
  /**
   * Not yet usable, and saying why: “Select at least 2 · 1/2”. Greyed but readable, still focusable so the
   * reason is read, and clicks do nothing. Use `disabled` for a button that never applies.
   */
  inactive?: boolean | undefined;
};

/**
 * A button, or a link styled as one: `<Button render={<a href="/cart" />}>`, or a router's `<Link to="/cart" />` in
 * its place (a link element needs no `nativeButton={false}`; a `render` function that returns one still does). A call to action composes its parts inside: `ButtonIcon`, `ButtonText` with a
 * `ButtonDescription`, `ButtonPrice` and `ButtonCounter`.
 */
export function Button({
  variant = "primary",
  size = "md",
  tone = "default",
  shadow,
  edge = "default",
  shape = "default",
  block = false,
  layout = "center",
  loading = false,
  inactive,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  // Base UI gives every non-native element `role="button"`. A link keeps its own role, so it is announced and listed
  // as a link, whether `render` is an anchor, a router's link or a function that returns one. The role is only
  // dropped for a link, and a `role` passed by the caller still wins.
  const { render } = props;
  const baseTone = typeof tone === "object" ? (tone.base ?? "default") : tone;
  const linkProps =
    typeof render === "function" && props.role === undefined
      ? {
          render: (...args: Parameters<typeof render>) => {
            const element = render(...args);
            return isLink(element) ? cloneElement(element, { role: undefined }) : element;
          },
        }
      : {};
  return (
    <CommerceScope as="span">
      <BaseButton
        data-slot="button" part="button"
        data-variant={variant}
        data-size={size}
        data-tone={baseTone === "default" ? undefined : baseTone}
        data-tone-md={typeof tone === "object" ? tone.md : undefined}
        data-shadow={shadow}
        data-edge={edge === "default" ? undefined : edge}
        data-shape={shape === "default" ? undefined : shape}
        data-layout={layout}
        data-block={block || undefined}
        data-loading={loading || undefined}
        data-inactive={inactive || undefined}
        aria-busy={loading || undefined}
        disabled={disabled || loading || inactive}
        focusableWhenDisabled={loading || inactive}
        className={className}
        {...(isLink(render) ? { role: undefined, nativeButton: false } : {})}
        {...props}
        {...linkProps}
      >
        {loading ? <span data-slot="button-spinner" part="button-spinner" aria-hidden="true" /> : null}
        <span data-slot="button-label" part="button-label">{children}</span>
      </BaseButton>
    </CommerceScope>
  );
}

export type ButtonIconProps = ComponentProps<"span"> & {
  /** `inline` sits in the flow; `start` and `end` pin the icon to the button's edge, and the text stays centered. */
  position?: "inline" | "start" | "end" | undefined;
};

/** An icon inside a button: a bag, a lock, an arrow. Decorative; the text names the button. */
export function ButtonIcon({ position = "inline", className, ...props }: ButtonIconProps) {
  return <span data-slot="button-icon" part="button-icon" data-position={position} aria-hidden="true" className={className} {...props} />;
}

/**
 * The main words, with an optional `ButtonDescription` on a second line. Words beside a price, a counter or a pinned
 * icon belong in it: they wrap between words in a narrow button, and the part beside them stays whole.
 */
export function ButtonText({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="button-text" part="button-text" className={className} {...props} />;
}

/** A smaller second line under the text: “Or add 2 more to save 30%”, “Free shipping over $50”. */
export function ButtonDescription({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="button-description" part="button-description" className={className} {...props} />;
}

export type ButtonPriceProps = ComponentProps<"span"> & {
  /**
   * The original price, struck through before the amount. In a `block` button under 312px wide the `bubble` shows
   * only the amount, so the words beside it stay on one line; the button's name keeps the original price.
   */
  compare?: ReactNode;
  /** Announced before the original price. Default “Original price”. */
  compareLabel?: string | undefined;
  /** `bubble` sets the prices on a tinted pill; `plain` writes them into the line. */
  variant?: "bubble" | "plain" | undefined;
};

/** The price the button commits to: “$24.95”, or “~~$49.90~~ $24.95” with `compare`. Values arrive formatted. */
export function ButtonPrice({ compare, compareLabel, variant = "bubble", className, children, ...props }: ButtonPriceProps) {
  return (
    <span data-slot="button-price" part="button-price" data-variant={variant} className={className} {...props}>
      {compare ? (
        <span data-slot="button-price-compare" part="button-price-compare">
          <CompareAtText label={compareLabel}>{compare}</CompareAtText>
        </span>
      ) : null}
      <span data-slot="button-price-amount" part="button-price-amount">{children}</span>
    </span>
  );
}

export type ButtonCounterProps = ComponentProps<"span"> & {
  /** What a screen reader hears instead of the short visible text, such as “6 sets selected” for “6”. */
  label?: string | undefined;
  /** `inline` sits in the flow; `end` pins the pill to the button's end edge. */
  position?: "inline" | "end" | undefined;
};

/**
 * A pill with a count, progress or a total: “6”, “1/2”, “$63”. `className` and every other prop land on the pill,
 * `button-counter`; the `button-counter-region` around it only places it.
 */
export function ButtonCounter({ label, position = "inline", className, children, ...props }: ButtonCounterProps) {
  return (
    <span data-slot="button-counter-region" part="button-counter-region" data-position={position}>
      <span data-slot="button-counter" part="button-counter" data-position={position} className={className} {...props}>
        {label ? (
          <>
            <span aria-hidden="true">{children}</span>
            <span className="cui-sr-only">{label}</span>
          </>
        ) : (
          children
        )}
      </span>
    </span>
  );
}

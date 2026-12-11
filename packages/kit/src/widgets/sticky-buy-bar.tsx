"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type RefObject } from "react";
import { useOnChange } from "../primitives/_lib/changes";
import { CommerceScope } from "../primitives/_lib/scope";
import "./sticky-buy-bar.css";

/* ---------------------------------------------------------------------------------------------
 * StickyBuyBar: the buy button that follows the shopper down a long page. It appears once the
 * page has scrolled past `after` pixels and stands down while the element named by `standDownFor`
 * (the offer, the buy box) is on screen, so the page never shows two buy buttons for one thing.
 * While hidden it is inert, out of the accessibility tree and not rendered; nothing in it can be
 * tabbed to. Standing down for the offer with focus on its button, it hands that focus to the offer.
 * It holds a product line and a `Button`; what the button buys is the host's.
 * ------------------------------------------------------------------------------------------- */

export type StickyBuyBarProps = ComponentProps<"div"> & {
  /** Pixels scrolled before the bar appears. */
  after?: number | undefined;
  /** The element the bar yields to while it is in view: a ref, or a selector such as `"#offer"`. It is looked up again as the page scrolls, so an offer that mounts later or is replaced is still found. */
  standDownFor?: RefObject<Element | null> | string | undefined;
  /** Share of that element, 0 to 1, that must be in view for the bar to stand down. Choose it, or the element, so the offer's own buy button is on screen when the bar leaves. */
  standDownThreshold?: number | undefined;
  /** The scrolling element to watch when the page itself does not scroll; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null> | undefined;
  /** `fixed` pins the bar to the viewport's bottom; `sticky` to the bottom of the scroll container it is the last child of. */
  position?: "fixed" | "sticky" | undefined;
  /** `always` keeps the product line beside the button on a narrow bar, where it would leave; the button keeps its own width there. Default `auto`. */
  content?: "auto" | "always" | undefined;
  /** `corner-start` and `corner-end` float the bar as a pill in a bottom corner, as wide as what it holds. Default `bar`, the full-width strip. */
  placement?: "bar" | "corner-start" | "corner-end" | undefined;
  /** Shown, controlled: your own rule replaces `after` and `standDownFor`, which then only names where a focused bar hands its focus. */
  open?: boolean | undefined;
  /** Called when the bar appears or stands down. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** The region's name for assistive technology. */
  "aria-label"?: string | undefined;
};

/** The share of `element`, 0 to 1, that lies inside `root`'s box, or inside the viewport without one. */
function shareInView(element: Element, root: Element | null): number {
  const box = element.getBoundingClientRect();
  const view = root?.getBoundingClientRect() ?? { top: 0, left: 0, right: window.innerWidth, bottom: window.innerHeight };
  const width = Math.min(box.right, view.right) - Math.max(box.left, view.left);
  const height = Math.min(box.bottom, view.bottom) - Math.max(box.top, view.top);
  return width > 0 && height > 0 ? (width * height) / (box.width * box.height) : 0;
}

/** The element `standDownFor` names at this moment, or none. */
function find(standDownFor: StickyBuyBarProps["standDownFor"]): Element | null {
  return typeof standDownFor === "string" ? document.querySelector(standDownFor) : (standDownFor?.current ?? null);
}

export function StickyBuyBar({
  after = 300,
  standDownFor,
  standDownThreshold = 0.15,
  scrollContainer,
  position = "fixed",
  content = "auto",
  placement = "bar",
  open: openProp,
  onOpenChange,
  "aria-label": ariaLabel = "Buy",
  className,
  children,
  ...props
}: StickyBuyBarProps) {
  // Starts false, so the server's HTML and the first paint hold a hidden bar.
  const [due, setDue] = useState(false);
  const controlled = openProp !== undefined;

  useEffect(() => {
    if (controlled) return;
    const container = scrollContainer?.current ?? null;
    const target: HTMLElement | Window = container ?? window;
    // The page can also move the element in or out of view without a scroll (an image loads, the window resizes).
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(() => read(), { root: container, threshold: standDownThreshold }) : null;
    let element: Element | null = null;
    // One rule, read from the boxes on every scroll: an observer alone answers a frame late, so a jump from the top
    // of the page straight into the offer would show the bar for that frame.
    const read = () => {
      // The element is looked up on every read, not once: the offer can mount after the bar, and a storefront that
      // re-renders its product form swaps the node. A node that has left the document has an empty box, so a bar
      // still measuring it would never stand down again. A selector is queried only while its node is missing.
      const current = typeof standDownFor === "string" && element?.isConnected ? element : find(standDownFor);
      if (current !== element) {
        observer?.disconnect();
        if (current) observer?.observe(current);
        element = current;
      }
      const scrolled = (container ? container.scrollTop : window.scrollY) > after;
      const share = scrolled && element ? shareInView(element, container) : 0;
      setDue(scrolled && !(share > 0 && share >= standDownThreshold));
    };
    read();
    target.addEventListener("scroll", read, { passive: true });
    return () => {
      target.removeEventListener("scroll", read);
      observer?.disconnect();
    };
  }, [controlled, after, standDownFor, standDownThreshold, scrollContainer]);

  const open = openProp ?? due;
  useOnChange(open, (_, next) => onOpenChange?.(next));

  // A bar that stands down under its own focused button would drop focus on <body>: the shopper pressed it, the page
  // went to the offer, and the keyboard is nowhere. While the offer is in view the focus goes to it instead, so the
  // next Tab lands inside the offer. This runs before the browser has blurred the now inert button. An offer that
  // cannot take focus borrows a `tabindex` for as long as it holds it, and holds it without a ring, as the target of
  // a followed link does: it is a section, not a control, and the ring belongs to the control the next Tab reaches.
  const inner = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (open || !inner.current?.contains(document.activeElement)) return;
    const offer = find(standDownFor);
    if (!(offer instanceof HTMLElement || offer instanceof SVGElement) || shareInView(offer, scrollContainer?.current ?? null) <= 0) return;
    const borrows = !offer.hasAttribute("tabindex") && offer.tabIndex < 0;
    if (borrows) {
      offer.setAttribute("tabindex", "-1");
      offer.addEventListener("blur", () => offer.removeAttribute("tabindex"), { once: true });
    }
    offer.focus({ preventScroll: true, ...(borrows ? { focusVisible: false } : null) } as FocusOptions);
  }, [open, standDownFor, scrollContainer]);

  // Set in the render where `open` first differs from what it was on mount: from then on the bar slides in when it
  // appears. A bar that is open on first paint is still.
  const [initial] = useState(open);
  const [ready, setReady] = useState(false);
  if (!ready && open !== initial) setReady(true);

  return (
    <CommerceScope>
      <div
        role="region"
        aria-label={ariaLabel}
        data-slot="sticky-buy-bar" part="sticky-buy-bar"
        data-position={position}
        data-content={content === "auto" ? undefined : content}
        data-placement={placement === "bar" ? undefined : placement}
        data-open={open || undefined}
        data-ready={ready || undefined}
        aria-hidden={!open || undefined}
        inert={!open || undefined}
        className={className}
        {...props}
      >
        <div ref={inner} data-slot="sticky-buy-bar-inner" part="sticky-buy-bar-inner">{children}</div>
      </div>
    </CommerceScope>
  );
}

/** The product's thumbnail. Give the image an empty `alt`: the title names the product. Leaves on a narrow bar. */
export function StickyBuyBarMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sticky-buy-bar-media" part="sticky-buy-bar-media" className={className} {...props} />;
}

/** The product line: a `StickyBuyBarTitle` and a `StickyBuyBarDescription`. Leaves on a narrow bar, where the button takes the row. */
export function StickyBuyBarContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sticky-buy-bar-content" part="sticky-buy-bar-content" className={className} {...props} />;
}

export function StickyBuyBarTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sticky-buy-bar-title" part="sticky-buy-bar-title" className={className} {...props} />;
}

/** A line under the title: the price, the pack, the saving. */
export function StickyBuyBarDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sticky-buy-bar-description" part="sticky-buy-bar-description" className={className} {...props} />;
}

/** The buy `Button`, and a `StickyBuyBarNote` under it. */
export function StickyBuyBarActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sticky-buy-bar-actions" part="sticky-buy-bar-actions" className={className} {...props} />;
}

/** One reassuring line under the button: “30-day money-back guarantee”. */
export function StickyBuyBarNote({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sticky-buy-bar-note" part="sticky-buy-bar-note" className={className} {...props} />;
}

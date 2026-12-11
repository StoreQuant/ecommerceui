import { SKELETON, compareAt, el, live, srOnly, text } from "./internal";

/** A price as the caller formatted it. Nothing here computes a price, a saving or a currency. */
export type PriceHtml = {
  /** What the shopper pays, such as "$58.60". */
  amount: string;
  /** The original price, struck through and announced as such. */
  compare?: string | null | undefined;
  /** A saving tag beside the amounts, such as "Save 14%". */
  savings?: string | null | undefined;
  /** A unit line under the amounts, such as "$29.30 / bag". */
  unit?: string | null | undefined;
  /** A line of body text under the amounts, such as "then $52.74 every 30 days". */
  note?: string | null | undefined;
};

export type PriceHtmlOptions = {
  /** `display` is a price block on its own (the default); `compact` sits inside a card. */
  variant?: "compact" | "display" | undefined;
  size?: "xs" | "sm" | "md" | "lg" | undefined;
  align?: "start" | "center" | "end" | "between" | undefined;
  /** `span` inside phrasing content, such as a picker card's `<label>`. */
  tag?: "div" | "span" | undefined;
  /** Fill role for the savings badge when `price.savings` is present. Default `"solid"`. */
  savingsVariant?: "solid" | "sale" | "positive" | undefined;
  copy?: Partial<PriceCopy> | undefined;
  /**
   * Draws this price's parts with a placeholder for each word and figure: its pending form, exactly as tall as the price
   * drawn (skeleton placeholder). `"pending"` as the price is the same with the amount alone, for a price whose shape is not known.
   */
  pending?: boolean | undefined;
};

export type PriceCopy = {
  /** Announced before the struck original price. */
  compareLabel: string;
  /** Announced while the price is being worked out. */
  pending: string;
};
export const PRICE_COPY: PriceCopy = { compareLabel: "Original price", pending: "Updating price" };

/** Layout that must hold before the sheet arrives: the amounts on one line, and the unit and note lines under them. */
export const PRICE_CRITICAL =
  "[data-slot=price]{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px;min-block-size:1.5em}" +
  ":is([data-slot=price-unit],[data-slot=price-note]){flex-basis:100%}";

/** The parts inside a `Price`, without its live node: also the price inside a picker card or a quickview. */
export function priceParts(price: PriceHtml | "pending", options: PriceHtmlOptions = {}): string {
  const { variant = "display", size = "md", align = "start", tag = "div", savingsVariant = "solid" } = options;
  const copy = { ...PRICE_COPY, ...options.copy };
  const pending = price === "pending" || options.pending === true;
  const parts: PriceHtml = price === "pending" ? { amount: "" } : price;
  const t = (value: string) => text(value, pending);
  const root = { "data-variant": variant, "data-layout": "inline", "data-align": align, "data-size": size, "aria-busy": pending ? "true" : undefined, "data-pending": pending };
  return el(
    tag,
    "price",
    root,
    (pending ? srOnly(copy.pending) : "") +
      el("span", "price-amount", { "data-tone": "default" }, t(parts.amount)) +
      (parts.compare ? el("span", "price-compare", {}, pending ? SKELETON : compareAt(copy.compareLabel, parts.compare)) : "") +
      (parts.savings ? el("span", "price-badge", { "data-variant": savingsVariant, "data-shape": "rounded", "data-size": "md" }, t(parts.savings)) : "") +
      (parts.unit ? el("span", "price-unit", {}, t(parts.unit)) : "") +
      (parts.note ? el("span", "price-note", {}, t(parts.note)) : ""),
  );
}

/** The price family: the parts of `Price`, then the root's live node. */
export function renderPrice(price: PriceHtml | "pending", options: PriceHtmlOptions = {}): string {
  return priceParts(price, options) + live();
}

import { SKELETON, el, esc, live, srOnly } from "./internal";

export type SaleBadgeHtml = {
  /** The tag's words, formatted by the caller: "Save 14%", "Save $9.40". */
  text: string;
};

export type SaleBadgeHtmlOptions = {
  variant?: "sale" | "solid" | "accent" | "positive" | undefined;
  shape?: "pill" | "rounded" | undefined;
  size?: "sm" | "md" | undefined;
  copy?: Partial<SaleBadgeCopy> | undefined;
  /** Draws the badge with a placeholder for its words: its pending form, as tall as the badge drawn (skeleton placeholder). */
  pending?: boolean | undefined;
};

export type SaleBadgeCopy = {
  /** Announced while the saving is being worked out. */
  pending: string;
};
export const SALE_BADGE_COPY: SaleBadgeCopy = { pending: "Updating saving" };

/** The tag's box before the sheet arrives. */
export const SALE_BADGE_CRITICAL = ":host{display:inline-block}[data-slot=badge]{display:inline-flex;align-items:center;min-block-size:1.5em;white-space:nowrap}";

/**
 * A Badge drawn in the sale colour (the React `Badge variant="sale"`). With nothing to claim, pass null: it renders
 * nothing. `"pending"` is the badge with a placeholder for its words (as `pending: true` draws a given badge).
 */
export function renderSaleBadge(badge: SaleBadgeHtml | "pending" | null, options: SaleBadgeHtmlOptions = {}): string {
  const { variant = "sale", shape = "pill", size = "md" } = options;
  const copy = { ...SALE_BADGE_COPY, ...options.copy };
  if (badge === null) return live();
  const pending = badge === "pending" || options.pending === true;
  const root = { "data-variant": variant, "data-shape": shape, "data-size": size, "aria-busy": pending ? "true" : undefined, "data-pending": pending };
  return el("span", "badge", root, badge === "pending" || pending ? srOnly(copy.pending) + SKELETON : esc(badge.text)) + live();
}

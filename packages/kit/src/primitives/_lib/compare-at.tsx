import type { ReactNode } from "react";

/** What a screen reader hears before every struck-through price, unless the part is given its own label. */
export const COMPARE_AT_LABEL = "Original price";

/**
 * The inside of every struck-through original price (a price, a variant option, a gift badge, a breakdown
 * figure). Strikethrough is not announced, so the words come first; each part keeps its own element and slot.
 */
export function CompareAtText({ label = COMPARE_AT_LABEL, children }: { label?: string | undefined; children: ReactNode }) {
  return (
    <>
      <span className="cui-sr-only">{label} </span>
      <s>{children}</s>
    </>
  );
}

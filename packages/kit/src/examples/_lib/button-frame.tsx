import type { ReactNode } from "react";

/**
 * Every Button example sits in this one frame, so the page shows one family of buttons at one width. The width is
 * a buy box's: a storefront column, not the whole preview.
 */
export function ButtonFrame({ children }: { children: ReactNode }) {
  return <div style={{ display: "grid", gap: "var(--cui-space-3)", width: "100%", maxWidth: 400, margin: "0 auto" }}>{children}</div>;
}

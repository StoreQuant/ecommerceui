"use client";

import { useState, type CSSProperties } from "react";
import { Countdown, CountdownClock } from "../primitives/countdown";
import { PromoBar, PromoBarContent, PromoBarDescription, PromoBarTitle } from "../widgets/promo-bar";
import { money } from "./_lib/money";

export const previews = [
  { label: "Sale", props: { variant: "sale" } },
  { label: "Tint", props: { variant: "tint" } },
];

const HOUR = 3_600_000;

/**
 * The promo roles a brand.json `roles.promo` sets, scoped here on a wrapper: they paint every variant, so a sale or
 * tint bar takes the brand's strip, title and text. The tile pair paints the clock's one panel. The strip runs from
 * the brand to its hover, two fills the brand's label is checked on; a run into another hue needs its own text pair.
 */
const BRAND_STRIP = {
  "--ec-promo-bg": "linear-gradient(90deg, var(--ec-brand), var(--ec-brand-hover))",
  "--ec-promo-fg": "var(--ec-brand-fg)",
  "--ec-promo-title": "var(--ec-brand-fg)",
  "--ec-countdown-tile-bg": "var(--ec-brand-fg)",
  "--ec-countdown-tile-fg": "var(--ec-brand)",
} as CSSProperties;

/** A brand strip over a sale or tint bar, with the clock on one panel. */
export default function PromoBarBrandLook({ variant = "sale" }: { variant?: "sale" | "tint" }) {
  const [endsAt] = useState(() => Date.now() + 8.5 * HOUR);
  return (
    <div style={{ width: "100%", ...BRAND_STRIP }}>
      <PromoBar variant={variant} aria-label="Spring sale">
        <PromoBarContent>
          <PromoBarTitle>Spring sale: 30% off every bundle</PromoBarTitle>
          <PromoBarDescription>{`Free shipping on orders over ${money(5000)}`}</PromoBarDescription>
        </PromoBarContent>
        <Countdown to={endsAt} aria-label="Sale ends in">
          <CountdownClock size="sm" variant="panel" />
        </Countdown>
      </PromoBar>
    </div>
  );
}

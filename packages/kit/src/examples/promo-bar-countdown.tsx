"use client";

import { useState } from "react";
import { Countdown, CountdownClock } from "../primitives/countdown";
import { PromoBar, PromoBarContent, PromoBarDescription, PromoBarTitle } from "../widgets/promo-bar";
import { money } from "./_lib/money";

export const previews = [
  { label: "Sale", props: { variant: "sale" } },
  { label: "Tint", props: { variant: "tint" } },
  { label: "Inverse", props: { variant: "inverse" } },
];

const HOUR = 3_600_000;

/** The sale fill and its tint carry a discount. */
const sale = {
  name: "Fall sale",
  title: "Fall sale: 30% off everything",
  description: `Free shipping on orders over ${money(5000)}`,
  clock: "Sale ends in",
};

/** The inverse strip carries news that is not a discount: here, the last hours to order for a delivery date. */
const cutoff = {
  name: "Holiday delivery",
  title: "Last call for delivery by Dec 24",
  description: "Order before standard shipping closes",
  clock: "Standard shipping closes in",
};

/**
 * A deadline eight and a half hours away. A real page passes the date its server knows: `to={new Date(sale.endsAt)}`.
 * When the time runs out the bar closes: a strip that still names the offer would advertise a sale that has ended.
 */
export default function PromoBarCountdown({ variant = "sale" }: { variant?: "sale" | "tint" | "inverse" }) {
  const [endsAt] = useState(() => Date.now() + 8.5 * HOUR);
  const [open, setOpen] = useState(true);
  const copy = variant === "inverse" ? cutoff : sale;
  return (
    <PromoBar variant={variant} open={open} aria-label={copy.name}>
      <PromoBarContent>
        <PromoBarTitle>{copy.title}</PromoBarTitle>
        <PromoBarDescription>{copy.description}</PromoBarDescription>
      </PromoBarContent>
      <Countdown to={endsAt} onExpire={() => setOpen(false)} aria-label={copy.clock}>
        <CountdownClock size="sm" variant="boxed" />
      </Countdown>
    </PromoBar>
  );
}

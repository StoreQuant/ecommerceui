"use client";

import { Button } from "../primitives/button";
import {
  FreeShippingProgress,
  FreeShippingProgressMessage,
  FreeShippingProgressMeter,
  FreeShippingProgressTitle,
} from "../primitives/free-shipping-progress";
import { useState } from "react";
import { money } from "./_lib/money";

// Orders of $75 ship free; the cart holds bags at $24 each. The live cart holds one to five bags: at a bound the
// button that was pressed turns off but stays focusable, so the keyboard focus is not dropped to the page.
const threshold = 7500;
const price = 2400;
const most = 5;

/** A free-shipping card with a progress meter, live status message and optional cart controls. */
export default function FreeShippingCard({ items = 2, live = false }: { items?: number; live?: boolean }) {
  const [count, setCount] = useState(items);
  const subtotal = count * price;
  const left = Math.max(0, threshold - subtotal);
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-4)", width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <FreeShippingProgress variant="card" unlocked={left === 0}>
        <FreeShippingProgressTitle>Free shipping</FreeShippingProgressTitle>
        <FreeShippingProgressMeter
          value={subtotal}
          max={threshold}
          getAriaValueText={() => `${money(Math.min(subtotal, threshold), 2)} of ${money(threshold, 2)}`}
        />
        <FreeShippingProgressMessage>
          {left > 0 ? `Add ${money(left, 2)} more and your order ships free.` : "Your order ships free."}
        </FreeShippingProgressMessage>
      </FreeShippingProgress>
      {live ? (
        <div style={{ display: "flex", gap: "var(--cui-space-2)" }}>
          <Button size="sm" variant="outline" disabled={count === most} focusableWhenDisabled onClick={() => setCount((value) => Math.min(most, value + 1))}>
            Add a {money(price, 2)} bag
          </Button>
          <Button size="sm" variant="ghost" disabled={count === 1} focusableWhenDisabled onClick={() => setCount((value) => Math.max(1, value - 1))}>
            Remove one
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export const previews = [
  { label: "In progress", props: { items: 2 } },
  { label: "Unlocked", props: { items: 4 } },
  { label: "Live cart", props: { items: 2, live: true } },
];

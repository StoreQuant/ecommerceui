"use client";

import { QuantityStepper } from "../primitives/quantity-stepper";
import { useState } from "react";

/** A controlled quantity stepper with an order limit that disables plus and announces when the maximum is reached. */
export default function QuantityLimit() {
  const [count, setCount] = useState(2);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "var(--cui-space-2)" }}>
      <QuantityStepper
        label="Coffee"
        name="coffee"
        value={count}
        min={1}
        max={3}
        limitDescription="Limit reached: 3 per order."
        onValueChange={setCount}
      />
      <div style={{ fontSize: "var(--cui-text-xs)", color: "var(--cui-muted-foreground)" }}>{count === 3 ? "Limit reached: 3 per order" : "Limit 3 per order"}</div>
    </div>
  );
}

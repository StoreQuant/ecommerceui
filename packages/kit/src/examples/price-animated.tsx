"use client";

import { useState } from "react";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { AnimatedPrice, Price, PriceAmount, PriceLabel } from "../primitives/price";
import { money } from "./_lib/money";

const BAG = 2495;

/** Quantity stepper paired with an animated total whose changed digits pop in. */
export default function PriceAnimated() {
  const [bags, setBags] = useState(1);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "var(--cui-space-3) var(--cui-space-6)" }}>
      <QuantityStepper label="Bags" name="quantity" min={1} max={4} value={bags} onValueChange={setBags} />
      <Price size="lg">
        <PriceLabel>Total</PriceLabel>
        <PriceAmount>
          <AnimatedPrice value={money(BAG * bags, 2)} />
        </PriceAmount>
      </Price>
    </div>
  );
}

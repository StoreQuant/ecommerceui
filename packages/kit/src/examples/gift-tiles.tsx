"use client";

import { QuantityStepper } from "../primitives/quantity-stepper";
import { Gift, GiftList, GiftMedia, GiftStatus, GiftTitle } from "../widgets/gift";
import { useId, useState } from "react";
import { Placeholder } from "./_lib/placeholder";

const gifts = [
  { name: "Recipe cards", min: 1 },
  { name: "Shaker bottle", min: 2 },
  { name: "Insulated tumbler", min: 3 },
];

/** Gifts that unlock as the order grows. The stepper stands in for the product page's own quantity. */
export default function GiftTiles() {
  const [bags, setBags] = useState(2);
  const quantity = useId();
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-4)" }}>
      <GiftList aria-label="Free gifts with your order">
        {gifts.map((gift) => {
          const unlocked = bags >= gift.min;
          return (
            <Gift key={gift.name} unlocked={unlocked} render={<div />}>
              <GiftMedia>
                <Placeholder ratio="landscape-3x2" />
              </GiftMedia>
              <GiftTitle>{gift.name}</GiftTitle>
              <GiftStatus>{unlocked ? "Included" : `${gift.min}+ bags`}</GiftStatus>
            </Gift>
          );
        })}
      </GiftList>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--cui-space-3)" }}>
        <label htmlFor={quantity} style={{ fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-medium)" }}>
          Bags in your order
        </label>
        <QuantityStepper id={quantity} label="Bags" name="quantity" value={bags} min={1} max={3} onValueChange={setBags} />
      </div>
    </div>
  );
}

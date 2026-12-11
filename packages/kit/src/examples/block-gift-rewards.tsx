"use client";

import { QuantityStepper } from "../primitives/quantity-stepper";
import { GiftRewards, type GiftReward } from "../widgets/gift-rewards";
import { useId, useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const catalog = [
  { key: "recipes", label: "Recipe cards", worth: 995, min: 1, description: "Twelve ways to brew a better cup." },
  { key: "mystery", label: "Mystery gift", worth: 1495, min: 2, description: "A surprise from the kitchen, picked for your first box." },
  { key: "shaker", label: "Shaker bottle", worth: 1295, min: 2, description: "Leak-proof, dishwasher safe, 600 ml." },
  { key: "tumbler", label: "Insulated tumbler", worth: 2495, min: 3, description: "Keeps coffee hot for six hours." },
];
const most = Math.max(...catalog.map((gift) => gift.min));

/** “1 more bag”, “2 more bags”: how far the cart is from a threshold. */
const more = (count: number) => `${count} more ${count === 1 ? "bag" : "bags"}`;

/**
 * The stepper stands in for the product page's own quantity: add a bag and the gifts it unlocks pop in one after
 * another, while the hint counts down to the rest.
 */
export default function GiftRewardsBlock() {
  const [bags, setBags] = useState(1);
  const id = useId();
  const gifts: GiftReward[] = catalog.map((gift) => {
    const unlocked = bags >= gift.min;
    return {
      key: gift.key,
      label: gift.label,
      description: gift.description,
      value: `${money(gift.worth, 2)} value`,
      status: unlocked ? "Included" : `${gift.min}+ bags`,
      unlocked,
      media: <Placeholder />,
      valueNote: unlocked ? "Free" : `Free with ${gift.min}+ bags`,
      eligibility: unlocked ? "Ships with your first order." : `Add ${more(gift.min - bags)} to unlock it.`,
    };
  });
  const hint = bags >= most ? `All ${catalog.length} gifts unlocked.` : `Add ${more(most - bags)} to unlock every gift.`;
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-4)" }}>
      <GiftRewards gifts={gifts} eyebrow="First-order gift" hint={hint} />
      <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "var(--cui-space-3)" }}>
        <label htmlFor={`${id}-bags`} style={{ fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-medium)" }}>
          Bags in your order
        </label>
        <QuantityStepper id={`${id}-bags`} label="Bags" name="quantity" value={bags} min={1} max={most} onValueChange={setBags} />
      </div>
    </div>
  );
}

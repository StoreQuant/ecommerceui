"use client";

import { QuantityStepper } from "../primitives/quantity-stepper";
import {
  VolumeTable,
  VolumeTableHeader,
  VolumeTableRow,
  VolumeTableTier,
  VolumeTableValue,
} from "../selectors/volume-table";
import { useId, useState } from "react";

const TIERS = [
  { from: 1, quantity: "1–4 boxes", discount: "Regular price" },
  { from: 5, quantity: "5–9 boxes", discount: "15% off" },
  { from: 10, quantity: "10+ boxes", discount: "25% off" },
];

// The host decides which tier the quantity falls in; the table only highlights the row it is told.
/** Reference volume rows paired with a quantity stepper that highlights the active discount tier. */
export default function VolumeTableWithQuantity() {
  const id = useId();
  const [count, setCount] = useState(5);
  const current = [...TIERS].reverse().find((tier) => count >= tier.from)!;
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-4)", width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--cui-space-3)" }}>
        <label htmlFor={id} style={{ color: "var(--cui-foreground)", fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-semibold)" }}>
          Quantity
        </label>
        <QuantityStepper id={id} label="Coffee pods" name="quantity" min={1} max={20} value={count} onValueChange={setCount} />
      </div>
      <VolumeTable>
        <VolumeTableHeader>Buy more, save more</VolumeTableHeader>
        {TIERS.map((tier) => (
          <VolumeTableRow key={tier.quantity} selected={tier === current}>
            <VolumeTableTier>{tier.quantity}</VolumeTableTier>
            <VolumeTableValue>{tier.discount}</VolumeTableValue>
          </VolumeTableRow>
        ))}
      </VolumeTable>
    </div>
  );
}

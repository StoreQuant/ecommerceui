"use client";

import { useState } from "react";
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "../primitives/item";
import { QuantityStepper, type QuantityStepperProps } from "../primitives/quantity-stepper";

export const previews = [
  { label: "Stepper", props: {} },
  { label: "Opens from +", props: { variant: "expand" } },
  { label: "Flavour rows", props: { variant: "expand", rows: true } },
  { label: "Medium", props: { size: "md" } },
];

const FLAVOURS = ["Chocolate Peanut Butter Swirl", "Salted Caramel", "Strawberries and Cream", "Banana"];

/**
 * `look="solid"`: − and + as separate filled buttons in the CTA colours with a bare number between them. Opening from
 * + (`variant="expand"`) keeps the stepper's width, so a long flavour name beside it wraps the same before and after.
 */
export default function QuantitySolid({ variant = "inline", size = "xs", rows = false }: { variant?: QuantityStepperProps["variant"]; size?: QuantityStepperProps["size"]; rows?: boolean }) {
  const [counts, setCounts] = useState<Record<string, number>>({ [FLAVOURS[1]!]: 1 });
  if (!rows) return <QuantityStepper look="solid" variant={variant} size={size} label="Cherry Pie" name="cherry-pie" defaultValue={variant === "inline" ? 1 : 0} max={10} />;
  return (
    <ItemGroup aria-label="Flavours" style={{ width: "100%", maxWidth: 340, margin: "0 auto" }}>
      {FLAVOURS.map((flavour) => (
        <Item key={flavour} selected={(counts[flavour] ?? 0) > 0}>
          <ItemContent>
            <ItemTitle>{flavour}</ItemTitle>
          </ItemContent>
          <ItemActions>
            <QuantityStepper
              look="solid"
              variant="expand"
              size={size}
              label={flavour}
              name={flavour}
              value={counts[flavour] ?? 0}
              max={6}
              onValueChange={(value) => setCounts({ ...counts, [flavour]: value })}
            />
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}

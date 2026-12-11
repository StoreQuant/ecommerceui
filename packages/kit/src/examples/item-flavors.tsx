"use client";

import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { useState } from "react";
import { Placeholder } from "./_lib/placeholder";

const flavors = [
  { key: "strawberry", label: "Strawberry Lemonade", note: "Bright berries", soldOut: false },
  { key: "peach", label: "Peach Passionfruit", note: "Juicy peach", soldOut: false },
  { key: "mango", label: "Mango Pineapple", note: "Golden mango", soldOut: false },
  { key: "watermelon", label: "Watermelon Lime", note: "Sold out", soldOut: true },
];
const BOX = 4;

/** A four-pack flavor picker: each item tracks a quantity and highlights while selected, with a sold-out row disabled. */
export default function Flavors() {
  const [counts, setCounts] = useState<Record<string, number>>({ strawberry: 2, peach: 1, mango: 0, watermelon: 0 });
  const remaining = BOX - Object.values(counts).reduce((sum, n) => sum + n, 0);
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-2)" }}>
      <div style={{ fontSize: "var(--cui-text-sm)", color: "var(--cui-muted-foreground)" }}>
        {BOX - remaining} of {BOX} selected
      </div>
      <ItemGroup aria-label="Flavors">
        {flavors.map((flavor) => {
          const count = counts[flavor.key] ?? 0;
          return (
            <Item key={flavor.key} selected={count > 0} disabled={flavor.soldOut}>
              <ItemMedia>
                <Placeholder ratio="square-1x1" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{flavor.label}</ItemTitle>
                <ItemDescription>{flavor.note}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <QuantityStepper
                  size="sm"
                  label={flavor.label}
                  name={flavor.key}
                  value={count}
                  max={count + remaining}
                  disabled={flavor.soldOut}
                  limitDescription="Box full. Remove a bag to change your mix."
                  onValueChange={(value) => setCounts({ ...counts, [flavor.key]: value })}
                />
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </div>
  );
}

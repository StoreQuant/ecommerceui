"use client";

import { useState } from "react";
import {
  VariantSwatch,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
} from "../primitives/variant-swatch";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const COLORS = [
  { value: "red", label: "Red", color: "oklch(61.22% 0.2082 22.24)" },
  { value: "cream", label: "Cream", color: "oklch(97.51% 0.0184 137.8)", light: true },
  { value: "teal", label: "Teal", color: "oklch(85.42% 0.0517 199.29)", light: true },
  { value: "blue", label: "Blue", color: "oklch(55.98% 0.0781 237.98)" },
];

const SIZES = [
  { value: "s", label: "S", disabled: false },
  { value: "m", label: "M", disabled: false },
  { value: "l", label: "L", disabled: false },
  { value: "xl", label: "XL", disabled: true },
];

export const previews = [
  { label: "Monthly", props: {} },
  { label: "One-time", props: { initialPlan: "one-time" } },
  { label: "Unselected", props: { initialPlan: null } },
];

/** Supply plan selector where choosing the subscription reveals color dot swatches and a four-column size picker with an unavailable size. */
export default function PlanSwatches({ initialPlan = "monthly" }: { initialPlan?: string | null }) {
  const [plan, setPlan] = useState<string | null>(initialPlan);
  const [color, setColor] = useState("red");
  const [size, setSize] = useState("s");

  return (
    <SelectorGroup aria-label="Supply plan" name="plan" value={plan} onValueChange={setPlan}>
      <SelectorCard value="monthly" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Monthly Supply</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(11740, 2)}</PriceCompare>
            <PriceAmount>{money(4999, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <VariantSwatch name="color" variant="color" value={color} onValueChange={setColor}>
            <VariantSwatchLabel>Select Color</VariantSwatchLabel>
            <VariantSwatchList>
              {COLORS.map((entry) => (
                <VariantSwatchItem
                  key={entry.value}
                  value={entry.value}
                  label={entry.label}
                  color={entry.color}
                  light={entry.light}
                />
              ))}
            </VariantSwatchList>
          </VariantSwatch>
          <VariantSwatch name="size" variant="text" value={size} onValueChange={setSize}>
            <VariantSwatchLabel>Select Size</VariantSwatchLabel>
            <VariantSwatchList columns={4}>
              {SIZES.map((entry) => (
                <VariantSwatchItem key={entry.value} value={entry.value} label={entry.label} disabled={entry.disabled}>
                  {entry.label}
                </VariantSwatchItem>
              ))}
            </VariantSwatchList>
          </VariantSwatch>
        </SelectorCardExtra>
        <SelectorCardLabel position="top-end" placement="outside" shape="rounded" variant="sale">
          Best deal
        </SelectorCardLabel>
      </SelectorCard>

      <SelectorCard value="one-time">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>One-Time</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(5999, 2)}</PriceCompare>
            <PriceAmount>{money(4999, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

"use client";

import { useState } from "react";
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectField,
  VariantSelectFieldLabel,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectSwatch,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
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

const SIZES = [
  { value: "S", label: "S" },
  { value: "M", label: "M" },
  { value: "L", label: "L" },
  { value: "XL", label: "XL" },
];

const COLORS = [
  { value: "red", label: "Red", color: "oklch(57.7% 0.215 27.3)" },
  { value: "blue", label: "Blue", color: "oklch(54.6% 0.215 262.9)" },
  { value: "green", label: "Green", color: "oklch(59.6% 0.165 145.6)" },
];

function ColorRow({ value }: { value: string }) {
  const entry = COLORS.find((item) => item.value === value) ?? COLORS[0]!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo>
        <VariantSelectSwatch color={entry.color} />
        <VariantSelectName>{entry.label}</VariantSelectName>
      </VariantSelectInfo>
    </VariantSelectOption>
  );
}

export const previews = [
  { label: "Buy 2", props: {} },
  { label: "Buy 1", props: { initialTier: "buy-1" } },
  { label: "Unselected", props: { initialTier: null } },
];

/** Two-tier bundle selector where the multi-pack reveals labeled size and color-swatch dropdowns. */
export default function BundleDropdowns({ initialTier = "buy-2" }: { initialTier?: string | null }) {
  const [tier, setTier] = useState<string | null>(initialTier);
  const [size, setSize] = useState("S");
  const [color, setColor] = useState("red");

  return (
    <SelectorGroup aria-label="Bundle tier" name="bundle" value={tier} onValueChange={setTier}>
      <SelectorCard value="buy-2" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>{`Buy 2, Save ${money(22000)}`}</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(5999, 2)}</PriceCompare>
            <PriceAmount>{money(1695, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <VariantSelectField>
            <VariantSelectFieldLabel>Select size</VariantSelectFieldLabel>
            <VariantSelect
              name="size"
              value={size}
              onValueChange={(next) => {
                if (next) setSize(next);
              }}
              items={SIZES}
            >
              <VariantSelectTrigger>
                <VariantSelectValue>
                  {(value: string) => (
                    <VariantSelectOption>
                      <VariantSelectName>{value}</VariantSelectName>
                    </VariantSelectOption>
                  )}
                </VariantSelectValue>
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {SIZES.map((entry) => (
                  <VariantSelectItem key={entry.value} value={entry.value} label={entry.label}>
                    <VariantSelectOption>
                      <VariantSelectName>{entry.label}</VariantSelectName>
                    </VariantSelectOption>
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </VariantSelectField>
          <VariantSelectField>
            <VariantSelectFieldLabel>Select color</VariantSelectFieldLabel>
            <VariantSelect
              name="color"
              value={color}
              onValueChange={(next) => {
                if (next) setColor(next);
              }}
              items={COLORS}
            >
              <VariantSelectTrigger>
                <VariantSelectValue>{(value: string) => <ColorRow value={value} />}</VariantSelectValue>
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {COLORS.map((entry) => (
                  <VariantSelectItem key={entry.value} value={entry.value} label={entry.label}>
                    <ColorRow value={entry.value} />
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </VariantSelectField>
        </SelectorCardExtra>
        <SelectorCardLabel position="top-end" placement="outside" shape="rounded" variant="sale">
          Best deal
        </SelectorCardLabel>
      </SelectorCard>

      <SelectorCard value="buy-1">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Buy 1</SelectorCardTitle>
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

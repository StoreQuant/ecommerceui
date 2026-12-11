"use client";

import { useState } from "react";
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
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
import {
  VariantMatrix,
  VariantMatrixCell,
  VariantMatrixColumn,
  VariantMatrixHeader,
  VariantMatrixRow,
  type VariantMatrixNumberStyle,
} from "../selectors/variant-matrix";
import { money } from "./_lib/money";

const SIZES = [
  { value: "S", label: "S" },
  { value: "M", label: "M" },
  { value: "L", label: "L" },
  { value: "XL", label: "XL" },
];

const COLORS = [
  { value: "Red", label: "Red" },
  { value: "Blue", label: "Blue" },
  { value: "Green", label: "Green" },
];

function CompactSelect({
  name,
  label,
  items,
  value,
  onValueChange,
}: {
  name: string;
  label: string;
  items: { value: string; label: string }[];
  value: string;
  onValueChange: (next: string) => void;
}) {
  return (
    <VariantSelect
      name={name}
      value={value}
      onValueChange={(next) => {
        if (next) onValueChange(next);
      }}
      items={items}
    >
      <VariantSelectTrigger size="sm" aria-label={label}>
        <VariantSelectValue>
          {(selected: string) => (
            <VariantSelectOption>
              <VariantSelectName>{selected}</VariantSelectName>
            </VariantSelectOption>
          )}
        </VariantSelectValue>
        <VariantSelectIcon />
      </VariantSelectTrigger>
      <VariantSelectContent>
        {items.map((item) => (
          <VariantSelectItem key={item.value} value={item.value} label={item.label}>
            <VariantSelectOption>
              <VariantSelectName>{item.label}</VariantSelectName>
            </VariantSelectOption>
          </VariantSelectItem>
        ))}
      </VariantSelectContent>
    </VariantSelect>
  );
}

export const previews = [
  { label: "Step numbers", props: {} },
  { label: "Hash numbers", props: { numberStyle: "hash" } },
  { label: "Single unit", props: { initialTier: "buy-1" } },
];

/** Bundle selector with a per-unit VariantMatrix revealing size and color dropdowns for each unit in the pack. */
export default function UnitVariantMatrix({
  initialTier = "buy-2",
  numberStyle = "step",
}: {
  initialTier?: string | null;
  numberStyle?: VariantMatrixNumberStyle;
}) {
  const [tier, setTier] = useState<string | null>(initialTier);
  const [units, setUnits] = useState([
    { size: "S", color: "Red" },
    { size: "S", color: "Red" },
  ]);
  const [single, setSingle] = useState({ size: "S", color: "Red" });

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
          <VariantMatrix columns={2} numberStyle={numberStyle} aria-label="Choose options per unit">
            <VariantMatrixHeader>
              <VariantMatrixColumn>Select Size</VariantMatrixColumn>
              <VariantMatrixColumn>Select Color</VariantMatrixColumn>
            </VariantMatrixHeader>
            {units.map((unit, index) => (
              <VariantMatrixRow key={index} number={index + 1} active={index === 0} label={`Unit ${index + 1}`}>
                <VariantMatrixCell>
                  <CompactSelect
                    name={`unit_${index + 1}_size`}
                    label={`Unit ${index + 1} size`}
                    items={SIZES}
                    value={unit.size}
                    onValueChange={(next) =>
                      setUnits((prev) => prev.map((row, idx) => (idx === index ? { ...row, size: next } : row)))
                    }
                  />
                </VariantMatrixCell>
                <VariantMatrixCell>
                  <CompactSelect
                    name={`unit_${index + 1}_color`}
                    label={`Unit ${index + 1} color`}
                    items={COLORS}
                    value={unit.color}
                    onValueChange={(next) =>
                      setUnits((prev) => prev.map((row, idx) => (idx === index ? { ...row, color: next } : row)))
                    }
                  />
                </VariantMatrixCell>
              </VariantMatrixRow>
            ))}
          </VariantMatrix>
        </SelectorCardExtra>
        <SelectorCardLabel position="top-end" placement="outside" shape="rounded" variant="solid">
          Best deal
        </SelectorCardLabel>
      </SelectorCard>

      <SelectorCard value="buy-1" align="start">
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
        <SelectorCardExtra reveal="selected">
          <VariantMatrix columns={2} numberStyle={numberStyle} aria-label="Choose options">
            <VariantMatrixHeader>
              <VariantMatrixColumn>Select Size</VariantMatrixColumn>
              <VariantMatrixColumn>Select Color</VariantMatrixColumn>
            </VariantMatrixHeader>
            <VariantMatrixRow number={1} active label="Unit 1">
              <VariantMatrixCell>
                <CompactSelect
                  name="single_size"
                  label="Size"
                  items={SIZES}
                  value={single.size}
                  onValueChange={(next) => setSingle((prev) => ({ ...prev, size: next }))}
                />
              </VariantMatrixCell>
              <VariantMatrixCell>
                <CompactSelect
                  name="single_color"
                  label="Color"
                  items={COLORS}
                  value={single.color}
                  onValueChange={(next) => setSingle((prev) => ({ ...prev, color: next }))}
                />
              </VariantMatrixCell>
            </VariantMatrixRow>
          </VariantMatrix>
        </SelectorCardExtra>
      </SelectorCard>
    </SelectorGroup>
  );
}

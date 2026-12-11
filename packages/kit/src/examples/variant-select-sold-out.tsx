"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectLabel,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";

const sizes = [
  { value: "s", label: "Women S", available: true },
  { value: "m", label: "Women M", available: false },
  { value: "l", label: "Women L", available: true },
  { value: "xl", label: "Women XL", available: false },
];

// A sold-out size stays in the list so the shopper knows it exists; it is announced as unavailable and cannot be chosen.
/** A size select whose sold-out options stay visible, struck through with a neutral label, and disabled. */
export default function VariantSelectSoldOut() {
  const find = (value: string) => sizes.find((size) => size.value === value)!;
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="size" defaultValue="s" items={sizes}>
        <VariantSelectTrigger aria-label="Size">
          <VariantSelectValue>
            {(value: string) => (
              <VariantSelectOption>
                <VariantSelectInfo>
                  <VariantSelectName>{find(value).label}</VariantSelectName>
                </VariantSelectInfo>
              </VariantSelectOption>
            )}
          </VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {sizes.map((size) => (
            <VariantSelectItem key={size.value} value={size.value} label={size.label} disabled={!size.available}>
              <VariantSelectOption>
                <VariantSelectInfo>
                  <VariantSelectName>{size.label}</VariantSelectName>
                </VariantSelectInfo>
                {size.available ? null : <VariantSelectLabel variant="neutral">Sold out</VariantSelectLabel>}
              </VariantSelectOption>
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

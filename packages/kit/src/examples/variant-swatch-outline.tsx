"use client";

import {
  VariantSwatch,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
  VariantSwatchValue,
  type VariantSwatchProps,
} from "../primitives/variant-swatch";

const sizes = [
  { value: "7" },
  { value: "7.5" },
  { value: "8" },
  { value: "8.5" },
  { value: "9" },
  { value: "9.5" },
  { value: "10" },
  { value: "10.5", soldOut: true },
  { value: "11" },
  { value: "11.5", soldOut: true },
  { value: "12" },
  { value: "13" },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "Large", props: { size: "lg" } },
  { label: "Pill", props: { shape: "pill" } },
];

// A long run of sizes reads best as a grid: `columns` gives every size the same cell, and the chosen one gets a heavier border.
/** A four-column grid of outline size swatches whose chosen cell thickens its border in place. */
export default function VariantSwatchOutline({ size = "sm", shape = "box" }: { size?: VariantSwatchProps["size"]; shape?: VariantSwatchProps["shape"] }) {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <VariantSwatch name="size" defaultValue="9" variant="outline" size={size} shape={shape}>
        <VariantSwatchLabel>
          US size: <VariantSwatchValue />
        </VariantSwatchLabel>
        <VariantSwatchList columns={4}>
          {sizes.map((option) => (
            <VariantSwatchItem key={option.value} value={option.value} disabled={option.soldOut}>
              {option.value}
            </VariantSwatchItem>
          ))}
        </VariantSwatchList>
      </VariantSwatch>
    </div>
  );
}

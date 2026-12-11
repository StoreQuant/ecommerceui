"use client";

import {
  VariantSwatch,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
  VariantSwatchValue,
  type VariantSwatchProps,
} from "../primitives/variant-swatch";

const apparel = [{ value: "XS" }, { value: "S" }, { value: "M" }, { value: "L" }, { value: "XL", soldOut: true }, { value: "XXL" }];
const shoes = [{ value: "7" }, { value: "8" }, { value: "9" }, { value: "10" }, { value: "11" }, { value: "12", soldOut: true }];

export const previews = [
  { label: "Default", props: {} },
  { label: "Pill", props: { shape: "pill" } },
  { label: "Extra small", props: { size: "xs" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Shoe sizes", props: { sizes: "shoes" } },
];

// A sold-out size stays in the row, struck through, so the shopper knows it exists; it cannot be chosen.
/** Text size swatches in box and pill shapes across sizes, with a sold-out option struck through. */
export default function VariantSwatchSize({
  size = "sm",
  sizes = "apparel",
  shape = "box",
}: {
  size?: VariantSwatchProps["size"];
  sizes?: "apparel" | "shoes";
  shape?: VariantSwatchProps["shape"];
}) {
  const options = sizes === "shoes" ? shoes : apparel;
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <VariantSwatch name="size" defaultValue={sizes === "shoes" ? "9" : "M"} variant="text" size={size} shape={shape}>
        <VariantSwatchLabel>
          Size: <VariantSwatchValue />
        </VariantSwatchLabel>
        <VariantSwatchList>
          {options.map((option) => (
            <VariantSwatchItem key={option.value} value={option.value} disabled={option.soldOut}>
              {option.value}
            </VariantSwatchItem>
          ))}
        </VariantSwatchList>
      </VariantSwatch>
    </div>
  );
}

"use client";

import {
  VariantSwatch,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
  VariantSwatchValue,
  type VariantSwatchProps,
} from "../primitives/variant-swatch";
import { Placeholder } from "./_lib/placeholder";

const finishes = [
  { value: "walnut", label: "Walnut" },
  { value: "oak", label: "Oak" },
  { value: "ebony", label: "Ebony" },
  { value: "maple", label: "Maple" },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "Extra small", props: { size: "xs" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Sold out", props: { soldOut: ["ebony"] } },
];

// Each option is a thumbnail of the finish; pass your product image as the item's child.
/** Image thumbnail swatches for prints or finishes across sizes and with a sold-out option. */
export default function VariantSwatchImage({ size = "sm", soldOut = [] }: { size?: VariantSwatchProps["size"]; soldOut?: string[] }) {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <VariantSwatch name="finish" defaultValue="walnut" variant="image" size={size}>
        <VariantSwatchLabel>
          Finish: <VariantSwatchValue />
        </VariantSwatchLabel>
        <VariantSwatchList>
          {finishes.map((finish) => (
            <VariantSwatchItem key={finish.value} value={finish.value} label={finish.label} disabled={soldOut.includes(finish.value)}>
              <Placeholder ratio="square-1x1" />
            </VariantSwatchItem>
          ))}
        </VariantSwatchList>
      </VariantSwatch>
    </div>
  );
}

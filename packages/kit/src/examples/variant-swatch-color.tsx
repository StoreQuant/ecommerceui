"use client";

import {
  VariantSwatch,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
  VariantSwatchValue,
  type VariantSwatchProps,
} from "../primitives/variant-swatch";

type Color = { value: string; label: string; color: string; light?: boolean; soldOut?: boolean };

const colors: Color[] = [
  {
    value: "red",
    label: "Red",
    color: "oklch(61.22% 0.2082 22.24)",
  },
  {
    value: "cream",
    label: "Cream",
    color: "oklch(97.51% 0.0184 137.8)",
    light: true,
  },
  {
    value: "seafoam",
    label: "Seafoam",
    color: "oklch(85.42% 0.0517 199.29)",
    light: true,
  },
  {
    value: "blue",
    label: "Blue",
    color: "oklch(55.98% 0.0781 237.98)",
  },
  {
    value: "navy",
    label: "Navy",
    color: "oklch(32.76% 0.0678 257.27)",
  },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "Extra small", props: { size: "xs" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Sold out", props: { soldOut: ["seafoam"] } },
];

/** Color dot swatches across sizes and with a sold-out option, paired with the chosen color name. */
export default function VariantSwatchColor({ size = "sm", soldOut = [] }: { size?: VariantSwatchProps["size"]; soldOut?: string[] }) {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <VariantSwatch name="color" defaultValue="red" variant="color" size={size}>
        <VariantSwatchLabel>
          Color: <VariantSwatchValue />
        </VariantSwatchLabel>
        <VariantSwatchList>
          {colors.map((color) => (
            <VariantSwatchItem
              key={color.value}
              value={color.value}
              label={color.label}
              color={color.color}
              light={color.light}
              disabled={soldOut.includes(color.value)}
            />
          ))}
        </VariantSwatchList>
      </VariantSwatch>
    </div>
  );
}

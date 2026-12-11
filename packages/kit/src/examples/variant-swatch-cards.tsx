"use client";

import {
  VariantSwatch,
  VariantSwatchDescription,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
} from "../primitives/variant-swatch";

type Option = { value: string; label: string; color: string; light?: boolean; description: string };

const flavors: Option[] = [
  {
    value: "original",
    label: "Original",
    color: "oklch(49.17% 0.1904 259.8)",
    description: "Classic blend with hints of pineapple and vanilla",
  },
  {
    value: "citrus",
    label: "Citrus",
    color: "oklch(76.52% 0.1752 62.57)",
    light: true,
    description: "Bright and zesty with notes of orange and lemon",
  },
  {
    value: "berry",
    label: "Berry",
    color: "oklch(53.38% 0.1971 13.52)",
    description: "Sweet and tangy blend of strawberry and raspberry",
  },
];
const scents: Option[] = [
  {
    value: "lavender",
    label: "Lavender",
    color: "oklch(48.61% 0.1545 311.1)",
    description: "Calming floral scent with soothing undertones",
  },
  {
    value: "eucalyptus",
    label: "Eucalyptus",
    color: "oklch(66.29% 0.1602 152.37)",
    light: true,
    description: "Fresh and invigorating minty aroma",
  },
  {
    value: "vanilla",
    label: "Vanilla",
    color: "oklch(76.28% 0.1627 69.37)",
    light: true,
    description: "Warm and sweet with a creamy finish",
  },
  {
    value: "ocean",
    label: "Ocean Breeze",
    color: "oklch(52.02% 0.1107 242.56)",
    description: "Cool and refreshing aquatic notes",
  },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "Without description", props: { description: false } },
  { label: "Four options", props: { options: "scents" } },
  { label: "Sold out", props: { soldOut: ["berry"] } },
];

// Each flavor gets its own card; the chosen one fills with its color, and the line below describes it.
/** Card-style flavor or scent swatches whose chosen card fills with its color and updates a description line. */
export default function VariantSwatchCards({
  description = true,
  options = "flavors",
  soldOut = [],
}: {
  description?: boolean;
  options?: "flavors" | "scents";
  soldOut?: string[];
}) {
  const list = options === "scents" ? scents : flavors;
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <VariantSwatch name={options === "scents" ? "scent" : "flavor"} defaultValue={list[0]!.value} variant="card">
        <VariantSwatchLabel>{options === "scents" ? "Scent" : "Flavor"}</VariantSwatchLabel>
        <VariantSwatchList>
          {list.map((option) => (
            <VariantSwatchItem key={option.value} value={option.value} color={option.color} light={option.light} disabled={soldOut.includes(option.value)}>
              {option.label}
            </VariantSwatchItem>
          ))}
        </VariantSwatchList>
        {description ? <VariantSwatchDescription>{(value) => list.find((option) => option.value === value)?.description}</VariantSwatchDescription> : null}
      </VariantSwatch>
    </div>
  );
}

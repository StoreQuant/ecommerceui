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
    color: "oklch(43.23% 0.0687 194.91)",
    description: "Classic blend with hints of pineapple and vanilla",
  },
  {
    value: "citrus",
    label: "Citrus",
    color: "oklch(76.48% 0.168 58.96)",
    light: true,
    description: "Bright notes of orange and lemon",
  },
  {
    value: "tropical",
    label: "Tropical",
    color: "oklch(81.16% 0.1494 92.74)",
    light: true,
    description: "Exotic mango and passion fruit flavors",
  },
];
const colors: Option[] = [
  {
    value: "rose",
    label: "Rose",
    color: "oklch(53.13% 0.2015 5.62)",
    description: "Deep pink with a berry undertone",
  },
  {
    value: "sage",
    label: "Sage",
    color: "oklch(70.65% 0.0517 141.39)",
    light: true,
    description: "Muted green with earthy tones",
  },
  {
    value: "slate",
    label: "Slate",
    color: "oklch(52.21% 0.0359 227.88)",
    description: "Cool grey-blue neutral",
  },
  {
    value: "amber",
    label: "Amber",
    color: "oklch(75.54% 0.1777 59.69)",
    light: true,
    description: "Warm golden honey shade",
  },
  {
    value: "ivory",
    label: "Ivory",
    color: "oklch(93.22% 0.0226 87.15)",
    light: true,
    description: "Soft off-white cream",
  },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "Without description", props: { description: false } },
  { label: "Five options", props: { options: "colors" } },
  { label: "Sold out", props: { soldOut: ["tropical"] } },
];

// A compact row of chips for a few short names; the chosen chip fills with its color.
/** Compact chip swatches that fill with their color and wear a matching ring when chosen. */
export default function VariantSwatchChips({
  description = true,
  options = "flavors",
  soldOut = [],
}: {
  description?: boolean;
  options?: "flavors" | "colors";
  soldOut?: string[];
}) {
  const list = options === "colors" ? colors : flavors;
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <VariantSwatch name={options === "colors" ? "color" : "flavor"} defaultValue={list[0]!.value} variant="chip">
        <VariantSwatchLabel>{options === "colors" ? "Color" : "Flavor"}</VariantSwatchLabel>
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

"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectSwatch,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";

// `light` strengthens the dot's edge for a color close to white.
const colors = [
  { value: "red", label: "Red", color: "oklch(57% 0.2 27)" },
  { value: "cream", label: "Cream", color: "oklch(95% 0.03 90)", light: true },
  { value: "teal", label: "Teal", color: "oklch(60% 0.1 190)" },
  { value: "navy", label: "Navy", color: "oklch(30% 0.09 265)" },
];

function Row({ value }: { value: string }) {
  const color = colors.find((entry) => entry.value === value)!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo>
        <VariantSelectSwatch color={color.color} light={color.light} />
        <VariantSelectName>{color.label}</VariantSelectName>
      </VariantSelectInfo>
    </VariantSelectOption>
  );
}

/** Color options with a swatch dot before each name, including a pale shade that gets an edge. */
export default function VariantSelectSwatches() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="color" defaultValue="red" items={colors}>
        <VariantSelectTrigger aria-label="Color">
          <VariantSelectValue>{(value: string) => <Row value={value} />}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {colors.map((color) => (
            <VariantSelectItem key={color.value} value={color.value} label={color.label}>
              <Row value={color.value} />
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

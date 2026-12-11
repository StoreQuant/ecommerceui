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
import type { CSSProperties } from "react";

const sizes = [
  { value: "women-s", label: "Women S" },
  { value: "women-m", label: "Women M" },
  { value: "women-l", label: "Women L" },
];
const colors = [
  { value: "black", label: "Black", color: "oklch(22% 0 0)" },
  { value: "gray", label: "Gray", color: "oklch(65% 0.01 285)" },
  { value: "white", label: "White", color: "oklch(100% 0 0)", light: true },
];

// A two-pack: each item in the order takes a size and a color, which together name its SKU. The number's column is
// narrow, so on a 320px phone each select still holds its longest name on one line.
const grid: CSSProperties = { display: "grid", gridTemplateColumns: "var(--cui-space-8) minmax(0, 1fr) minmax(0, 1fr)", gap: "var(--cui-space-2)" };
const heading: CSSProperties = {
  color: "var(--cui-muted-foreground)",
  fontSize: "var(--cui-text-xs)",
  fontWeight: "var(--cui-weight-semibold)",
  lineHeight: "var(--cui-variant-select-description-line-height)",
};
const number: CSSProperties = {
  display: "grid",
  placeItems: "center",
  borderRadius: "var(--cui-radius-control)",
  background: "var(--cui-muted)",
  color: "var(--cui-muted-foreground)",
  fontSize: "var(--cui-text-sm)",
  fontWeight: "var(--cui-weight-semibold)",
};

type Item = { value: string; label: string; color?: string; light?: boolean };

function Choice({ name, label, items, defaultValue }: { name: string; label: string; items: Item[]; defaultValue: string }) {
  const content = (value: string) => {
    const item = items.find((entry) => entry.value === value)!;
    return (
      <VariantSelectOption>
        <VariantSelectInfo>
          {item.color ? <VariantSelectSwatch color={item.color} light={item.light} /> : null}
          <VariantSelectName>{item.label}</VariantSelectName>
        </VariantSelectInfo>
      </VariantSelectOption>
    );
  };
  return (
    <VariantSelect name={name} defaultValue={defaultValue} items={items}>
      <VariantSelectTrigger aria-label={label}>
        <VariantSelectValue>{content}</VariantSelectValue>
        <VariantSelectIcon />
      </VariantSelectTrigger>
      <VariantSelectContent>
        {items.map((item) => (
          <VariantSelectItem key={item.value} value={item.value} label={item.label}>
            {content(item.value)}
          </VariantSelectItem>
        ))}
      </VariantSelectContent>
    </VariantSelect>
  );
}

/** Side-by-side size and color selects repeated for each item in a two-pack. */
export default function VariantSelectGrid() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <div style={grid}>
        <div />
        <div style={heading}>Size</div>
        <div style={heading}>Color</div>
        {[1, 2].map((item) => (
          <div key={item} style={{ display: "contents" }}>
            <div style={number} aria-hidden="true">
              {item}
            </div>
            <Choice name={`item-${item}-size`} label={`Size for item ${item}`} items={sizes} defaultValue="women-s" />
            <Choice name={`item-${item}-color`} label={`Color for item ${item}`} items={colors} defaultValue={item === 1 ? "black" : "gray"} />
          </div>
        ))}
      </div>
    </div>
  );
}

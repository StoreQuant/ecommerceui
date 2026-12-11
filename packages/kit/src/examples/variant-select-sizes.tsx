"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
  type VariantSelectTriggerProps,
} from "../primitives/variant-select";

const flavors = [
  { value: "vanilla-bean", label: "Vanilla Bean" },
  { value: "dutch-chocolate", label: "Dutch Chocolate" },
  { value: "salted-caramel", label: "Salted Caramel" },
];

// The labels are the prop values; `md` is the default size.
export const previews = [
  { label: "sm", props: { size: "sm" } },
  { label: "md", props: { size: "md" } },
  { label: "lg", props: { size: "lg" } },
  { label: "xl", props: { size: "xl" } },
];

const row = (value: string) => (
  <VariantSelectOption>
    <VariantSelectInfo>
      <VariantSelectName>{flavors.find((flavor) => flavor.value === value)?.label}</VariantSelectName>
    </VariantSelectInfo>
  </VariantSelectOption>
);

/** Variant select triggers across the sm, md, lg and xl control heights. */
export default function VariantSelectSizes({ size = "md" }: { size?: VariantSelectTriggerProps["size"] }) {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="flavor" defaultValue="vanilla-bean" items={flavors}>
        <VariantSelectTrigger size={size} aria-label="Flavor">
          <VariantSelectValue>{row}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {flavors.map((flavor) => (
            <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
              {row(flavor.value)}
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

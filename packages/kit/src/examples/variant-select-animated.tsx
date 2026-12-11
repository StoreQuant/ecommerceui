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
  type VariantSelectLabelProps,
  type VariantSelectValueProps,
} from "../primitives/variant-select";

// A label takes Badge's variants: the option to notice, a plain fact, and scarcity.
const flavors: { value: string; label: string; badge: string; variant: VariantSelectLabelProps["variant"] }[] = [
  { value: "vanilla-bean", label: "Vanilla Bean", badge: "Best seller", variant: "accent" },
  { value: "salted-caramel", label: "Salted Caramel", badge: "New", variant: "outline" },
  { value: "pumpkin-spice", label: "Pumpkin Spice", badge: "Limited", variant: "urgency" },
];

export const previews = [
  { label: "Fade", props: { animation: "fade" } },
  { label: "Slide", props: { animation: "slide" } },
  { label: "Scale", props: { animation: "scale" } },
  { label: "No animation", props: { animation: "none" } },
];

function Row({ value }: { value: string }) {
  const flavor = flavors.find((entry) => entry.value === value)!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo>
        <VariantSelectName>{flavor.label}</VariantSelectName>
      </VariantSelectInfo>
      <VariantSelectLabel variant={flavor.variant}>{flavor.badge}</VariantSelectLabel>
    </VariantSelectOption>
  );
}

/** Options with accent, outline and urgency status labels and fade, slide or scale value transitions. */
export default function VariantSelectAnimated({ animation = "fade" }: { animation?: VariantSelectValueProps["animation"] }) {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="flavor" defaultValue="vanilla-bean" items={flavors}>
        <VariantSelectTrigger aria-label="Flavor">
          <VariantSelectValue animation={animation}>{(value: string) => <Row value={value} />}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {flavors.map((flavor) => (
            <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
              <Row value={flavor.value} />
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectDescription,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectLabel,
  VariantSelectMedia,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { Placeholder } from "./_lib/placeholder";

const flavors = [
  { value: "caramel", label: "Caramel", description: "Rich and smooth", badge: "Best seller" },
  { value: "vanilla", label: "Vanilla", description: "Light and sweet" },
  { value: "chocolate", label: "Chocolate", description: "Dark and bold" },
];

// One row for the trigger and the menu: the xl trigger draws its thumbnail large, a menu row one size down.
function Row({ value, bold }: { value: string; bold?: boolean }) {
  const flavor = flavors.find((entry) => entry.value === value)!;
  return (
    <VariantSelectOption variant="media">
      <VariantSelectInfo>
        <VariantSelectMedia>
          <Placeholder ratio="square-1x1" />
        </VariantSelectMedia>
        <VariantSelectInfo orientation="vertical">
          <VariantSelectName bold={bold}>{flavor.label}</VariantSelectName>
          <VariantSelectDescription>{flavor.description}</VariantSelectDescription>
        </VariantSelectInfo>
      </VariantSelectInfo>
      {flavor.badge ? <VariantSelectLabel variant="accent">{flavor.badge}</VariantSelectLabel> : null}
    </VariantSelectOption>
  );
}

/** An extra-large trigger and menu pairing a product thumbnail, description and accent status label. */
export default function VariantSelectRich() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="flavor" defaultValue="caramel" items={flavors}>
        <VariantSelectTrigger size="xl" aria-label="Flavor">
          <VariantSelectValue>{(value: string) => <Row value={value} />}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {flavors.map((flavor) => (
            <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
              <Row value={flavor.value} bold />
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

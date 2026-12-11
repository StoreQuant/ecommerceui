"use client";

import {
  VariantSelect,
  VariantSelectAmount,
  VariantSelectAside,
  VariantSelectContent,
  VariantSelectDescription,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectNote,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { money } from "./_lib/money";

// The price of each size and what one serving of it costs, both formatted by the store.
const sizes = [
  { value: "1-bag", label: "1 bag", description: "30 servings", price: 2999, unit: 100 },
  { value: "2-bags", label: "2 bags", description: "60 servings", price: 4999, unit: 83 },
  { value: "3-bags", label: "3 bags", description: "90 servings", price: 6499, unit: 72 },
];

function Row({ value, bold }: { value: string; bold?: boolean }) {
  const size = sizes.find((entry) => entry.value === value)!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo orientation="vertical">
        <VariantSelectName bold={bold}>{size.label}</VariantSelectName>
        <VariantSelectDescription>{size.description}</VariantSelectDescription>
      </VariantSelectInfo>
      <VariantSelectAside>
        <VariantSelectAmount>{money(size.price)}</VariantSelectAmount>
        <VariantSelectNote>{`${money(size.unit, 2)} / serving`}</VariantSelectNote>
      </VariantSelectAside>
    </VariantSelectOption>
  );
}

/** Size options pairing a name and serving count with a right-aligned price and per-serving note. */
export default function VariantSelectPricing() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="size" defaultValue="1-bag" items={sizes}>
        <VariantSelectTrigger size="lg" aria-label="Size">
          <VariantSelectValue>{(value: string) => <Row value={value} />}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {sizes.map((size) => (
            <VariantSelectItem key={size.value} value={size.value} label={size.label}>
              <Row value={size.value} bold />
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectPrice,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { money } from "./_lib/money";

// A mattress on sale: every size shows what it costs now and what it cost before, both formatted by the store.
const sizes = [
  { value: "twin", label: "Twin", price: 64900, compare: 79900 },
  { value: "queen", label: "Queen", price: 89900, compare: 109900 },
  { value: "king", label: "King", price: 109900, compare: 134900 },
];

function Row({ value }: { value: string }) {
  const size = sizes.find((entry) => entry.value === value)!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo>
        <VariantSelectName>{size.label}</VariantSelectName>
      </VariantSelectInfo>
      <VariantSelectPrice compare={money(size.compare)}>{money(size.price)}</VariantSelectPrice>
    </VariantSelectOption>
  );
}

/** Sale options displaying a struck-through original price beside the current price at the end edge. */
export default function VariantSelectComparePrice() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="size" defaultValue="queen" items={sizes}>
        <VariantSelectTrigger aria-label="Size">
          <VariantSelectValue>{(value: string) => <Row value={value} />}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {sizes.map((size) => (
            <VariantSelectItem key={size.value} value={size.value} label={size.label}>
              <Row value={size.value} />
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

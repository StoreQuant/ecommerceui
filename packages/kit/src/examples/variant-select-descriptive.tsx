"use client";

import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectDescription,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectLabel,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { money } from "./_lib/money";

// Each bundle's saving is against buying its pieces one by one; the store sends it formatted.
const bundles = [
  { value: "starter", label: "Starter Bundle", description: "Phone, case and charger", saving: 4500 },
  { value: "pro", label: "Pro Bundle", description: "Starter plus wireless earbuds", saving: 8000 },
  { value: "ultimate", label: "Ultimate Bundle", description: "Pro plus a 2-year warranty", saving: 12000 },
];

function Row({ value, bold }: { value: string; bold?: boolean }) {
  const bundle = bundles.find((entry) => entry.value === value)!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo orientation="vertical">
        <VariantSelectName bold={bold}>{bundle.label}</VariantSelectName>
        <VariantSelectDescription>{bundle.description}</VariantSelectDescription>
      </VariantSelectInfo>
      <VariantSelectLabel variant="sale">{`Save ${money(bundle.saving)}`}</VariantSelectLabel>
    </VariantSelectOption>
  );
}

/** A large trigger and menu showing a bundle name over its description with a sale saving label. */
export default function VariantSelectDescriptive() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="bundle" defaultValue="starter" items={bundles}>
        <VariantSelectTrigger size="lg" aria-label="Bundle">
          <VariantSelectValue>{(value: string) => <Row value={value} />}</VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {bundles.map((bundle) => (
            <VariantSelectItem key={bundle.value} value={bundle.value} label={bundle.label}>
              <Row value={bundle.value} bold />
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </div>
  );
}

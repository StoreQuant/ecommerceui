"use client";

import { useState } from "react";
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectField,
  VariantSelectFieldLabel,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectLabel,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const FLAVORS = [
  { value: "citrus-lime", label: "Citrus Surge", note: "Sour Lime" },
  { value: "blue-berry", label: "Frost Fuel", note: "Blue Raspberry" },
  { value: "cherry-tart", label: "Lava Punch", note: "Cherry Tart" },
];

function FlavorRow({ value }: { value: string }) {
  const flavor = FLAVORS.find((entry) => entry.value === value) ?? FLAVORS[0]!;
  return (
    <VariantSelectOption>
      <VariantSelectInfo>
        <VariantSelectName>{flavor.label}</VariantSelectName>
      </VariantSelectInfo>
      <VariantSelectLabel variant="neutral">{flavor.note}</VariantSelectLabel>
    </VariantSelectOption>
  );
}

export const previews = [
  { label: "Monthly", props: {} },
  { label: "One-time", props: { initialPlan: "one-time" } },
  { label: "Unselected", props: { initialPlan: null } },
];

/** Two-tier supply selector where choosing the subscription reveals two labeled flavor dropdowns with tasting-note chips. */
export default function FlavorDropdowns({ initialPlan = "monthly" }: { initialPlan?: string | null }) {
  const [plan, setPlan] = useState<string | null>(initialPlan);
  const [firstFlavor, setFirstFlavor] = useState("citrus-lime");
  const [secondFlavor, setSecondFlavor] = useState("blue-berry");

  return (
    <SelectorGroup aria-label="Supply plan" name="supply" value={plan} onValueChange={setPlan}>
      <SelectorCard value="monthly" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Monthly Supply</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(11740, 2)}</PriceCompare>
            <PriceAmount>{money(4999, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <VariantSelectField>
            <VariantSelectFieldLabel>#1 Flavor</VariantSelectFieldLabel>
            <VariantSelect
              name="flavor_1"
              value={firstFlavor}
              onValueChange={(next) => {
                if (next) setFirstFlavor(next);
              }}
              items={FLAVORS}
            >
              <VariantSelectTrigger>
                <VariantSelectValue>{(value: string) => <FlavorRow value={value} />}</VariantSelectValue>
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {FLAVORS.map((flavor) => (
                  <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
                    <FlavorRow value={flavor.value} />
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </VariantSelectField>
          <VariantSelectField>
            <VariantSelectFieldLabel>#2 Flavor</VariantSelectFieldLabel>
            <VariantSelect
              name="flavor_2"
              value={secondFlavor}
              onValueChange={(next) => {
                if (next) setSecondFlavor(next);
              }}
              items={FLAVORS}
            >
              <VariantSelectTrigger>
                <VariantSelectValue>{(value: string) => <FlavorRow value={value} />}</VariantSelectValue>
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {FLAVORS.map((flavor) => (
                  <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
                    <FlavorRow value={flavor.value} />
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </VariantSelectField>
        </SelectorCardExtra>
        <SelectorCardLabel position="top-end" placement="outside" shape="rounded" variant="sale">
          Best deal
        </SelectorCardLabel>
      </SelectorCard>

      <SelectorCard value="one-time">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>One-Time</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(5999, 2)}</PriceCompare>
            <PriceAmount>{money(4999, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

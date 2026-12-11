"use client";

import { Clock, Truck } from "lucide-react";
import { useState } from "react";
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectDescription,
  VariantSelectField,
  VariantSelectFieldLabel,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { Price, PriceAmount, PriceCompare, PriceGroup, PriceNote } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardDivider,
  SelectorCardExtra,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardNote,
  SelectorCardTitle,
  SelectorGroup,
  SelectorGroupHeading,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const GRINDS = [
  { value: "whole-bean", label: "Whole bean", description: "Grind fresh for any brew method" },
  { value: "filter", label: "Ground for filter", description: "Medium grind for drip and pour-over" },
  { value: "french-press", label: "Ground for French press", description: "Coarse grind for a full-bodied cup" },
  { value: "espresso", label: "Ground for espresso", description: "Fine grind for your espresso machine" },
];

function GrindPicker({
  name,
  value,
  onValueChange,
}: {
  name: string;
  value: string;
  onValueChange: (next: string) => void;
}) {
  return (
    <VariantSelectField>
      <VariantSelectFieldLabel>How do you brew?</VariantSelectFieldLabel>
      <VariantSelect
        name={name}
        value={value}
        onValueChange={(next) => {
          if (next) onValueChange(next);
        }}
        items={GRINDS}
      >
        <VariantSelectTrigger>
          <VariantSelectValue>
            {(selected: string) => (
              <VariantSelectOption>
                <VariantSelectName>{GRINDS.find((entry) => entry.value === selected)?.label}</VariantSelectName>
              </VariantSelectOption>
            )}
          </VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {GRINDS.map((grind) => (
            <VariantSelectItem key={grind.value} value={grind.value} label={grind.label}>
              <VariantSelectOption>
                <VariantSelectInfo orientation="vertical">
                  <VariantSelectName>{grind.label}</VariantSelectName>
                  <VariantSelectDescription>{grind.description}</VariantSelectDescription>
                </VariantSelectInfo>
              </VariantSelectOption>
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
    </VariantSelectField>
  );
}

export const previews = [
  { label: "Subscribe", props: {} },
  { label: "Single bag", props: { initialPlan: "once" } },
  { label: "Unselected", props: { initialPlan: null } },
];

/** Editorial coffee subscription selector with a solid savings header, revealed media and tasting notes, grind dropdown, divider, and subscription benefits. */
export default function CoffeeRitual({ initialPlan = "subscribe" }: { initialPlan?: string | null }) {
  const [plan, setPlan] = useState<string | null>(initialPlan);
  const [subGrind, setSubGrind] = useState("whole-bean");
  const [onceGrind, setOnceGrind] = useState("whole-bean");

  return (
    <SelectorGroup name="coffee_plan" value={plan} onValueChange={setPlan}>
      <SelectorGroupHeading>Make mornings a ritual</SelectorGroupHeading>
      <SelectorCard value="subscribe" align="start">
        <SelectorCardHeader variant="solid">{`Save ${money(400)} on every bag`}</SelectorCardHeader>
        <SelectorCardIndicator align="start" />
        <SelectorCardContent>
          <SelectorCardTitle>Subscribe &amp; save</SelectorCardTitle>
          <SelectorCardDescription density="sm">250 g · Every 4 weeks</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" layout="stacked" align="end">
            <PriceGroup>
              <PriceCompare>{money(2200)}</PriceCompare>
              <PriceAmount>{money(1800)}</PriceAmount>
            </PriceGroup>
            <PriceNote>per bag</PriceNote>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <SelectorCardMedia layout="full" ratio="video">
            <Placeholder ratio="wide-16x9" />
          </SelectorCardMedia>
          <SelectorCardNote tone="muted" size="sm">
            House Blend · Chocolate, caramel, a soft finish.
          </SelectorCardNote>
          <GrindPicker name="subscribe_grind" value={subGrind} onValueChange={setSubGrind} />
          <SelectorCardDivider />
          <SelectorCardFeatures>
            <SelectorCardFeature icon={<Truck />}>Free shipping on every delivery</SelectorCardFeature>
            <SelectorCardFeature icon={<Clock />}>Skip, pause or cancel before your next order</SelectorCardFeature>
          </SelectorCardFeatures>
        </SelectorCardExtra>
      </SelectorCard>

      <SelectorCard value="once" align="start">
        <SelectorCardIndicator align="start" />
        <SelectorCardContent>
          <SelectorCardTitle>Try a single bag</SelectorCardTitle>
          <SelectorCardDescription density="sm">250 g · One-time purchase</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" layout="stacked" align="end">
            <PriceAmount>{money(2200)}</PriceAmount>
            <PriceNote>per bag</PriceNote>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <GrindPicker name="once_grind" value={onceGrind} onValueChange={setOnceGrind} />
          <SelectorCardNote tone="muted" size="sm">
            Shipping calculated at checkout.
          </SelectorCardNote>
        </SelectorCardExtra>
      </SelectorCard>
    </SelectorGroup>
  );
}

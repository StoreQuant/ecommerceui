"use client";

import { useState } from "react";
import { Item, ItemActions, ItemContent, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectField,
  VariantSelectFieldLabel,
  VariantSelectIcon,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { Price, PriceAmount, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardExtra,
  SelectorCardFooter,
  SelectorCardIndicator,
  SelectorCardNote,
  SelectorCardTitle,
  SelectorGroup,
  SelectorGroupHeading,
} from "../selectors/selector";
import { money } from "./_lib/money";

const FREQUENCIES = [
  { value: "4w", label: "Every 4 weeks" },
  { value: "8w", label: "Every 8 weeks" },
];

export const previews = [
  { label: "Subscribe", props: {} },
  { label: "One-time", props: { initialPlan: "once" } },
  { label: "Unselected", props: { initialPlan: null } },
];

/** Subscription and one-time delivery cards with a group heading, frequency picker, quantity stepper, and selected-only footer note. */
export default function CustomDeliveryControls({ initialPlan = "monthly" }: { initialPlan?: string | null }) {
  const [plan, setPlan] = useState<string | null>(initialPlan);
  const [frequency, setFrequency] = useState("4w");
  const [subQty, setSubQty] = useState(1);
  const [onceQty, setOnceQty] = useState(1);

  return (
    <SelectorGroup name="delivery" value={plan} onValueChange={setPlan}>
      <SelectorGroupHeading>Choose your delivery</SelectorGroupHeading>
      <SelectorCard value="monthly" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Subscribe &amp; save</SelectorCardTitle>
          <SelectorCardDescription>{`Save ${money(400)} per item`}</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>
              {money(1800)}
              <PriceSuffix>/item</PriceSuffix>
            </PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <VariantSelectField>
            <VariantSelectFieldLabel>Delivery frequency</VariantSelectFieldLabel>
            <VariantSelect
              name="frequency"
              value={frequency}
              onValueChange={(next) => {
                if (next) setFrequency(next);
              }}
              items={FREQUENCIES}
            >
              <VariantSelectTrigger>
                <VariantSelectValue>
                  {(value: string) => (
                    <VariantSelectOption>
                      <VariantSelectName>{FREQUENCIES.find((f) => f.value === value)?.label}</VariantSelectName>
                    </VariantSelectOption>
                  )}
                </VariantSelectValue>
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {FREQUENCIES.map((item) => (
                  <VariantSelectItem key={item.value} value={item.value} label={item.label}>
                    <VariantSelectOption>
                      <VariantSelectName>{item.label}</VariantSelectName>
                    </VariantSelectOption>
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </VariantSelectField>
          <Item variant="plain" size="sm">
            <ItemContent>
              <ItemTitle>Quantity</ItemTitle>
            </ItemContent>
            <ItemActions>
              <QuantityStepper
                label="Subscription quantity"
                name="subscription_quantity"
                value={subQty}
                min={1}
                max={3}
                removeAtMin={false}
                onValueChange={setSubQty}
              />
            </ItemActions>
          </Item>
          <SelectorCardNote>
            <strong>A plan that fits.</strong> Change your delivery before your next order.
          </SelectorCardNote>
        </SelectorCardExtra>
        <SelectorCardFooter variant="plain" reveal="selected">
          <div style={{ display: "grid", gap: "var(--cui-space-1)" }}>
            <strong>Delivery details</strong>
            <span>Your chosen schedule applies to every item.</span>
          </div>
        </SelectorCardFooter>
      </SelectorCard>

      <SelectorCard value="once" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>One-time delivery</SelectorCardTitle>
          <SelectorCardDescription>No recurring orders.</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>
              {money(2200)}
              <PriceSuffix>/item</PriceSuffix>
            </PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <Item variant="plain" size="sm">
            <ItemContent>
              <ItemTitle>Quantity</ItemTitle>
            </ItemContent>
            <ItemActions>
              <QuantityStepper
                label="One-time quantity"
                name="onetime_quantity"
                value={onceQty}
                min={1}
                max={3}
                removeAtMin={false}
                onValueChange={setOnceQty}
              />
            </ItemActions>
          </Item>
        </SelectorCardExtra>
      </SelectorCard>
    </SelectorGroup>
  );
}

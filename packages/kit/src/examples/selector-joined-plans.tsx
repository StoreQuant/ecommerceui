"use client";

import { Item, ItemActions, ItemContent, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Price, PriceAmount, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { useState } from "react";
import { money } from "./_lib/money";

/** Joined subscription and one-time plans where choosing the subscription reveals a bottle quantity stepper. */
export default function JoinedPlans() {
  const [plan, setPlan] = useState("subscribe");
  // The revealed row unmounts when its card is not chosen, so its value lives here.
  const [bottles, setBottles] = useState(2);
  return (
    <SelectorGroup aria-label="Plan" name="plan" value={plan} onValueChange={setPlan} layout="joined">
      <SelectorCard value="subscribe">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Subscribe &amp; save 20%</SelectorCardTitle>
          <SelectorCardDescription>Delivered monthly. Skip or cancel anytime.</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>
              {money(2796)}
              <PriceSuffix>/bottle</PriceSuffix>
            </PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected">
          <Item variant="plain" size="sm">
            <ItemContent>
              <ItemTitle>Bottles per delivery</ItemTitle>
            </ItemContent>
            <ItemActions>
              <QuantityStepper label="Bottles" name="bottles" value={bottles} min={1} max={6} onValueChange={setBottles} size="sm" />
            </ItemActions>
          </Item>
        </SelectorCardExtra>
      </SelectorCard>
      <SelectorCard value="once">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>One-time purchase</SelectorCardTitle>
          <SelectorCardDescription>A single delivery.</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>
              {money(3495)}
              <PriceSuffix>/bottle</PriceSuffix>
            </PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

"use client";

import { Badge } from "../primitives/badge";
import { Price, PriceAmount, PriceCompare, PriceGroup, PriceSavings, PriceUnit } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const tiers = [
  { value: "1-month", title: "1-month supply", servings: 30, save: "Save 25%", compare: 6000, price: 4500, unit: 150 },
  { value: "3-month", title: "3-month supply", servings: 90, save: "Save 35%", compare: 18000, price: 11700, unit: 130, badge: "Most popular" },
  { value: "6-month", title: "6-month supply", servings: 180, save: "Save 45%", compare: 36000, price: 19800, unit: 110 },
];

/** Controlled supply tiers inside a fieldset with thumbnails, savings and per-serving prices. */
export default function SupplyTiers() {
  const [supply, setSupply] = useState("3-month");
  return (
    <fieldset style={{ margin: 0, padding: 0, border: 0, minInlineSize: 0 }}>
      <legend style={{ padding: 0, marginBlockEnd: "var(--cui-space-3)", fontSize: "var(--cui-text-lg)", fontWeight: "var(--cui-weight-bold)" }}>Choose your supply</legend>
      <SelectorGroup name="supply" value={supply} onValueChange={setSupply}>
        {tiers.map((tier) => (
          <SelectorCard key={tier.value} value={tier.value}>
            <SelectorCardIndicator />
            <SelectorCardMedia>
              <Placeholder ratio="square-1x1" />
            </SelectorCardMedia>
            <SelectorCardContent>
              <SelectorCardTitle>
                {tier.title}
                {tier.badge ? <Badge variant="accent" size="sm">{tier.badge}</Badge> : null}
              </SelectorCardTitle>
              <SelectorCardDescription>
                {tier.servings} servings
                <PriceSavings>{tier.save}</PriceSavings>
              </SelectorCardDescription>
            </SelectorCardContent>
            <SelectorCardAside>
              <Price variant="display" layout="stacked" align="end">
                <PriceGroup>
                  <PriceCompare>{money(tier.compare)}</PriceCompare>
                  <PriceAmount>{money(tier.price)}</PriceAmount>
                </PriceGroup>
                <PriceUnit>{`${money(tier.unit, 2)}/serving`}</PriceUnit>
              </Price>
            </SelectorCardAside>
          </SelectorCard>
        ))}
      </SelectorGroup>
    </fieldset>
  );
}

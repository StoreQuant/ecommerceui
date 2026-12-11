"use client";

import { useState } from "react";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

export const previews = [
  { label: "Default", props: {} },
  { label: "Crossed perks", props: { showCrossed: true } },
];

/** Three subscription supply tiers with bold lead-in benefit phrases and stacked strikethrough pricing. */
export default function BoldLeadFeatures({ showCrossed = false }: { showCrossed?: boolean }) {
  const [tier, setTier] = useState("6-month");

  return (
    <SelectorGroup aria-label="Supply tier" name="supply" value={tier} onValueChange={setTier}>
      <SelectorCard value="6-month" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>6 Month Supply</SelectorCardTitle>
          <SelectorCardFeatures>
            <SelectorCardFeature>
              <strong>Save 62% OFF</strong> - Locked for Life
            </SelectorCardFeature>
            <SelectorCardFeature>
              <strong>FREE Shipping</strong> - {`Normally ${money(699, 2)}`}
            </SelectorCardFeature>
            <SelectorCardFeature>
              <strong>Free Welcome Kit with Your First Order</strong>
            </SelectorCardFeature>
          </SelectorCardFeatures>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" layout="stacked" align="end">
            <PriceCompare>{money(4495, 2)}</PriceCompare>
            <PriceAmount>{money(1695, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>

      <SelectorCard value="3-bottles" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>3 Bottles</SelectorCardTitle>
          <SelectorCardFeatures>
            <SelectorCardFeature>
              <strong>Save 42% OFF</strong> - 3-month supply
            </SelectorCardFeature>
            <SelectorCardFeature>
              <strong>FREE Shipping</strong> - {`Normally ${money(699, 2)}`}
            </SelectorCardFeature>
            {showCrossed ? <SelectorCardFeature state="crossed">Free Welcome Kit</SelectorCardFeature> : null}
          </SelectorCardFeatures>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" layout="stacked" align="end">
            <PriceCompare>{money(2995, 2)}</PriceCompare>
            <PriceAmount>{money(1995, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>

      <SelectorCard value="1-bottle" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>1 Bottle</SelectorCardTitle>
          <SelectorCardFeatures>
            <SelectorCardFeature>Single bottle, one-time purchase</SelectorCardFeature>
            <SelectorCardFeature>Standard shipping rates apply</SelectorCardFeature>
            {showCrossed ? <SelectorCardFeature state="crossed">Free Welcome Kit</SelectorCardFeature> : null}
          </SelectorCardFeatures>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" align="end">
            <PriceAmount>{money(1695, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

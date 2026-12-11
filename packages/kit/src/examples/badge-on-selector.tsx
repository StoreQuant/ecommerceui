"use client";

import { Badge } from "../primitives/badge";
import { Price, PriceAmount } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { useState } from "react";
import { money } from "./_lib/money";

const PACKS = [
  { value: "1", title: "1 Bottle", note: "Try it", each: null, price: 3900 },
  { value: "3", title: "3 Bottles", note: null, each: 3300, price: 9900, badge: <Badge variant="accent" size="sm">Most popular</Badge> },
  { value: "6", title: "6 Bottles", note: null, each: 2900, price: 17400, badge: <Badge variant="accent" size="sm">Best value</Badge> },
];

/** Small accent badges ranking pack tiers inside selector card titles. */
export default function BadgeOnSelector() {
  const [pack, setPack] = useState("3");
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <SelectorGroup name="pack" value={pack} onValueChange={setPack} aria-label="Pack size">
        {PACKS.map((option) => (
          <SelectorCard key={option.value} value={option.value}>
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>
                {option.title}
                {option.badge}
              </SelectorCardTitle>
              <SelectorCardDescription>{option.each ? `${money(option.each)} each` : option.note}</SelectorCardDescription>
            </SelectorCardContent>
            <SelectorCardAside>
              <Price>
                <PriceAmount>{money(option.price)}</PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCard>
        ))}
      </SelectorGroup>
    </div>
  );
}

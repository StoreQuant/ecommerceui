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
  { value: "1", title: "1 Bottle", note: "Try it", price: 3900, popular: false },
  { value: "3", title: "3 Bottles", note: `${money(3300)} each`, price: 9900, popular: true },
  { value: "6", title: "6 Bottles", note: `${money(2900)} each`, price: 17400, popular: false },
];

/** A "Most popular" badge in the brand's popular color, which stays put when the chosen ring is another color. */
export default function BadgePopular() {
  const [pack, setPack] = useState("1");
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <SelectorGroup name="pack" value={pack} onValueChange={setPack} aria-label="Pack size">
        {PACKS.map((option) => (
          <SelectorCard key={option.value} value={option.value}>
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>
                {option.title}
                {option.popular ? (
                  <Badge variant="popular" size="sm">
                    Most popular
                  </Badge>
                ) : null}
              </SelectorCardTitle>
              <SelectorCardDescription>{option.note}</SelectorCardDescription>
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

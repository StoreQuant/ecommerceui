"use client";

import { Badge } from "../primitives/badge";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import { type CommerceStyle } from "../primitives/tokens";
import { AnimatedPrice, Price, PriceAmount, PriceCompare, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { useState } from "react";
import { money } from "./_lib/money";
import { ArrowIcon } from "./_lib/icons";

export const ownsForm = true;

const PER_BAG = { 1: 3595, 2: 2995, 3: 2495 } as const;
type Bags = keyof typeof PER_BAG;
const SUBSCRIBE_OFF = 0.2;
const CREAMER = 800;

// A fieldset without the browser's frame, and a legend that starts on the cards' edge.
const section = { margin: 0, padding: 0, border: 0, minInlineSize: 0 } as const;
const legend = { padding: 0, marginBlockEnd: "var(--cui-space-2)", fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-bold)" } as const;
// Three quantity tiles stay side by side on a 320px phone inside its gutters, on an 84px column minimum with the mark
// hidden (the ring says which is chosen). Their text is centered, so the inline padding is only the least room it
// keeps from the frame: at 4px "$28.76/bag" stays on one line in the narrowest column. The price sits on the
// description's 18px line, so a tile is exactly as tall as a delivery card.
const tiles: CommerceStyle = {
  "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)",
  "--cui-card-padding-x": "var(--cui-space-1)",
  "--cui-selector-price-line-height": "calc(1em + var(--cui-space-1))",
};

/** Quantity, delivery cadence, a one-time add-on and an animated total, submitted as one form. */
export default function BuyBox() {
  const [bags, setBags] = useState<Bags>(2);
  const [purchase, setPurchase] = useState("subscribe");
  const [creamer, setCreamer] = useState(false);
  const factor = purchase === "subscribe" ? 1 - SUBSCRIBE_OFF : 1;
  const box = PER_BAG[bags] * bags;
  const addOn = creamer ? CREAMER : 0;
  return (
    <form style={{ display: "grid", gap: "var(--cui-space-4)" }} onSubmit={(event) => event.preventDefault()}>
      <fieldset style={section}>
        <legend style={legend}>Quantity</legend>
        <SelectorGroup name="bags" value={String(bags)} onValueChange={(value) => setBags(Number(value) as Bags)} layout="grid" columns={3} style={tiles}>
          {([1, 2, 3] as const).map((count) => (
            <SelectorCard key={count} value={String(count)} orientation="column">
              <SelectorCardIndicator hidden />
              <SelectorCardContent>
                <SelectorCardTitle>
                  {count} {count === 1 ? "bag" : "bags"}
                </SelectorCardTitle>
              </SelectorCardContent>
              <SelectorCardAside>
                {/* What a bag costs with the delivery chosen below. */}
                <Price variant="display" size="sm" align="center">
                  <PriceAmount>
                    {money(Math.round(PER_BAG[count] * factor), 2)}
                    <PriceSuffix>/bag</PriceSuffix>
                  </PriceAmount>
                </Price>
              </SelectorCardAside>
              {count === 3 ? (
                <SelectorCardLabel position="top-center">
                  Best deal
                </SelectorCardLabel>
              ) : null}
            </SelectorCard>
          ))}
        </SelectorGroup>
      </fieldset>
      <fieldset style={section}>
        <legend style={legend}>Delivery</legend>
        <SelectorGroup name="purchase" value={purchase} onValueChange={setPurchase}>
          <SelectorCard value="subscribe">
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>
                Subscribe
                <Badge variant="solid" size="sm">
                  Save 20%
                </Badge>
              </SelectorCardTitle>
              {/* A no-break space keeps the second sentence whole where a narrow card wraps the line. */}
              <SelectorCardDescription>Every month. Cancel{"\u00A0"}anytime.</SelectorCardDescription>
            </SelectorCardContent>
            <SelectorCardAside>
              {/* The original price over the price paid: half the width of the pair on one line, so the title keeps its badge beside it on a phone. */}
              <Price layout="stacked" align="end">
                <PriceCompare>{money(box, 2)}</PriceCompare>
                <PriceAmount>{money(Math.round(box * (1 - SUBSCRIBE_OFF)), 2)}</PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCard>
          <SelectorCard value="once">
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>Buy once</SelectorCardTitle>
              <SelectorCardDescription>One delivery. No{"\u00A0"}subscription.</SelectorCardDescription>
            </SelectorCardContent>
            <SelectorCardAside>
              <Price align="end">
                <PriceAmount>{money(box, 2)}</PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCard>
        </SelectorGroup>
      </fieldset>
      <fieldset style={section}>
        <legend style={legend}>Add to your order</legend>
        <SelectorCard type="checkbox" name="addon" value="creamer" checked={creamer} onCheckedChange={setCreamer}>
          <SelectorCardIndicator />
          <SelectorCardContent>
            <SelectorCardTitle>Coconut creamer</SelectorCardTitle>
            <SelectorCardDescription>One-time purchase</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price align="end">
              <PriceAmount>{`+${money(CREAMER, 2)}`}</PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      </fieldset>
      <Button type="submit" block size="xl">
        <ButtonText>Add to cart</ButtonText>
        {/* The struck-through total is the same order without the subscriber discount. */}
        <ButtonPrice compare={purchase === "subscribe" ? money(box + addOn, 2) : undefined}>
          <AnimatedPrice value={money(Math.round(box * factor) + addOn, 2)} />
        </ButtonPrice>
        <ButtonIcon position="end">
          <ArrowIcon />
        </ButtonIcon>
      </Button>
    </form>
  );
}

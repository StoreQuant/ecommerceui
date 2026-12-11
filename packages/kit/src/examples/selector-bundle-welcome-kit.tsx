"use client";

import { useState } from "react";
import { Gift, GiftBadge, GiftInfo, GiftList, GiftMedia, GiftStatus, GiftTitle } from "../widgets/gift";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDivider,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardProduct,
  SelectorCardProductQuantity,
  SelectorCardProducts,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const PRODUCTS = [
  { name: "Daily Renewal Serum", qty: 6, price: 8995, compare: 13495 },
  { name: "Overnight Repair Cream", qty: 3, price: 2995, compare: 4495 },
];

const GIFTS = [
  { name: "Renewal Serum Mini", compare: 3495 },
  { name: "Repair Cream Mini", compare: 2495 },
  { name: "Travel Pouch", compare: 1995 },
];

export const previews = [
  { label: "Locked kit", props: {} },
  { label: "Unlocked kit", props: { unlocked: true } },
  { label: "1 bottle", props: { initialTier: "1-bottle" } },
];

/** Two-tier supply selector where the multi-month bundle reveals its included products, a labeled welcome-kit divider, and a three-card gift row. */
export default function BundleWelcomeKit({
  initialTier = "6-month",
  unlocked = false,
}: {
  initialTier?: string | null;
  unlocked?: boolean;
}) {
  const [tier, setTier] = useState<string | null>(initialTier);

  return (
    <SelectorGroup aria-label="Supply" name="supply" value={tier} onValueChange={setTier}>
      <SelectorCard value="6-month" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>6 Month Supply</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(17970, 2)}</PriceCompare>
            <PriceAmount>{money(11995, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardProducts reveal="selected">
          {PRODUCTS.map((product) => (
            <SelectorCardProduct key={product.name}>
              <SelectorCardMedia>
                <Placeholder ratio="square-1x1" />
              </SelectorCardMedia>
              <span>
                <SelectorCardProductQuantity>{`${product.qty} × `}</SelectorCardProductQuantity>
                {product.name}
              </span>
              <Price variant="display" layout="stacked" align="end" size="sm">
                <PriceAmount>{money(product.price, 2)}</PriceAmount>
                <PriceCompare>{money(product.compare, 2)}</PriceCompare>
              </Price>
            </SelectorCardProduct>
          ))}
        </SelectorCardProducts>
        <SelectorCardExtra reveal="selected">
          <SelectorCardDivider>{`FREE WELCOME KIT - ${money(7995, 2)} VALUE`}</SelectorCardDivider>
          <GiftList variant="card" media="landscape" columns={3} aria-label="Free welcome kit">
            {GIFTS.map((gift) => (
              <Gift key={gift.name} unlocked={unlocked} render={<div />}>
                <GiftTitle>{gift.name}</GiftTitle>
                <GiftBadge variant="solid" position="full" comparePosition="end" compare={money(gift.compare, 2)}>
                  Free
                </GiftBadge>
                <GiftMedia>
                  <Placeholder ratio="landscape-3x2" />
                </GiftMedia>
                <GiftInfo />
                {unlocked ? null : <GiftStatus>Locked</GiftStatus>}
              </Gift>
            ))}
          </GiftList>
        </SelectorCardExtra>
      </SelectorCard>

      <SelectorCard value="1-bottle">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>1 Bottle</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>{money(3495, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

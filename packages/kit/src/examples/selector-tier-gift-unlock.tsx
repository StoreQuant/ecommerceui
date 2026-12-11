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
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardHeader,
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

const GIFTS = [
  { name: "Renewal Serum Mini", compare: 595 },
  { name: "Repair Cream Mini", compare: 595 },
  { name: "Travel Pouch", compare: 595 },
];

const THREE_BOTTLE_PRODUCTS = [
  { name: "Daily Renewal Serum", qty: 2, price: 5995, compare: 6990 },
  { name: "Overnight Repair Cream", qty: 1, price: 2995, compare: 3495 },
];

const ONE_BOTTLE_PRODUCTS = [{ name: "Daily Renewal Serum", qty: 1, price: 3495, compare: 4495 }];

export const previews = [
  { label: "6 month", props: {} },
  { label: "Unlocked gifts", props: { unlocked: true } },
  { label: "3 bottles", props: { initialTier: "3-bottles" } },
];

/** Three-tier subscription selector where the flagship plan opens a welcome-kit gift row and lower tiers reveal their included products. */
export default function TierGiftUnlock({
  initialTier = "6-month",
  unlocked = false,
}: {
  initialTier?: string | null;
  unlocked?: boolean;
}) {
  const [tier, setTier] = useState<string | null>(initialTier);

  return (
    <SelectorGroup aria-label="Supply tier" name="supply" value={tier} onValueChange={setTier}>
      <SelectorCard value="6-month" align="start">
        <SelectorCardHeader variant="solid" justify="center">
          Subscribe &amp; save 62% first order
        </SelectorCardHeader>
        <SelectorCardIndicator align="start" />
        <SelectorCardContent>
          <SelectorCardTitle>6 Month Supply</SelectorCardTitle>
          <SelectorCardFeatures>
            <SelectorCardFeature>Free Welcome Kit with Your First Order</SelectorCardFeature>
            <SelectorCardFeature>Save 25% OFF - Locked for Life</SelectorCardFeature>
            <SelectorCardFeature>Pause, Skip, or Cancel Anytime</SelectorCardFeature>
          </SelectorCardFeatures>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" layout="stacked" align="end">
            <PriceCompare>{money(17970, 2)}</PriceCompare>
            <PriceAmount>{money(11995, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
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

      <SelectorCard value="3-bottles" align="start">
        <SelectorCardIndicator align="start" />
        <SelectorCardContent>
          <SelectorCardTitle>3 Bottles</SelectorCardTitle>
          <SelectorCardFeatures>
            <SelectorCardFeature>One-time purchase</SelectorCardFeature>
            <SelectorCardFeature>{`Ships free over ${money(5000)}`}</SelectorCardFeature>
          </SelectorCardFeatures>
        </SelectorCardContent>
        <SelectorCardAside align="start">
          <Price variant="display" layout="stacked" align="end">
            <PriceCompare>{money(10485, 2)}</PriceCompare>
            <PriceAmount>{money(8995, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardProducts reveal="selected">
          {THREE_BOTTLE_PRODUCTS.map((product) => (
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
      </SelectorCard>

      <SelectorCard value="1-bottle" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>1 Bottle</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>{money(3495, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardProducts reveal="selected">
          {ONE_BOTTLE_PRODUCTS.map((product) => (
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
      </SelectorCard>
    </SelectorGroup>
  );
}

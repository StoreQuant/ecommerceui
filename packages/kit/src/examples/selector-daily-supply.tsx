"use client";

import { Check, Truck } from "lucide-react";
import { useState } from "react";
import { Price, PriceAmount, PriceNote } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardFooter,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
  SelectorGroupHeading,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const TIERS = [
  {
    value: "30",
    title: "30 days",
    bottles: "1 bottle",
    price: 3600,
    daily: 120,
    label: null,
    shipping: "Dispatches in 2–3 days · shipping at checkout",
    savings: "One-time purchase · no renewals",
  },
  {
    value: "60",
    title: "60 days",
    bottles: "2 bottles",
    price: 6000,
    daily: 100,
    label: null,
    shipping: "Free shipping · dispatches in 2–3 days",
    savings: `Save ${money(1200)} · one-time purchase, no renewals`,
  },
  {
    value: "90",
    title: "90 days",
    bottles: "3 bottles",
    price: 8100,
    daily: 90,
    label: "Best value · Save 25%",
    shipping: "Free shipping · dispatches in 2–3 days",
    savings: `Save ${money(2700)} · one-time purchase, no renewals`,
  },
];

export const previews = [
  { label: "90 days", props: {} },
  { label: "30 days", props: { initialTier: "30" } },
  { label: "Unselected", props: { initialTier: null } },
];

/** Three supply tiers with small check-circle indicators, thumbnails tucked beside the price rail, and selected-only delivery perks. */
export default function DailySupply({ initialTier = "90" }: { initialTier?: string | null }) {
  const [tier, setTier] = useState<string | null>(initialTier);

  return (
    <SelectorGroup name="daily_supply" value={tier} onValueChange={setTier} spacing="lg">
      <SelectorGroupHeading>Make it a daily ritual</SelectorGroupHeading>
      {TIERS.map((entry) => (
        <SelectorCard key={entry.value} value={entry.value}>
          <SelectorCardIndicator appearance="check" size="sm" />
          <SelectorCardContent>
            <SelectorCardTitle>{entry.title}</SelectorCardTitle>
            <SelectorCardDescription>{entry.bottles}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardMedia>
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          <SelectorCardAside>
            <Price variant="display" layout="stacked" align="end">
              <PriceAmount>{money(entry.price)}</PriceAmount>
              <PriceNote>{`${money(entry.daily, 2)} / day`}</PriceNote>
            </Price>
          </SelectorCardAside>
          <SelectorCardFooter variant="plain" reveal="selected">
            <SelectorCardFeatures>
              <SelectorCardFeature icon={<Truck />}>{entry.shipping}</SelectorCardFeature>
              <SelectorCardFeature icon={<Check />}>{entry.savings}</SelectorCardFeature>
            </SelectorCardFeatures>
          </SelectorCardFooter>
          {entry.label ? (
            <SelectorCardLabel position="top-end" placement="overlap" shape="pill">
              {entry.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

"use client";

import { useState } from "react";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
  SelectorGroupHeading,
} from "../selectors/selector";
import { money } from "./_lib/money";

export const previews = [
  { label: "Monthly", props: {} },
  { label: "One-time", props: { initialPlan: "one-time" } },
  { label: "Unselected", props: { initialPlan: null } },
];

/** Two-tier bundle list with a group heading and a per-unit subtitle that reveals only when the featured plan is chosen. */
export default function HeadingRevealSubtitle({ initialPlan = "monthly" }: { initialPlan?: string | null }) {
  const [plan, setPlan] = useState<string | null>(initialPlan);

  return (
    <SelectorGroup name="plan" value={plan} onValueChange={setPlan}>
      <SelectorGroupHeading>Choose your supply plan</SelectorGroupHeading>
      <SelectorCard value="monthly" align="start">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Monthly Supply</SelectorCardTitle>
          <SelectorCardDescription reveal="selected">{`Best Deal: ${money(4999, 2)}/month`}</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(11740, 2)}</PriceCompare>
            <PriceAmount>{money(4999, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardLabel position="top-end" placement="outside" shape="rounded" variant="sale">
          Best deal
        </SelectorCardLabel>
      </SelectorCard>

      <SelectorCard value="one-time">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>One-Time</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(5999, 2)}</PriceCompare>
            <PriceAmount>{money(4999, 2)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

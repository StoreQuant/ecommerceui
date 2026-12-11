"use client";

import { useState } from "react";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardEyebrow,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardNote,
  SelectorCardTitle,
  SelectorGroup,
  SelectorGroupHeading,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const RITUALS = [
  {
    value: "daily-duo",
    eyebrow: "2 daily essentials",
    title: "Daily duo",
    subtitle: "Cleanse + replenish",
    price: 4800,
    compare: 5600,
    note: `Save ${money(800)} on the pair`,
    label: null,
  },
  {
    value: "full-ritual",
    eyebrow: "3 daily essentials",
    title: "Full ritual",
    subtitle: "Cleanse, treat + soften",
    price: 7200,
    compare: 9200,
    note: `Save ${money(2000)} + free delivery`,
    label: "Our pick",
  },
];

export const previews = [
  { label: "Full ritual", props: {} },
  { label: "Daily duo", props: { initialRitual: "daily-duo" } },
  { label: "Unselected", props: { initialRitual: null } },
];

/** Two-column skincare bundle grid with square full-width artwork, uppercase eyebrows, current-first pricing, and muted savings notes. */
export default function SkincareRitual({ initialRitual = "full-ritual" }: { initialRitual?: string | null }) {
  const [ritual, setRitual] = useState<string | null>(initialRitual);

  return (
    <SelectorGroup name="ritual" value={ritual} onValueChange={setRitual} layout="grid" columns={2}>
      <SelectorGroupHeading>Your skin. Your daily ritual.</SelectorGroupHeading>
      {RITUALS.map((entry) => (
        <SelectorCard key={entry.value} value={entry.value} orientation="column" size="sm">
          <SelectorCardIndicator hidden />
          <SelectorCardMedia layout="full" ratio="square">
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          <SelectorCardContent justify="center">
            <SelectorCardEyebrow>{entry.eyebrow}</SelectorCardEyebrow>
            <SelectorCardTitle>{entry.title}</SelectorCardTitle>
            <SelectorCardDescription density="sm">{entry.subtitle}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" align="center">
              <PriceAmount>{money(entry.price)}</PriceAmount>
              <PriceCompare>{money(entry.compare)}</PriceCompare>
            </Price>
          </SelectorCardAside>
          <SelectorCardNote tone="muted" size="sm">
            {entry.note}
          </SelectorCardNote>
          {entry.label ? (
            <SelectorCardLabel position="top-center" placement="overlap" shape="pill">
              {entry.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

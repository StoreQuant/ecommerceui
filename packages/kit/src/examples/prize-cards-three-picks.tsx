"use client";

import { PrizeCard, PrizeCardMedia, PrizeCards, PrizeCardStatus, PrizeCardTitle } from "../widgets/prize-cards";
import { useId, useState } from "react";
import { Placeholder } from "./_lib/placeholder";

const PICKS = 3;
const gifts = [
  { value: "shaker-bottle", title: "Shaker bottle" },
  { value: "recipe-booklet", title: "Recipe booklet" },
  { value: "bamboo-scoop", title: "Bamboo scoop" },
  { value: "tote-bag", title: "Tote bag" },
  { value: "flavor-sampler", title: "Flavor sampler" },
  { value: "travel-tin", title: "Travel tin" },
  { value: "insulated-tumbler", title: "Insulated tumbler" },
  { value: "sticker-pack", title: "Sticker pack" },
  { value: "glass-canister", title: "Glass canister" },
];

export const previews = [
  { label: "Face down", props: {} },
  { label: "One left", props: { defaultValue: ["recipe-booklet", "travel-tin"] } },
  { label: "All picked", props: { defaultValue: ["recipe-booklet", "travel-tin", "insulated-tumbler"] } },
];

/** Three picks from nine: the count above the deck tells the shopper how many flips are left. */
export default function PrizeCardsThreePicks({ defaultValue = [] }: { defaultValue?: string[] }) {
  const [won, setWon] = useState(defaultValue);
  const count = useId();
  const left = PICKS - won.length;
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-3)" }}>
      <div
        id={count}
        aria-live="polite"
        style={{ fontSize: "var(--cui-text-base)", fontWeight: "var(--cui-weight-semibold)", lineHeight: "var(--cui-leading-snug)" }}
      >
        {left > 0 ? `${left} ${left === 1 ? "pick" : "picks"} left` : `You won ${won.length} free gifts`}
      </div>
      <PrizeCards aria-labelledby={count} name="gift" max={PICKS} value={won} onValueChange={setWon}>
        {gifts.map((gift, index) => (
          <PrizeCard key={gift.value} value={gift.value} label={`Card ${index + 1}`}>
            <PrizeCardMedia>
              <Placeholder ratio="landscape-4x3" />
            </PrizeCardMedia>
            <PrizeCardTitle>{gift.title}</PrizeCardTitle>
            <PrizeCardStatus>Won</PrizeCardStatus>
          </PrizeCard>
        ))}
      </PrizeCards>
    </div>
  );
}

"use client";

import { PrizeCard, PrizeCardMedia, PrizeCards, PrizeCardStatus, PrizeCardTitle } from "../widgets/prize-cards";
import { useId, useState } from "react";
import { Placeholder } from "./_lib/placeholder";

const gifts = [
  { value: "recipe-booklet", title: "Recipe booklet" },
  { value: "shaker-bottle", title: "Shaker bottle" },
  { value: "flavor-sampler", title: "Flavor sampler" },
  { value: "travel-tin", title: "Travel tin" },
  { value: "bamboo-scoop", title: "Bamboo scoop" },
  { value: "tote-bag", title: "Tote bag" },
];

export const previews = [
  { label: "Face down", props: {} },
  { label: "Flipped", props: { defaultValue: ["shaker-bottle"] } },
];

/** One pick from six face-down cards: the flipped card shows the gift, and the rest can no longer be turned. */
export default function PrizeCardsPickOne({ defaultValue = [] }: { defaultValue?: string[] }) {
  const [picked, setPicked] = useState(defaultValue.length > 0);
  const prompt = useId();
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-3)" }}>
      {/* The sentence lives above the deck; a card's status stays short enough for one line on the narrowest card. */}
      <div
        id={prompt}
        aria-live="polite"
        style={{ fontSize: "var(--cui-text-base)", fontWeight: "var(--cui-weight-semibold)", lineHeight: "var(--cui-leading-snug)" }}
      >
        {picked ? "Free gift added to your order" : "Pick a card to reveal your free gift"}
      </div>
      <PrizeCards aria-labelledby={prompt} name="gift" max={1} defaultValue={defaultValue} onValueChange={(won) => setPicked(won.length > 0)}>
        {gifts.map((gift, index) => (
          <PrizeCard key={gift.value} value={gift.value} label={`Card ${index + 1}`}>
            <PrizeCardMedia>
              <Placeholder ratio="landscape-4x3" />
            </PrizeCardMedia>
            <PrizeCardTitle>{gift.title}</PrizeCardTitle>
            <PrizeCardStatus>Free gift</PrizeCardStatus>
          </PrizeCard>
        ))}
      </PrizeCards>
    </div>
  );
}

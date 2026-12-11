import { Gift, GiftBadge, GiftList, GiftMedia, GiftTitle } from "../widgets/gift";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const GIFTS = [
  { name: "Collagen sachets, 7 days", price: 1995 },
  { name: "Glass storage jar", price: 2400 },
  { name: "Recipe e-book", price: 995 },
];

export const previews = [
  { label: "Separated", props: {} },
  { label: "Separated, solid", props: { surface: "solid" } },
];

/** Each gift a framed row of its own, with FREE ahead of the value it would cost. */
export default function GiftSeparatedRows({ surface = "outline" }: { surface?: "outline" | "solid" }) {
  return (
    <div style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <GiftList variant="list" separated surface={surface} aria-label={`Free with 3 jars, ${money(5390)} value`}>
        {GIFTS.map((gift) => (
          <Gift key={gift.name} unlocked render={<div />}>
            <GiftMedia>
              <Placeholder ratio="square-1x1" />
            </GiftMedia>
            <GiftTitle>{gift.name}</GiftTitle>
            <GiftBadge compare={money(gift.price)} comparePosition="end">
              Free
            </GiftBadge>
          </Gift>
        ))}
      </GiftList>
    </div>
  );
}

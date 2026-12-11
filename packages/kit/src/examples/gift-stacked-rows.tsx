import { Gift, GiftBadge, GiftContent, GiftList, GiftMarker, GiftMedia, GiftPanel, GiftPanelHeader, GiftStatus, GiftTitle } from "../widgets/gift";
import { BagIcon } from "./_lib/icons";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const GIFTS = [
  { name: "Beef liver sticks", line: "3-pack, original", price: 1800 },
  { name: "Glass storage jar", line: "Holds a 90-day supply", price: 2400 },
  { name: "Recipe e-book", line: "40 pages, sent by email", price: 995 },
];

export const previews = [
  { label: "Stacked rows", props: {} },
  { label: "In a panel", props: { panel: true } },
];

/**
 * Free gifts as rows with two lines of text: a `GiftMarker` glyph in place of the check, `GiftContent` around the
 * title and a line under it, and a `plain` badge. The gifts have no locked state, so `unlocked` is left out.
 */
export default function GiftStackedRows({ panel = false }: { panel?: boolean }) {
  const list = (
    <GiftList variant="list" aria-label="Free with your first order">
      {GIFTS.map((gift) => (
        <Gift key={gift.name} render={<div />}>
          <GiftMarker style={{ color: "var(--ec-positive-fg)" }}>
            <BagIcon />
          </GiftMarker>
          <GiftMedia>
            <Placeholder ratio="square-1x1" />
          </GiftMedia>
          <GiftContent>
            <GiftTitle>{gift.name}</GiftTitle>
            <GiftStatus>{gift.line}</GiftStatus>
          </GiftContent>
          <GiftBadge variant="plain" compare={money(gift.price)} comparePosition="end">
            Free
          </GiftBadge>
        </Gift>
      ))}
    </GiftList>
  );
  return (
    <div style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      {panel ? (
        <GiftPanel>
          <GiftPanelHeader>3 free gifts with your first order</GiftPanelHeader>
          {list}
        </GiftPanel>
      ) : (
        list
      )}
    </div>
  );
}

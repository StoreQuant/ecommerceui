import { Gift, GiftList, GiftMedia, GiftMore, GiftTitle } from "../widgets/gift";
import { BagIcon } from "./_lib/icons";
import { Placeholder } from "./_lib/placeholder";

const GIFTS = ["Shaker bottle", "Travel sachets", "Recipe e-book", "Metal scoop"];

export const previews = [
  { label: "Small square tiles", props: {} },
  { label: "Filled wells", props: { surface: "solid" } },
];

/**
 * A strip of small gift tiles: `tileWidth` fixes each tile's width, `media="square"` makes the wells square and
 * `size="sm"` sets the text at 11px. The gifts are simply included, so they carry no `unlocked` and draw no check.
 * `spanRows` keeps the last tile's longer label out of the titles' shared row.
 */
export default function GiftTileStrip({ surface = "outline" }: { surface?: "outline" | "solid" }) {
  return (
    <GiftList aria-label="Free in every starter kit" tileWidth="76px" media="square" size="sm" surface={surface} style={{ justifyContent: "center" }}>
      {GIFTS.map((gift) => (
        <Gift key={gift} render={<div />}>
          <GiftMedia>
            <Placeholder ratio="square-1x1" />
          </GiftMedia>
          <GiftTitle>{gift}</GiftTitle>
        </Gift>
      ))}
      <GiftMore icon={<BagIcon />} spanRows>
        See next month's gifts
      </GiftMore>
    </GiftList>
  );
}

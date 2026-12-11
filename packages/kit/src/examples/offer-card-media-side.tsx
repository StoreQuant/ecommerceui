import { Button } from "../primitives/button";
import { IncludedList, IncludedListItem } from "../primitives/included-list";
import { OfferCard, OfferCardActions, OfferCardContent, OfferCardDescription, OfferCardMedia, OfferCardTitle } from "../widgets/offer-card";
import { Placeholder } from "./_lib/placeholder";

export const previews = [
  { label: "Shot at the end", props: {} },
  { label: "Flush", props: { flush: true } },
];

/**
 * A companion-product card written shot first: stacked, the shot sits on top; split, `mediaSide="end"` moves it beside
 * the copy's end. `split="5:4"` gives the copy the wider half, and `ratio={{ stacked, split }}` keeps the shot wide
 * while it stacks and 4:5 beside the copy.
 */
export default function OfferCardMediaSide({ flush = false }: { flush?: boolean }) {
  return (
    <OfferCard layout="split" variant="muted" mediaSide="end" split="5:4" style={{ width: "100%" }}>
      <OfferCardMedia flush={flush} ratio={{ stacked: "16:9", split: "4:5" }}>
        <Placeholder ratio="portrait-4x5" />
      </OfferCardMedia>
      <OfferCardContent>
        <OfferCardTitle>Pair it with the travel packs</OfferCardTitle>
        <OfferCardDescription>Thirty single servings for the days you are away from your pouch.</OfferCardDescription>
        <IncludedList aria-label="Included">
          <IncludedListItem>30 single-serve packs</IncludedListItem>
          <IncludedListItem>Same formula as the pouch</IncludedListItem>
          <IncludedListItem>Ships with your order</IncludedListItem>
        </IncludedList>
        <OfferCardActions>
          <Button variant="outline" block>
            Add travel packs
          </Button>
        </OfferCardActions>
      </OfferCardContent>
    </OfferCard>
  );
}

import { Button } from "../primitives/button";
import { IncludedList, IncludedListItem } from "../primitives/included-list";
import { Rating } from "../primitives/rating";
import {
  OfferCard,
  OfferCardActions,
  OfferCardContent,
  OfferCardDescription,
  OfferCardDiscount,
  OfferCardGuarantee,
  OfferCardMedia,
  OfferCardRibbon,
  OfferCardTerm,
  OfferCardTerms,
  OfferCardTitle,
} from "../widgets/offer-card";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** The ribbon's color follows what it says: a highlight is accent, the saving is sale ($72 against $108), scarcity is urgency. */
const RIBBONS = {
  accent: "Most popular",
  sale: "Save 33%",
  urgency: "Selling fast",
} as const;

type Ribbon = keyof typeof RIBBONS;

export const previews = [
  { label: "Accent", props: { ribbon: "accent" } },
  { label: "Sale", props: { ribbon: "sale" } },
  { label: "Urgency", props: { ribbon: "urgency" } },
];

/** Split featured offer card placing the product shot beside the rating, included list and buy cluster. */
export default function OfferCardSplit({ ribbon = "accent" }: { ribbon?: Ribbon }) {
  return (
    <div style={{ width: "100%", paddingBlockStart: "var(--cui-space-3)" }}>
      <OfferCard layout="split" variant="featured">
        <OfferCardRibbon variant={ribbon}>{RIBBONS[ribbon]}</OfferCardRibbon>
        <OfferCardMedia>
          <Placeholder ratio="square-1x1" />
        </OfferCardMedia>
        <OfferCardContent>
          <Rating stars={4.8} label="Rated 4.8 out of 5 from 8,242 reviews">
            4.8 (8,242)
          </Rating>
          <OfferCardTitle>
            Three bags for <OfferCardDiscount>{money(7200)}</OfferCardDiscount>
          </OfferCardTitle>
          <OfferCardDescription>{`A three-month supply at ${money(2400)} a bag, down from ${money(3600)}.`}</OfferCardDescription>
          <IncludedList aria-label="Included">
            <IncludedListItem>90 servings of coffee</IncludedListItem>
            <IncludedListItem>Free glass shaker</IncludedListItem>
            <IncludedListItem>Free shipping</IncludedListItem>
          </IncludedList>
          <OfferCardActions>
            <Button size="xl" block>
              Get three bags
            </Button>
            <OfferCardGuarantee>30-day money-back guarantee</OfferCardGuarantee>
            <OfferCardTerms>
              <OfferCardTerm>
                Stock: <strong>Low</strong>
              </OfferCardTerm>
              <OfferCardTerm>Ships tomorrow</OfferCardTerm>
            </OfferCardTerms>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

import { Button, ButtonIcon } from "../primitives/button";
import { IncludedList, IncludedListItem } from "../primitives/included-list";
import {
  OfferCard,
  OfferCardActions,
  OfferCardContent,
  OfferCardDeadline,
  OfferCardDescription,
  OfferCardDiscount,
  OfferCardGuarantee,
  OfferCardMedia,
  OfferCardPerk,
  OfferCardRibbon,
  OfferCardTerm,
  OfferCardTerms,
  OfferCardTitle,
} from "../widgets/offer-card";
import { ArrowIcon } from "./_lib/icons";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** Stacked offer card with a top ribbon, media frame, included-gift chips, buy button and terms. */
export default function OfferCardStacked() {
  return (
    <div style={{ width: "100%", maxWidth: 440, margin: "0 auto", paddingBlockStart: "var(--cui-space-3)" }}>
      <OfferCard>
        <OfferCardRibbon>Reader offer</OfferCardRibbon>
        <OfferCardMedia>
          <Placeholder ratio="wide-16x9" />
        </OfferCardMedia>
        <OfferCardContent>
          <OfferCardPerk>Three free gifts</OfferCardPerk>
          <OfferCardTitle>
            <OfferCardDiscount>50% off</OfferCardDiscount> your first bag of Mushroom Coffee
          </OfferCardTitle>
          <OfferCardDescription>{`Thirty servings for ${money(1800)} instead of ${money(3600)}, and it ships free.`}</OfferCardDescription>
          <IncludedList variant="chips" aria-label="Free with your first bag">
            <IncludedListItem>Shaker</IncludedListItem>
            <IncludedListItem>Recipe guide</IncludedListItem>
            <IncludedListItem>Sachets</IncludedListItem>
          </IncludedList>
          <OfferCardActions>
            <Button size="xl" block>
              Claim 50% off
              <ButtonIcon position="end">
                <ArrowIcon />
              </ButtonIcon>
            </Button>
            <OfferCardGuarantee>30-day money-back guarantee</OfferCardGuarantee>
            <OfferCardDeadline>
              Offer ends <strong>Sunday at midnight</strong>
            </OfferCardDeadline>
            <OfferCardTerms>
              <OfferCardTerm>
                Sell-out risk: <strong>High</strong>
              </OfferCardTerm>
              <OfferCardTerm>Free shipping</OfferCardTerm>
            </OfferCardTerms>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

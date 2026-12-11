import { type CommerceStyle } from "../primitives/tokens";
import { Button } from "../primitives/button";
import {
  OfferCard,
  OfferCardActions,
  OfferCardContent,
  OfferCardDiscount,
  OfferCardGuarantee,
  OfferCardMedia,
  OfferCardPerk,
  OfferCardRibbon,
  OfferCardTitle,
} from "../widgets/offer-card";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** A print-coupon look, all the card's own tokens: square corners on an ink dashed edge, a heavier title and a squarer, bolder ribbon. */
const COUPON = {
  "--ec-border": "var(--ec-ink)",
  "--cui-offer-card-border-style": "dashed",
  "--cui-offer-card-radius": "0px",
  "--cui-offer-card-title-weight": "900",
  "--cui-offer-card-ribbon-radius": "var(--ec-radius-sm)",
  "--cui-offer-card-ribbon-weight": "800",
} as CommerceStyle;

/**
 * `tone="ink"` sets the perk and guarantee lines in the text color instead of the positive role, and
 * `OfferCardRibbon size="xl"` is the 18px ribbon. Corners, title weight and the ribbon's corners and weight are tokens
 * set on the card.
 */
export default function OfferCardInk() {
  return (
    <div style={{ width: "100%", maxWidth: 440, margin: "0 auto", paddingBlockStart: "var(--cui-space-4)" }}>
      <OfferCard tone="ink" style={COUPON}>
        <OfferCardRibbon size="xl">Reader offer</OfferCardRibbon>
        <OfferCardMedia ratio="16:9">
          <Placeholder ratio="wide-16x9" />
        </OfferCardMedia>
        <OfferCardContent>
          <OfferCardPerk>Free tumbler with your first bag</OfferCardPerk>
          <OfferCardTitle>
            Your first bag for <OfferCardDiscount>{money(1800)}</OfferCardDiscount>
          </OfferCardTitle>
          <OfferCardActions>
            <Button size="xl" block>
              Claim the offer
            </Button>
            <OfferCardGuarantee>30-day money-back guarantee</OfferCardGuarantee>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

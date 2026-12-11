import { type CommerceStyle } from "../primitives/tokens";
import { Button } from "../primitives/button";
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

/** The card's own tokens: a dashed edge in the brand ink, a larger ribbon with its own padding, a regular-weight guarantee. */
const LOOK = {
  "--cui-offer-card-border": "var(--ec-brand-ink)",
  "--cui-offer-card-border-style": "dashed",
  "--cui-offer-card-ribbon-font-size": "var(--ec-text-body)",
  "--cui-offer-card-ribbon-padding": "var(--cui-space-2) var(--cui-space-6)",
  "--cui-offer-card-guarantee-weight": "var(--cui-weight-normal)",
} as CommerceStyle;

/**
 * A split card whose shot takes 40% (`split="3:2"`), its edge recoloured with `--cui-offer-card-border`, a ribbon sized
 * by `--cui-offer-card-ribbon-font-size` and `-padding`, a regular-weight guarantee, and `OfferCardTerms variant="plain"`:
 * a hairline row with ink labels instead of the dashed urgency strip.
 */
export default function OfferCardPlainTerms() {
  return (
    <div style={{ width: "100%", paddingBlockStart: "var(--cui-space-4)" }}>
      <OfferCard layout="split" split="3:2" style={LOOK}>
        <OfferCardRibbon>Reader offer</OfferCardRibbon>
        <OfferCardMedia ratio="4:3">
          <Placeholder ratio="landscape-4x3" />
        </OfferCardMedia>
        <OfferCardContent>
          <OfferCardTitle>
            Three bags for <OfferCardDiscount>{money(7200)}</OfferCardDiscount>
          </OfferCardTitle>
          <OfferCardDescription>{`A three-month supply at ${money(2400)} a bag, down from ${money(3600)}.`}</OfferCardDescription>
          <OfferCardActions>
            <Button size="xl" block>
              Get three bags
            </Button>
            <OfferCardGuarantee>30-day money-back guarantee</OfferCardGuarantee>
            <OfferCardTerms variant="plain">
              <OfferCardTerm>
                Stock: <strong>Low</strong>
              </OfferCardTerm>
              <OfferCardTerm>
                Saving: <strong>{money(3600)}</strong>
              </OfferCardTerm>
            </OfferCardTerms>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

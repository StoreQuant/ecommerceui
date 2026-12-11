import { Button } from "../primitives/button";
import { Countdown, CountdownLabel, CountdownTime } from "../primitives/countdown";
import {
  OfferCard,
  OfferCardActions,
  OfferCardContent,
  OfferCardDeadline,
  OfferCardDescription,
  OfferCardDiscount,
  OfferCardGuarantee,
  OfferCardPerk,
  OfferCardTitle,
} from "../widgets/offer-card";

/** A deal that renews every day: `"midnight"` rolls over to the next day and never expires, so the deadline has no expired line. */
export default function OfferCardCountdown() {
  return (
    <div style={{ width: "100%", maxWidth: 440, margin: "0 auto" }}>
      <OfferCard variant="muted">
        <OfferCardContent>
          <OfferCardPerk>Free shipping on three bags</OfferCardPerk>
          <OfferCardTitle>
            <OfferCardDiscount>Third bag free</OfferCardDiscount> on every blend
          </OfferCardTitle>
          <OfferCardDescription>Add any three bags and the third is on us at checkout.</OfferCardDescription>
          <OfferCardActions>
            <Button size="xl" block>
              Build my bundle
            </Button>
            <OfferCardGuarantee>Free returns for 30 days</OfferCardGuarantee>
            <OfferCardDeadline>
              <Countdown to="midnight">
                <CountdownLabel>Today's offer ends in</CountdownLabel>
                <CountdownTime fallback="a few hours" />
              </Countdown>
            </OfferCardDeadline>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

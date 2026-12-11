import { Button } from "../primitives/button";
import { Countdown, CountdownExpired, CountdownLabel, CountdownTime } from "../primitives/countdown";
import {
  OfferCard,
  OfferCardActions,
  OfferCardContent,
  OfferCardDeadline,
  OfferCardDescription,
  OfferCardDiscount,
  OfferCardTerm,
  OfferCardTerms,
  OfferCardTitle,
} from "../widgets/offer-card";
import { money } from "./_lib/money";

/** The deadline has passed. A real page passes the date its server knows: `to={new Date(offer.endsAt)}`. */
const ENDED = new Date(2026, 0, 4, 23, 59, 59);

/** The card after the offer is over: the button is disabled and says why, the deadline shows its expired line, the terms say what is next. */
export default function OfferCardEnded() {
  return (
    <div style={{ width: "100%", maxWidth: 440, margin: "0 auto" }}>
      <OfferCard variant="muted">
        <OfferCardContent>
          <OfferCardTitle>
            <OfferCardDiscount>50% off</OfferCardDiscount> the launch batch
          </OfferCardTitle>
          <OfferCardDescription>{`All 2,000 bags of the first roast went at ${money(1800)} instead of ${money(3600)}.`}</OfferCardDescription>
          <OfferCardActions>
            <Button size="xl" block disabled>
              Sold out
            </Button>
            <OfferCardDeadline>
              <Countdown to={ENDED}>
                <CountdownLabel>Offer ends in</CountdownLabel>
                <CountdownTime fallback="a few hours" />
                <CountdownExpired>Offer ended January 4</CountdownExpired>
              </Countdown>
            </OfferCardDeadline>
            <OfferCardTerms>
              <OfferCardTerm>
                Stock: <strong>Sold out</strong>
              </OfferCardTerm>
              <OfferCardTerm>Next roast in March</OfferCardTerm>
            </OfferCardTerms>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

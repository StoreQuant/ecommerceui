import type { CSSProperties } from "react";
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
  OfferCardTitle,
} from "../widgets/offer-card";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const previews = [
  { label: "Split", props: { layout: "split" } },
  { label: "Stacked", props: { layout: "stacked" } },
];

/** A dashed ink edge: the line style is a token; the color is --ec-border, scoped on the card. */
const EDGE = { "--cui-offer-card-border-style": "dashed", "--ec-border": "var(--ec-ink)" } as CSSProperties;

/**
 * `OfferCardMedia flush` runs the shot to the card's edges with its outer corners; `ratio` keeps its shape (4:5 beside
 * the copy, 1:1 stacked) instead of taking the copy's height. `OfferCardRibbon size="lg"` leads the card.
 */
export default function OfferCardMediaExample({ layout = "split" }: { layout?: "split" | "stacked" }) {
  return (
    <div style={{ width: "100%", maxWidth: layout === "split" ? undefined : 400, margin: "0 auto", paddingBlockStart: "var(--cui-space-4)" }}>
      <OfferCard layout={layout} style={EDGE}>
        <OfferCardRibbon size="lg">Reader offer</OfferCardRibbon>
        <OfferCardMedia flush ratio={layout === "split" ? "4:5" : "1:1"}>
          <Placeholder ratio={layout === "split" ? "portrait-4x5" : "square-1x1"} />
        </OfferCardMedia>
        <OfferCardContent>
          <OfferCardTitle>
            Two bags for <OfferCardDiscount>{money(4800)}</OfferCardDiscount>
          </OfferCardTitle>
          <OfferCardDescription>{`Sixty mornings of coffee at ${money(80)} a cup, down from ${money(120)}.`}</OfferCardDescription>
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

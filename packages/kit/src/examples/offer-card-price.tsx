import { Button, ButtonPrice, ButtonText } from "../primitives/button";
import {
  OfferCard,
  OfferCardActions,
  OfferCardContent,
  OfferCardDescription,
  OfferCardGuarantee,
  OfferCardMedia,
  OfferCardTitle,
} from "../widgets/offer-card";
import { Price, PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** Start-aligned offer card with a large display price line and a split buy button. */
export default function OfferCardPrice() {
  return (
    <div style={{ width: "100%", maxWidth: 440, margin: "0 auto" }}>
      <OfferCard align="start">
        <OfferCardMedia>
          <Placeholder ratio="wide-16x9" />
        </OfferCardMedia>
        <OfferCardContent>
          <OfferCardTitle>Sampler box</OfferCardTitle>
          <OfferCardDescription>One bag of Mushroom Coffee, a glass shaker and the recipe guide.</OfferCardDescription>
          <Price variant="display" size="lg">
            <PriceAmount tone="sale">{money(2900)}</PriceAmount>
            <PriceCompare>{money(5900)}</PriceCompare>
            <PriceBadge variant="sale">{`Save ${money(3000)}`}</PriceBadge>
          </Price>
          <OfferCardActions>
            <Button size="xl" block layout="split">
              <ButtonText>Add the kit to cart</ButtonText>
              <ButtonPrice>{money(2900)}</ButtonPrice>
            </Button>
            <OfferCardGuarantee>30-day money-back guarantee</OfferCardGuarantee>
          </OfferCardActions>
        </OfferCardContent>
      </OfferCard>
    </div>
  );
}

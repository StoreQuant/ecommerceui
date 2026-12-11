import { type CommerceStyle } from "../primitives/tokens";
import { Gift, GiftList, GiftMedia, GiftTitle } from "../widgets/gift";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardExtra,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const kit = ["Shaker bottle", "Scoop", "Recipe cards"];
// Three gifts, three columns, down to a phone: the row never leaves one gift alone on a line.
const THREE_ACROSS = { "--cui-gift-columns": 3, "--cui-gift-card-min-width": "calc(var(--cui-spacing) * 20)" } as CommerceStyle;

/** A subscription that ships a welcome kit: the kit's gifts open inside the plan when the shopper chooses it. */
export default function PlanGifts() {
  return (
    <SelectorGroup aria-label="Plan" name="plan" defaultValue="subscribe">
      <SelectorCard value="subscribe" align="start">
        <SelectorCardHeader variant="solid" justify="center">
          Subscribe &amp; save 25% on every order
        </SelectorCardHeader>
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Monthly supply</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(4400)}</PriceCompare>
            <PriceAmount>{money(3300)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        {/* Directly in the card, the features have the whole line under the title and the price. */}
        <SelectorCardFeatures>
          <SelectorCardFeature>Free welcome kit with your first order</SelectorCardFeature>
          <SelectorCardFeature>Skip, pause or cancel anytime</SelectorCardFeature>
        </SelectorCardFeatures>
        <SelectorCardExtra reveal="selected">
          <GiftList aria-label={`Welcome kit, ${money(2900)} value`} style={THREE_ACROSS}>
            {kit.map((gift) => (
              <Gift key={gift} unlocked render={<div />}>
                <GiftMedia>
                  <Placeholder ratio="landscape-3x2" />
                </GiftMedia>
                <GiftTitle>{gift}</GiftTitle>
              </Gift>
            ))}
          </GiftList>
        </SelectorCardExtra>
      </SelectorCard>
      <SelectorCard value="once">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>One-time purchase</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>{money(4400)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

import { type CommerceStyle } from "../primitives/tokens";
import { Gift, GiftList, GiftMedia, GiftTitle } from "../widgets/gift";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDivider,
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

const KIT = ["Shaker bottle", "Scoop", "Travel tin"];
// Three gifts, three columns, down to a phone.
const THREE_ACROSS = { "--cui-gift-columns": 3, "--cui-gift-tile-min-width": "calc(var(--cui-spacing) * 20)" } as CommerceStyle;

export const previews = [
  { label: "Label at the start", props: {} },
  { label: "Label alone", props: { rules: false } },
  { label: "Centered, no rules", props: { align: "center", rules: false } },
];

/** One plan with its welcome kit: a divider label at the start of the line over solid gift tiles. */
export default function PlanGiftTiles({ align = "start", rules = true }: { align?: "start" | "center"; rules?: boolean }) {
  return (
    <SelectorGroup aria-label="Plan" name="plan" defaultValue="monthly">
      <SelectorCard value="monthly" align="start">
        <SelectorCardHeader variant="solid">Free welcome kit, {money(4500)} value</SelectorCardHeader>
        <SelectorCardIndicator variant="outline" />
        <SelectorCardContent>
          <SelectorCardTitle>Monthly delivery</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(9900)}</PriceCompare>
            <PriceAmount>{money(7900)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardFeatures>
          <SelectorCardFeature>30 servings, ships every 30 days</SelectorCardFeature>
          <SelectorCardFeature>Pause or cancel anytime</SelectorCardFeature>
        </SelectorCardFeatures>
        <SelectorCardDivider align={align} rules={rules}>
          Free welcome kit
        </SelectorCardDivider>
        <SelectorCardExtra>
          <GiftList aria-label="Free welcome kit" surface="solid" style={THREE_ACROSS}>
            {KIT.map((gift) => (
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
    </SelectorGroup>
  );
}

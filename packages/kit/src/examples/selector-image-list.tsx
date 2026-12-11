import { Price, PriceAmount, PriceCompare, PriceGroup, PriceNote } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const tiers = [
  { value: "3m", title: "3-month supply", shipping: "Free shipping", compare: 12000, price: 9000, monthly: 3000, label: "Best deal" },
  { value: "2m", title: "2-month supply", shipping: "Free shipping", compare: 8000, price: 7000, monthly: 3500, label: null },
  { value: "1m", title: "1-month supply", shipping: `${money(599)} shipping`, compare: null, price: 4000, monthly: 4000, label: null },
];

/** Supply tiers led by a photo each; the chosen card's border and fill are the only mark. */
export default function ImageList() {
  return (
    <SelectorGroup aria-label="Supply" name="supply" defaultValue="3m">
      {tiers.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value}>
          <SelectorCardIndicator hidden />
          <SelectorCardMedia>
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          <SelectorCardContent>
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
            <SelectorCardDescription>{tier.shipping}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" layout="stacked" align="end">
              <PriceGroup>
                {tier.compare ? <PriceCompare>{money(tier.compare)}</PriceCompare> : null}
                <PriceAmount>{money(tier.price)}</PriceAmount>
              </PriceGroup>
              <PriceNote>{`${money(tier.monthly)}/month`}</PriceNote>
            </Price>
          </SelectorCardAside>
          {tier.label ? (
            <SelectorCardLabel position="top-end" placement="outside">
              {tier.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

import { Price, PriceAmount, PriceBadge, PriceCompare, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

// A month is $40 without a subscription; the longer the supply, the lower the monthly price.
const REGULAR = 4000;
const tiers = [
  { value: "3m", title: "3-month supply", save: "Save 25%", banner: "Subscribe & save up to 25%", shipping: "Free priority shipping", price: 3000 },
  { value: "2m", title: "2-month supply", save: null, banner: null, shipping: "Free priority shipping", price: 3400 },
  { value: "1m", title: "1-month supply", save: null, banner: null, shipping: "Free shipping", price: 3600 },
];

/** Subscription tiers with a banner over the headline tier and its saving beside the title. */
export default function SubscribeBanner() {
  return (
    <SelectorGroup aria-label="Subscription" name="subscription" defaultValue="3m">
      {tiers.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value}>
          {tier.banner ? (
            <SelectorCardHeader variant="solid" justify="center">
              {tier.banner}
            </SelectorCardHeader>
          ) : null}
          <SelectorCardIndicator align="start" />
          <SelectorCardContent>
            <SelectorCardTitle>
              {tier.title}
              {tier.save ? (
                <PriceBadge shape="pill" size="sm">
                  {tier.save}
                </PriceBadge>
              ) : null}
            </SelectorCardTitle>
            <SelectorCardDescription>{tier.shipping}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" layout="stacked" align="end">
              <PriceCompare>{money(REGULAR)}</PriceCompare>
              <PriceAmount>
                {money(tier.price)}
                <PriceSuffix>/month</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

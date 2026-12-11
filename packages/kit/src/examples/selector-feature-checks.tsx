import { Price, PriceAmount, PriceCompare, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const tiers = [
  { value: "3", title: "3 bottles", features: ["Save 40% on today’s order", "Free priority shipping"], compare: 4995, price: 2995, label: "Best deal" },
  { value: "2", title: "2 bottles", features: ["Save 20% on today’s order", "Standard shipping"], compare: 4995, price: 3995, label: null },
  { value: "1", title: "1 bottle", features: [], compare: null, price: 4995, label: null },
];

/** A joined list where each tier lists its reasons to believe, with the price on the last line. */
export default function FeatureChecks() {
  return (
    <SelectorGroup aria-label="Bottles" name="bottles" defaultValue="3" layout="joined">
      {tiers.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value}>
          <SelectorCardIndicator align="start" />
          <SelectorCardContent>
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
            {tier.features.length ? (
              <SelectorCardFeatures>
                {tier.features.map((feature) => (
                  <SelectorCardFeature key={feature}>{feature}</SelectorCardFeature>
                ))}
              </SelectorCardFeatures>
            ) : null}
          </SelectorCardContent>
          <SelectorCardAside align="end">
            <Price variant="display" layout="stacked" align="end">
              {tier.compare ? <PriceCompare>{money(tier.compare)}</PriceCompare> : null}
              <PriceAmount>
                {money(tier.price)}
                <PriceSuffix>/each</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
          {tier.label ? (
            <SelectorCardLabel position="top-end" placement="outside" shape="rounded">
              {tier.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

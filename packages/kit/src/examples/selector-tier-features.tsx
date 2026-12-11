import {
  SelectorCard,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const tiers = [
  { value: "premier", title: "Premier", surcharge: `+${money(30000)}`, features: ["Pressure-relieving", "Enhanced support"] },
  { value: "classic", title: "Classic", surcharge: "Included", features: ["Pressure-relieving", "Standard comfort"] },
];

/** Two tiers side by side, each with its photo and the reasons to pick it. */
export default function TierFeatures() {
  return (
    <SelectorGroup aria-label="Comfort" name="comfort" defaultValue="premier" layout="grid" columns={2}>
      {tiers.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value} size="sm" align="start">
          <SelectorCardContent>
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
            <SelectorCardDescription>{tier.surcharge}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardIndicator />
          <SelectorCardMedia layout="full">
            <Placeholder ratio="wide-16x9" />
          </SelectorCardMedia>
          <SelectorCardFeatures>
            {tier.features.map((feature) => (
              <SelectorCardFeature key={feature}>{feature}</SelectorCardFeature>
            ))}
          </SelectorCardFeatures>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

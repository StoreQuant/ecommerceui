import { CheckboxCard, CheckboxCardBody, CheckboxCardMedia } from "../primitives/checkbox-card";
import { Price, PriceAmount } from "../primitives/price";
import {
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardIndicator,
  SelectorCardTitle,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const OFFERS = {
  insurance: {
    value: "shipping-insurance",
    title: "Add shipping insurance",
    description: "Protected against loss, theft and transit damage.",
    price: 199,
    features: ["One-tap claims process", "Instant replacement approval", "Coverage active until delivery"],
    note: null,
  },
  concierge: {
    value: "vip-concierge",
    title: "Add VIP order concierge",
    description: "Real-time order support from our specialist team.",
    price: 499,
    features: ["Priority chat response", "Live delivery tracking", "Instant issue escalation"],
    note: "Average reply in under 2 minutes while your order is out for delivery.",
  },
};

export const previews = [
  { label: "Shipping insurance", props: { mode: "insurance" } },
  { label: "VIP concierge", props: { mode: "concierge" } },
];

/** An add-on card with a header sublabel, media, features and an optional footer note. */
export default function CheckboxCardStory({ mode = "insurance" }: { mode?: keyof typeof OFFERS }) {
  const offer = OFFERS[mode];
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <CheckboxCard name="add-on" value={offer.value}>
        <SelectorCardIndicator appearance={mode === "concierge" ? "switch" : "checkbox"} />
        <SelectorCardContent>
          <SelectorCardTitle>{offer.title}</SelectorCardTitle>
          <SelectorCardDescription>{offer.description}</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price size="sm" align="end">
            <PriceAmount>{money(offer.price)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <CheckboxCardBody>
          <CheckboxCardMedia>
            <Placeholder ratio="square-1x1" />
          </CheckboxCardMedia>
          <SelectorCardFeatures>
            {offer.features.map((feature) => (
              <SelectorCardFeature key={feature}>{feature}</SelectorCardFeature>
            ))}
          </SelectorCardFeatures>
          {offer.note ? <SelectorCardDescription>{offer.note}</SelectorCardDescription> : null}
        </CheckboxCardBody>
      </CheckboxCard>
    </div>
  );
}

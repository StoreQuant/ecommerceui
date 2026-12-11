import { CheckboxCard, CheckboxCardBody, CheckboxCardMedia } from "../primitives/checkbox-card";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardIndicator,
  SelectorCardTitle,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

// The lines' values add up to the struck-through total in the header.
const features = [
  { key: "pillow", label: "Travel pillow", value: 2990 },
  { key: "mask", label: "Sleep mask", value: 1850 },
  { key: "pillowcase", label: "Silk pillowcase", value: 6900 },
];

/** An add-on card with product art beside a feature list whose item values add up to the header's original price. */
export default function CheckboxCardBundle() {
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <CheckboxCard name="add-on" value="travel-set">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Add the travel set</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price size="sm" align="end">
            <PriceCompare>{money(11740, 2)}</PriceCompare>
            <PriceAmount>{money(4999)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <CheckboxCardBody>
          <CheckboxCardMedia>
            <Placeholder ratio="square-1x1" />
          </CheckboxCardMedia>
          <SelectorCardFeatures>
            {features.map((feature) => (
              <SelectorCardFeature key={feature.key}>
                <strong>{feature.label}</strong>
                <PriceCompare>{money(feature.value, 2)}</PriceCompare>
              </SelectorCardFeature>
            ))}
          </SelectorCardFeatures>
        </CheckboxCardBody>
      </CheckboxCard>
    </div>
  );
}

import { Badge } from "../primitives/badge";
import { CheckboxCard, CheckboxCardBody, CheckboxCardMedia, CheckboxCardTags } from "../primitives/checkbox-card";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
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

export const previews = [
  { label: "Free gift", props: { mode: "gift" } },
  { label: "Upgrade", props: { mode: "upgrade" } },
];

/** Add-on cards pairing badges inside the tag row for a free gift offer or a pre-selected upgrade. */
export default function CheckboxCardPromo({ mode = "gift" }: { mode?: "gift" | "upgrade" }) {
  if (mode === "upgrade")
    return (
      <div style={{ maxWidth: 420, margin: "0 auto" }}>
        <CheckboxCard name="add-on" value="premium-bedding" defaultChecked>
          <SelectorCardIndicator appearance="switch" variant="solid" />
          <SelectorCardContent>
            <SelectorCardTitle>Upgrade to premium bedding</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price size="sm" align="end">
              <PriceCompare>{money(8900, 2)}</PriceCompare>
              <PriceAmount>{money(2900, 2)}</PriceAmount>
            </Price>
          </SelectorCardAside>
          <CheckboxCardBody>
            <SelectorCardFeatures>
              <SelectorCardFeature>Cooling layer with moisture control</SelectorCardFeature>
              <SelectorCardFeature>2-year product protection</SelectorCardFeature>
              <SelectorCardFeature>Ships first from the warehouse</SelectorCardFeature>
            </SelectorCardFeatures>
            <CheckboxCardTags>
              <Badge render={<li />} variant="sale" size="sm">
                {`Save ${money(6000)}`}
              </Badge>
              <Badge render={<li />} variant="urgency" size="sm">
                Today only
              </Badge>
            </CheckboxCardTags>
          </CheckboxCardBody>
        </CheckboxCard>
      </div>
    );
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <CheckboxCard name="add-on" value="free-towels" controlSize="lg">
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Add 3 free towels</SelectorCardTitle>
          <SelectorCardDescription>Offer ends at midnight</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price size="sm" align="end">
            <PriceCompare>{money(4500, 2)}</PriceCompare>
            <PriceAmount>Free</PriceAmount>
          </Price>
        </SelectorCardAside>
        <CheckboxCardBody>
          <CheckboxCardMedia>
            <Placeholder ratio="square-1x1" />
          </CheckboxCardMedia>
          <SelectorCardDescription>A set of three microfiber towels, added to your order at no extra cost.</SelectorCardDescription>
          <CheckboxCardTags>
            <Badge render={<li />} variant="positive" size="sm">
              Free gift
            </Badge>
            <Badge render={<li />} size="sm">
              1 per order
            </Badge>
          </CheckboxCardTags>
        </CheckboxCardBody>
      </CheckboxCard>
    </div>
  );
}

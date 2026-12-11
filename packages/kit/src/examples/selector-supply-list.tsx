import { Badge } from "../primitives/badge";
import { Price, PriceAmount, PriceCompare, PriceGroup, PriceNote } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardDescriptionDivider,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const tiers = [
  { value: "3-month", title: "3-month supply", badge: "Best seller", lead: "6 bottles", detail: "Choose 6 flavors", compare: 12000, price: 9000, monthly: 3000, label: "Best deal" },
  { value: "2-month", title: "2-month supply", badge: null, lead: "4 bottles", detail: "Choose 4 flavors", compare: 8000, price: 7000, monthly: 3500, label: null },
  { value: "1-month", title: "1-month supply", badge: null, lead: "2 bottles", detail: "Choose 2 flavors", compare: null, price: 4000, monthly: 4000, label: null },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "With banner", props: { banner: "Deal of the day: free shipping" } },
  { label: "Sold out", props: { soldOut: "1-month" } },
];

/** Supply tiers with a badge, what each includes, the original price and a monthly note. */
export default function SupplyList({ banner, soldOut }: { banner?: string; soldOut?: string }) {
  return (
    <SelectorGroup aria-label="Supply" name="supply" defaultValue="3-month">
      {tiers.map((tier, index) => {
        const unavailable = tier.value === soldOut;
        // One flag on an edge: the banner replaces the label.
        const label = banner ? null : tier.label;
        return (
          <SelectorCard key={tier.value} value={tier.value} disabled={unavailable}>
            {banner && index === 0 ? <SelectorCardHeader variant="solid" justify="center">{banner}</SelectorCardHeader> : null}
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>
                {tier.title}
                {tier.badge ? <Badge variant="accent" size="sm">{tier.badge}</Badge> : null}
              </SelectorCardTitle>
              <SelectorCardDescription>
                <strong>{tier.lead}</strong>
                <SelectorCardDescriptionDivider />
                {tier.detail}
              </SelectorCardDescription>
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
            {label ? (
              <SelectorCardLabel position="top-end" placement="outside" shape="rounded">
                {label}
              </SelectorCardLabel>
            ) : null}
            {/* A disabled card dims its mark and quiets its words; the label says why in its own colors. */}
            {unavailable ? (
              <SelectorCardLabel position="top-end" variant="neutral">
                Sold out
              </SelectorCardLabel>
            ) : null}
          </SelectorCard>
        );
      })}
    </SelectorGroup>
  );
}

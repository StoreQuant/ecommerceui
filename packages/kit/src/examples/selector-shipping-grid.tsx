import { Badge } from "../primitives/badge";
import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const packs = [
  { value: "1", title: "1 pack", price: 2400, shipping: "Paid shipping", supply: "Ships once", label: null },
  { value: "2", title: "2 pack", price: 2100, shipping: "Free shipping", supply: "Ships once", label: "Best deal" },
  { value: "3", title: "3 pack", price: 1900, shipping: "Free shipping", supply: "Ships once", label: null },
];

/** Packs whose shipping terms matter as much as the price; the photo runs edge to edge with stacked shipping and cadence badges. */
export default function ShippingGrid() {
  return (
    // Its notes wrap word by word, so a card needs 96px: three fit a 343px phone column. Narrower than that the group is a list, never two cards and one alone.
    <SelectorGroup aria-label="Pack" name="pack" defaultValue="2" layout="grid" columns={3} style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 24)" } as CommerceStyle}>
      {packs.map((pack) => (
        <SelectorCard key={pack.value} value={pack.value} orientation="column" size="sm">
          <SelectorCardIndicator hidden />
          <SelectorCardContent>
            <SelectorCardTitle>{pack.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardMedia layout="bleed">
            <Placeholder ratio="wide-16x9" />
          </SelectorCardMedia>
          <SelectorCardAside>
            <Price variant="display" size="sm" align="center">
              <PriceAmount>
                {money(pack.price)}
                <PriceSuffix>/pack</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
          <Badge variant="neutral" size="sm">
            {pack.shipping}
          </Badge>
          <Badge variant="outline" size="sm">
            {pack.supply}
          </Badge>
          {pack.label ? (
            <SelectorCardLabel position="top-center" shape="rounded">
              {pack.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

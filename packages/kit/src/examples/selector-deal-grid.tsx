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

// Each saving is against buying the same bags one at a time, at $34.95.
const bags = [
  { value: "4", title: "4 bags", price: 2395, label: `Best deal · Save ${money(4400)}` },
  { value: "3", title: "3 bags", price: 2495, label: `Most popular · Save ${money(3000)}` },
  { value: "2", title: "2 bags", price: 2695, label: null },
  { value: "1", title: "1 bag", price: 3495, label: null },
];

/** A two-column quantity grid with the photo down each card's end edge and the savings on a tag. */
export default function DealGrid() {
  return (
    // A 64px photo leaves the price its one line in a 164px card; below two of those, the grid becomes a list.
    <SelectorGroup
      aria-label="Bags"
      name="bags"
      defaultValue="2"
      layout="grid"
      columns={2}
      style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 41)", "--cui-selector-media-bleed-width": "calc(var(--cui-spacing) * 16)" } as CommerceStyle}
    >
      {bags.map((bag) => (
        <SelectorCard key={bag.value} value={bag.value} size="sm">
          <SelectorCardIndicator hidden />
          <SelectorCardContent>
            <SelectorCardTitle>{bag.title}</SelectorCardTitle>
            <SelectorCardAside>
              <Price variant="display" size="sm">
                <PriceAmount tone="sale">
                  {money(bag.price)}
                  <PriceSuffix>/each</PriceSuffix>
                </PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCardContent>
          <SelectorCardMedia layout="bleed">
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          {bag.label ? (
            <SelectorCardLabel position="top-center" variant="positive" shape="rounded">
              {bag.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

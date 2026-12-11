import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceCompare, PriceGroup } from "../primitives/price";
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

// One bottle is $34.95; two together are $59.90, $10 under buying them one at a time.
const packs = [
  { value: "1", title: "1 × Night Balm", price: 3495, compare: 6990, label: null },
  { value: "2", title: "2 × Night Balm", price: 5990, compare: 13980, label: "Best choice" },
];

/** Packs with a thumbnail at the end; the chosen card's border and fill are the only mark. */
export default function Pairs() {
  return (
    // Each card needs 188px for its title, both prices and the thumbnail on one line; narrower, the grid becomes a list.
    <SelectorGroup
      aria-label="Pack"
      name="pack"
      defaultValue="2"
      layout="grid"
      columns={2}
      style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 47)" } as CommerceStyle}
    >
      {packs.map((pack) => (
        <SelectorCard key={pack.value} value={pack.value} size="sm">
          <SelectorCardIndicator hidden />
          <SelectorCardContent>
            <SelectorCardTitle>{pack.title}</SelectorCardTitle>
            <SelectorCardAside>
              <Price variant="display" size="sm">
                <PriceGroup>
                  <PriceAmount>{money(pack.price)}</PriceAmount>
                  {pack.compare ? <PriceCompare>{money(pack.compare)}</PriceCompare> : null}
                </PriceGroup>
              </Price>
            </SelectorCardAside>
          </SelectorCardContent>
          <SelectorCardMedia>
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          {pack.label ? <SelectorCardLabel position="top-center">{pack.label}</SelectorCardLabel> : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

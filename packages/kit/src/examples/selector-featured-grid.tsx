import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

// A bag is $24.00. The larger the set, the larger the saving: 13%, 23% and 32% off, so the banner sits on the set
// that earns it.
const sets = [
  { value: "1", title: "1 bag", price: 2090, compare: 2400, featured: null },
  { value: "2", title: "2 bags", price: 3690, compare: 4800, featured: null },
  { value: "3", title: "3 bags", price: 4890, compare: 7200, featured: "Best deal" },
];

/** Bags with a photo tile; the featured one carries a banner above it. Cards align to the bottom. */
export default function FeaturedGrid() {
  return (
    // Three 84px cards fit a 320px phone inside its gutters. Narrower than that the group is a list, never two cards and one alone.
    // Bottom-aligned cards keep their own height, so every title is short enough for one line in the narrowest column:
    // the two cards without a banner stay level with each other.
    <SelectorGroup aria-label="Bags" name="bags" defaultValue="1" layout="grid" columns={3} align="end" style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)" } as CommerceStyle}>
      {sets.map((set) => (
        <SelectorCard key={set.value} value={set.value} orientation="column" size="sm">
          {set.featured ? (
            <SelectorCardHeader variant="accent" justify="center">
              {set.featured}
            </SelectorCardHeader>
          ) : null}
          <SelectorCardIndicator hidden />
          <SelectorCardMedia layout="full">
            <Placeholder ratio="wide-16x9" />
          </SelectorCardMedia>
          <SelectorCardContent>
            <SelectorCardTitle>{set.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" size="sm" align="center">
              <PriceCompare>{money(set.compare, 2)}</PriceCompare>
              <PriceAmount>{money(set.price, 2)}</PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

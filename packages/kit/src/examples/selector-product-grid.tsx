import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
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

const bundles = [
  { value: "1", title: "1 × Onyx Sleep", compare: null, price: 3495 },
  { value: "2", title: "2 × Onyx Sleep", compare: 6990, price: 5990, label: "Popular" },
  { value: "3", title: "3 × Onyx Sleep", compare: 10485, price: 7990 },
];

/** Column product bundles with a square photo above the name, a top-center label and stacked prices. */
export default function ProductGrid() {
  return (
    // Three 84px cards fit a 320px phone inside its gutters. Narrower than that the group is a list, never two cards and one alone.
    <SelectorGroup aria-label="Bundle" name="bundle" defaultValue="2" layout="grid" columns={3} style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)" } as CommerceStyle}>
      {bundles.map((bundle) => (
        <SelectorCard key={bundle.value} value={bundle.value} orientation="column" size="sm">
          <SelectorCardIndicator hidden />
          <SelectorCardMedia>
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          <SelectorCardContent>
            <SelectorCardTitle>{bundle.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" size="sm" layout="stacked" align="center">
              {bundle.compare ? <PriceCompare>{money(bundle.compare)}</PriceCompare> : null}
              <PriceAmount>{money(bundle.price)}</PriceAmount>
            </Price>
          </SelectorCardAside>
          {bundle.label ? <SelectorCardLabel position="top-center">{bundle.label}</SelectorCardLabel> : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

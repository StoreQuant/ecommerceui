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
  { value: "1", title: "1 bottle", price: 6999, label: null },
  { value: "2", title: "2 bottles", price: 5999, label: null },
  { value: "3", title: "3 bottles", price: 4999, label: "Best deal" },
];

/** Image-led packs: the photo does the work and the price closes each card. */
export default function ImageGrid() {
  return (
    // Three 84px cards fit a 320px phone inside its gutters. Narrower than that the group is a list, never two cards and one alone.
    <SelectorGroup aria-label="Bottles" name="bottles" defaultValue="3" layout="grid" columns={3} style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)" } as CommerceStyle}>
      {packs.map((pack) => (
        <SelectorCard key={pack.value} value={pack.value} orientation="column" size="sm">
          <SelectorCardIndicator hidden />
          <SelectorCardContent>
            <SelectorCardTitle>{pack.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardMedia layout="full">
            <Placeholder ratio="wide-16x9" />
          </SelectorCardMedia>
          <SelectorCardAside>
            <Price variant="display" size="sm" align="center">
              <PriceAmount>
                {money(pack.price)}
                <PriceSuffix>/each</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
          {pack.label ? <SelectorCardLabel position="top-center">{pack.label}</SelectorCardLabel> : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

import { Price, PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFooter,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const packs = [
  { value: "1", title: "1 pack", save: 600, compare: 3500, price: 2900, shipping: null, bonus: null },
  { value: "3", title: "3 pack", save: 3000, compare: 10500, price: 7500, shipping: "Free priority shipping", bonus: "Free travel pouch with the 3 pack" },
];

/** Packs with a photo and a saving each; a pack that unlocks a bonus shows it, with its own photo, in a footer strip. */
export default function FooterPhoto() {
  return (
    <SelectorGroup aria-label="Pack" name="pack" defaultValue="1">
      {packs.map((pack) => (
        <SelectorCard key={pack.value} value={pack.value}>
          <SelectorCardIndicator />
          <SelectorCardMedia>
            <Placeholder ratio="square-1x1" />
          </SelectorCardMedia>
          <SelectorCardContent>
            <SelectorCardTitle>
              {pack.title}
              <PriceBadge shape="pill" size="sm">
                {`Save ${money(pack.save)}`}
              </PriceBadge>
            </SelectorCardTitle>
            {pack.shipping ? <SelectorCardDescription>{pack.shipping}</SelectorCardDescription> : null}
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" layout="stacked" align="end">
              <PriceCompare>{money(pack.compare)}</PriceCompare>
              <PriceAmount>{money(pack.price)}</PriceAmount>
            </Price>
          </SelectorCardAside>
          {pack.bonus ? (
            <SelectorCardFooter>
              <SelectorCardMedia>
                <Placeholder ratio="square-1x1" />
              </SelectorCardMedia>
              <strong>{pack.bonus}</strong>
            </SelectorCardFooter>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

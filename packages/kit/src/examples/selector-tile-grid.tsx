import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const tiers = [
  { value: "1", title: "1 jar", each: 5400 },
  { value: "3", title: "3 jars", each: 4600 },
  { value: "6", title: "6 jars", each: 3900 },
];

/** Every tile at least this tall, whatever it holds. */
const TILE = { "--cui-selector-min-height": "calc(var(--cui-spacing) * 22)" } as CommerceStyle;

/**
 * Short tiles that stay three across on any phone: `collapse={false}` keeps `columns` at every width instead of
 * becoming a list, and `--cui-selector-min-height` gives the tiles one height.
 */
export default function TileGrid() {
  return (
    <SelectorGroup aria-label="Supply" name="supply" defaultValue="3" layout="grid" columns={3} collapse={false} spacing="sm" style={TILE}>
      {tiers.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value} orientation="column" size="sm" align="center">
          <SelectorCardIndicator hidden />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price size="sm" align="center">
              <PriceAmount>
                {money(tier.each)}
                <PriceSuffix> / jar</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

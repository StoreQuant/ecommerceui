import { Checkbox } from "../primitives/checkbox";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "../primitives/item";
import { Price, PriceAmount } from "../primitives/price";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** A checkbox named by aria-label beside an item row with its own title and price. */
export default function CheckboxNoLabel() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <Item>
        <Checkbox name="add-on" value="travel-pouch" aria-label="Add Travel pouch to your order" />
        <ItemMedia>
          <Placeholder ratio="square-1x1" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Travel pouch</ItemTitle>
          <ItemDescription>Fits a month of refills</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Price>
            <PriceAmount>{money(1200, 2)}</PriceAmount>
          </Price>
        </ItemActions>
      </Item>
    </div>
  );
}

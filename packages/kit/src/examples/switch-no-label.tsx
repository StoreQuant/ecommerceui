import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "../primitives/item";
import { Switch } from "../primitives/switch";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** A switch named by aria-label inside an item row's trailing actions. */
export default function SwitchNoLabel() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <Item>
        <ItemMedia>
          <Placeholder ratio="square-1x1" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Shipping protection</ItemTitle>
          <ItemDescription>{`${money(295)} covers loss or theft.`}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Switch name="shipping-protection" aria-label={`Add shipping protection for ${money(295)}`} />
        </ItemActions>
      </Item>
    </div>
  );
}

import { Rating } from "../primitives/rating";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardTitle,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

/** A one-tap add-on beside the buy button: the switch adds the pillow set, and the struck-through price is the set's regular price. */
export default function UpsellSwitch() {
  return (
    <SelectorCard type="checkbox" name="addon" value="pillow-set" align="center">
      <SelectorCardMedia>
        <Placeholder ratio="square-1x1" />
      </SelectorCardMedia>
      <SelectorCardContent>
        <Rating label="Rated 4.8 out of 5 from 8,242 reviews">4.8 (8,242)</Rating>
        <SelectorCardTitle>Cooling pillow set</SelectorCardTitle>
        <SelectorCardAside>
          <Price variant="display" size="sm">
            <PriceCompare>{money(17800)}</PriceCompare>
            <PriceAmount>{`+${money(8900)}`}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCardContent>
      <SelectorCardIndicator appearance="switch" />
    </SelectorCard>
  );
}

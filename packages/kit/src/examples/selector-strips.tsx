import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFooter,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

/** Muted strips across the top and bottom edges; a footer's second part ends the line. */
export default function Strips() {
  return (
    <SelectorGroup aria-label="Bundle" name="bundle-strips" defaultValue="3">
      <SelectorCard value="3">
        <SelectorCardHeader>Your morning coffee, delivered</SelectorCardHeader>
        <SelectorCardIndicator appearance="check" />
        <SelectorCardContent>
          <SelectorCardTitle>3-month supply</SelectorCardTitle>
          <SelectorCardDescription>6 bottles · Choose your flavors</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceCompare>{money(12000)}</PriceCompare>
            <PriceAmount>{money(9000)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardFooter>
          <span>Free priority shipping</span>
          <span>Arrives in 2–4 days</span>
        </SelectorCardFooter>
      </SelectorCard>
      <SelectorCard value="1">
        <SelectorCardIndicator appearance="check" />
        <SelectorCardContent>
          <SelectorCardTitle>1-month supply</SelectorCardTitle>
          <SelectorCardDescription>2 bottles</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price variant="display" align="end">
            <PriceAmount>{money(4000)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <SelectorCardFooter>
          <span>Standard shipping</span>
          <span>Arrives in 5–8 days</span>
        </SelectorCardFooter>
      </SelectorCard>
    </SelectorGroup>
  );
}

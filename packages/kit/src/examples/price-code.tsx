import { Price, PriceAmount, PriceBadge, PriceCode, PriceCompare, PriceGroup } from "../primitives/price";
import { money } from "./_lib/money";

/** Large display price paired with a savings badge and a required discount code. */
export default function PriceWithCode() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display" size="lg">
        <PriceGroup>
          <PriceCompare>{money(20000)}</PriceCompare>
          <PriceAmount weight="bold">{money(8800)}</PriceAmount>
        </PriceGroup>
        <PriceBadge>56% off</PriceBadge>
        <PriceCode label="with code">EPT20</PriceCode>
      </Price>
    </div>
  );
}

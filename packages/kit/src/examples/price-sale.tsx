import { Price, PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";

/** Display sale price in the sale color with a dollar-savings badge. */
export default function PriceSale() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display">
        <PriceAmount tone="sale">{money(2995)}</PriceAmount>
        <PriceCompare>{money(4990)}</PriceCompare>
        <PriceBadge>{`Save ${money(1995)}`}</PriceBadge>
      </Price>
    </div>
  );
}

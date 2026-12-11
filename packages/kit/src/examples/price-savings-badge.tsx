import { Price, PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";

/** Display price line with an original price and a percentage savings badge. */
export default function PriceSavingsBadge() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display">
        <PriceAmount>{money(2495)}</PriceAmount>
        <PriceCompare>{money(4990)}</PriceCompare>
        <PriceBadge>50% off</PriceBadge>
      </Price>
    </div>
  );
}

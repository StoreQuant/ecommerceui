import { Price, PriceAmount, PriceCompare, PriceSavings } from "../primitives/price";
import { money } from "./_lib/money";

/** Inline compact price with original price, current amount and percentage savings. */
export default function PriceInline() {
  return (
    <Price>
      <PriceCompare>{money(18000, 2)}</PriceCompare>
      <PriceAmount>{money(11700, 2)}</PriceAmount>
      <PriceSavings>Save 35%</PriceSavings>
    </Price>
  );
}

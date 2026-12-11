import { Price, PriceAmount, PriceBadge, PriceCompare, PriceSuffix } from "../primitives/price";
import { money } from "./_lib/money";

/** Large display price with an original price, unit suffix and savings badge. */
export default function PriceHero() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display" size="lg">
        <PriceCompare>{money(4990)}</PriceCompare>
        <PriceAmount>
          {money(2495)}
          <PriceSuffix>/bag</PriceSuffix>
        </PriceAmount>
        <PriceBadge>50% off first order</PriceBadge>
      </Price>
    </div>
  );
}

import { Price, PriceAmount, PriceBadge, PriceCompare, PriceGroup, PriceLabel } from "../primitives/price";
import { money } from "./_lib/money";

/** Summary line with a savings label at the start and the price group at the end. */
export default function PriceSavingLabel() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display" align="between">
        <PriceLabel>{`You’re saving ${money(1995)}`}</PriceLabel>
        <PriceGroup>
          <PriceAmount>{money(2995)}</PriceAmount>
          <PriceCompare>{money(4990)}</PriceCompare>
          <PriceBadge>40% off</PriceBadge>
        </PriceGroup>
      </Price>
    </div>
  );
}

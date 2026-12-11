import { Price, PriceAmount, PriceBadge, PriceCompare, PriceGroup, PriceLabel } from "../primitives/price";
import { money } from "./_lib/money";

/** Summary total line showing the original and final amounts opposite a dollar-savings badge. */
export default function PriceTotalSavings() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display" align="between">
        <PriceGroup>
          <PriceLabel emphasis="strong">Total:</PriceLabel>
          <PriceCompare>{money(7990)}</PriceCompare>
          <PriceAmount weight="bold">{money(4794)}</PriceAmount>
        </PriceGroup>
        <PriceBadge>{`Your savings: ${money(3196)}`}</PriceBadge>
      </Price>
    </div>
  );
}

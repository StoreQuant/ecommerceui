import { Price, PriceAmount, PriceGroup, PriceLabel, PriceSuffix } from "../primitives/price";
import { money } from "./_lib/money";

/** Split display price placing the package price at the start and the unit price at the end. */
export default function PriceSplit() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display" align="between">
        <PriceGroup>
          <PriceLabel>Only</PriceLabel>
          <PriceAmount weight="bold">
            {money(8900, 2)}
            <PriceSuffix>/box</PriceSuffix>
          </PriceAmount>
        </PriceGroup>
        <PriceAmount weight="normal">
          {money(297)}
          <PriceSuffix>/stick</PriceSuffix>
        </PriceAmount>
      </Price>
    </div>
  );
}

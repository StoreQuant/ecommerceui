import { Price, PriceAmount, PriceBadge, PriceCompare, PriceNote } from "../primitives/price";
import { money } from "./_lib/money";

/** Display price with a first-order savings badge and an explanatory footnote. */
export default function PriceFirstOrder() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display">
        <PriceAmount>{money(2495)}</PriceAmount>
        <PriceCompare>{money(4990)}</PriceCompare>
        <PriceBadge>Save 50% first order*</PriceBadge>
        <PriceNote>{`*First order only, then ${money(4990)} per delivery.`}</PriceNote>
      </Price>
    </div>
  );
}

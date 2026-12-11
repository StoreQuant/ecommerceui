import {
  PriceBreakdown,
  PriceBreakdownDivider,
  PriceBreakdownItem,
  PriceBreakdownLabel,
  PriceBreakdownList,
  PriceBreakdownTab,
  PriceBreakdownValue,
} from "../primitives/price-breakdown";
import { money } from "./_lib/money";

/** Two-figure callout comparing a subscriber price against a one-time price. */
export default function PriceBreakdownSubscription() {
  return (
    <div style={{ width: "min(100% - 32px, 420px)", margin: "0 auto" }}>
      <PriceBreakdown>
        <PriceBreakdownTab>Subscribe and save 20%</PriceBreakdownTab>
        <PriceBreakdownList>
          <PriceBreakdownItem>
            <PriceBreakdownLabel>Subscriber price</PriceBreakdownLabel>
            <PriceBreakdownValue>{money(6320)}</PriceBreakdownValue>
          </PriceBreakdownItem>
          <PriceBreakdownDivider />
          <PriceBreakdownItem>
            <PriceBreakdownLabel>One-time price</PriceBreakdownLabel>
            <PriceBreakdownValue compare>{money(7900, 2)}</PriceBreakdownValue>
          </PriceBreakdownItem>
        </PriceBreakdownList>
      </PriceBreakdown>
    </div>
  );
}

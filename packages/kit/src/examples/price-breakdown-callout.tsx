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

/** Boxed three-figure savings breakdown under a sale tab that stacks in a narrow column. */
export default function PriceBreakdownCallout() {
  // The breakdown stacks on its own width, so the wrapper stands in for a buy box in 16px page gutters: 358px on a
  // 390px phone, where the figures stack as they do on every phone, and 420px on a wider page, where they share a line.
  return (
    <div style={{ width: "min(100% - 32px, 420px)", margin: "0 auto" }}>
      <PriceBreakdown>
        <PriceBreakdownTab>Save 69% + free shipping</PriceBreakdownTab>
        <PriceBreakdownList>
          <PriceBreakdownItem>
            <PriceBreakdownLabel>Sale price</PriceBreakdownLabel>
            <PriceBreakdownValue>{money(12700, 2)}</PriceBreakdownValue>
          </PriceBreakdownItem>
          <PriceBreakdownDivider />
          <PriceBreakdownItem>
            <PriceBreakdownLabel>Original price</PriceBreakdownLabel>
            <PriceBreakdownValue compare>{money(40995)}</PriceBreakdownValue>
          </PriceBreakdownItem>
          <PriceBreakdownDivider />
          <PriceBreakdownItem>
            <PriceBreakdownLabel>You save</PriceBreakdownLabel>
            <PriceBreakdownValue tone="sale">{money(28295)}</PriceBreakdownValue>
          </PriceBreakdownItem>
        </PriceBreakdownList>
      </PriceBreakdown>
    </div>
  );
}

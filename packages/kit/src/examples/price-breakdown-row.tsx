import {
  PriceBreakdown,
  PriceBreakdownAside,
  PriceBreakdownChip,
  PriceBreakdownDivider,
  PriceBreakdownItem,
  PriceBreakdownLabel,
  PriceBreakdownList,
  PriceBreakdownNote,
  PriceBreakdownValue,
} from "../primitives/price-breakdown";
import { money } from "./_lib/money";

/** Row price breakdown with two figures on a rule and a savings note and scarcity chip aside. */
export default function PriceBreakdownRow() {
  // The breakdown lays out on its own width, so the wrapper stands in for a buy box in 16px page gutters: 358px on a
  // 390px phone, where the aside takes the line under the figures as it does on every phone, and 420px on a wider
  // page, where it ends theirs.
  return (
    <div style={{ width: "min(100% - 32px, 420px)", margin: "0 auto" }}>
      <PriceBreakdown variant="row">
        <PriceBreakdownList>
          <PriceBreakdownItem>
            <PriceBreakdownLabel>Offer price</PriceBreakdownLabel>
            <PriceBreakdownValue>{money(16497)}</PriceBreakdownValue>
          </PriceBreakdownItem>
          <PriceBreakdownDivider />
          <PriceBreakdownItem>
            <PriceBreakdownLabel>Regular price</PriceBreakdownLabel>
            <PriceBreakdownValue compare>{money(46695)}</PriceBreakdownValue>
          </PriceBreakdownItem>
        </PriceBreakdownList>
        <PriceBreakdownAside>
          <PriceBreakdownNote>{`You save ${money(30198)}`}</PriceBreakdownNote>
          <PriceBreakdownChip>
            Sell-out risk: <strong>high</strong>
          </PriceBreakdownChip>
        </PriceBreakdownAside>
      </PriceBreakdown>
    </div>
  );
}

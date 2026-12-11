import {
  VolumeTable,
  VolumeTableGroup,
  VolumeTableHeader,
  VolumeTableLabel,
  VolumeTableOption,
  VolumeTableTier,
  VolumeTableValue,
} from "../selectors/volume-table";
import { money } from "./_lib/money";

// One bottle is $44.99; two take 10% off each, three 15% and four 25%. Orders of three or more ship free.
const tiers = [
  { value: "4", quantity: "4 bottles", price: 3374, shipping: 0, free: true },
  { value: "3", quantity: "3 bottles", price: 3824, shipping: 0, free: true },
  { value: "2", quantity: "2 bottles", price: 4049, shipping: 699, free: false },
  { value: "1", quantity: "1 bottle", price: 4499, shipping: 699, free: false },
];

/** Selectable volume pricing rows with per-bottle prices and shipping labels under a header band. */
export default function VolumeTableSelect() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VolumeTable>
        <VolumeTableHeader>Buy more, save more</VolumeTableHeader>
        <VolumeTableGroup name="quantity" defaultValue="4">
          {tiers.map((tier) => (
            <VolumeTableOption key={tier.value} value={tier.value}>
              <VolumeTableTier>{tier.quantity}</VolumeTableTier>
              <VolumeTableValue>{`${money(tier.price)} each`}</VolumeTableValue>
              <VolumeTableLabel tone={tier.free ? "positive" : "neutral"}>{tier.free ? "Free shipping" : `${money(tier.shipping)} shipping`}</VolumeTableLabel>
            </VolumeTableOption>
          ))}
        </VolumeTableGroup>
      </VolumeTable>
    </div>
  );
}

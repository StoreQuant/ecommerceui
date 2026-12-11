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

// One bag is $18.00; two take 10% off each, three 15% and six 20%. Each tier is a pack with its own stock: the
// three-bag pack is nearly gone and the six-bag case is out of stock.
const tiers = [
  { value: "1", quantity: "1 bag", price: 1800 },
  { value: "2", quantity: "2 bags", price: 1620 },
  { value: "3", quantity: "3 bags", price: 1530, stock: "Only 4 left" },
  { value: "6", quantity: "6 bags", price: 1440, soldOut: true },
];

/** Selectable volume tiers showing an urgency low-stock label and a disabled sold-out row. */
export default function VolumeTableSoldOut() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VolumeTable>
        <VolumeTableHeader>Choose your bundle</VolumeTableHeader>
        <VolumeTableGroup name="quantity" defaultValue="2">
          {tiers.map((tier) => (
            <VolumeTableOption key={tier.value} value={tier.value} disabled={tier.soldOut}>
              <VolumeTableTier>{tier.quantity}</VolumeTableTier>
              <VolumeTableValue>{`${money(tier.price, 2)} each`}</VolumeTableValue>
              {tier.soldOut ? <VolumeTableLabel tone="neutral">Sold out</VolumeTableLabel> : tier.stock ? <VolumeTableLabel tone="urgency">{tier.stock}</VolumeTableLabel> : null}
            </VolumeTableOption>
          ))}
        </VolumeTableGroup>
      </VolumeTable>
    </div>
  );
}

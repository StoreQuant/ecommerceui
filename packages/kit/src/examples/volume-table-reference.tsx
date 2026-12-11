import {
  VolumeTable,
  VolumeTableHeader,
  VolumeTableRow,
  VolumeTableTier,
  VolumeTableValue,
} from "../selectors/volume-table";

const tiers = [
  { quantity: "5–9 items", discount: "15% off" },
  { quantity: "10–19 items", discount: "25% off" },
  { quantity: "20+ items", discount: "35% off" },
];

/** Read-only reference rows listing bulk quantity discounts without radio controls. */
export default function VolumeTableReference() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VolumeTable>
        <VolumeTableHeader>Quantity discounts</VolumeTableHeader>
        {tiers.map((tier) => (
          <VolumeTableRow key={tier.quantity}>
            <VolumeTableTier>{tier.quantity}</VolumeTableTier>
            <VolumeTableValue>{tier.discount}</VolumeTableValue>
          </VolumeTableRow>
        ))}
      </VolumeTable>
    </div>
  );
}

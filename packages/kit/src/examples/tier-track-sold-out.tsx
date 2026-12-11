import { TierTrack, TierTrackItem, TierTrackLabel, TierTrackNote } from "../selectors/tier-track";
import { money } from "./_lib/money";

const packs = [
  { value: "1", label: "1 pack", unit: 2400 },
  { value: "3", label: "3 packs", unit: 2100 },
  { value: "6", label: "6 packs", unit: 1950 },
  { value: "12", label: "12 packs", unit: null, soldOut: true },
];

/** A tier that cannot ship stays on the line with its reason, and the shopper cannot choose it. */
export default function TierTrackSoldOut() {
  return (
    <TierTrack aria-label="Packs" name="packs" defaultValue="3">
      {packs.map((pack) => (
        <TierTrackItem key={pack.value} value={pack.value} disabled={pack.soldOut}>
          <TierTrackLabel>{pack.label}</TierTrackLabel>
          <TierTrackNote>{pack.unit !== null ? `${money(pack.unit, 2)}/each` : "Sold out"}</TierTrackNote>
        </TierTrackItem>
      ))}
    </TierTrack>
  );
}

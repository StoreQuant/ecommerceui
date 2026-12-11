import { TierTrack, TierTrackItem, TierTrackLabel, TierTrackNote } from "../selectors/tier-track";

const sets = [
  { value: "2", label: "2 sets", off: "15% off" },
  { value: "4", label: "4 sets", off: "20% off" },
  { value: "6", label: "6 sets", off: "25% off" },
  { value: "8", label: "8 sets", off: "30% off" },
];

/** Bigger orders, bigger discounts: the percentage each tier earns reads under its stop. */
export default function TierTrackDiscounts() {
  return (
    <TierTrack aria-label="Sets" name="sets" defaultValue="4" variant="plain">
      {sets.map((set) => (
        <TierTrackItem key={set.value} value={set.value}>
          <TierTrackLabel>{set.label}</TierTrackLabel>
          <TierTrackNote>{set.off}</TierTrackNote>
        </TierTrackItem>
      ))}
    </TierTrack>
  );
}

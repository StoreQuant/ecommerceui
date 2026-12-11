import { TierTrack, TierTrackBadge, TierTrackItem, TierTrackLabel, TierTrackNote } from "../selectors/tier-track";
import { money } from "./_lib/money";

const tiers = [
  { value: "1", label: "1 bottle", unit: 1747 },
  { value: "2", label: "2 bottles", unit: 1677 },
  { value: "3", label: "3 bottles", unit: 1607 },
  { value: "4", label: "4+ bottles", unit: 1537, badge: "Best deal" },
];

export const previews = [
  { label: "Panel", props: {} },
  { label: "Plain", props: { variant: "plain" } },
];

/** Volume pricing as a line: each tier's unit price under its stop, filled up to the tier the shopper chose. */
export default function TierTrackUnitPrice({ variant = "panel" }: { variant?: "panel" | "plain" }) {
  return (
    <TierTrack aria-label="Bottles" name="bottles" defaultValue="2" variant={variant}>
      {tiers.map((tier) => (
        <TierTrackItem key={tier.value} value={tier.value}>
          {tier.badge ? <TierTrackBadge>{tier.badge}</TierTrackBadge> : null}
          <TierTrackLabel>{tier.label}</TierTrackLabel>
          <TierTrackNote>{`${money(tier.unit)}/each`}</TierTrackNote>
        </TierTrackItem>
      ))}
    </TierTrack>
  );
}

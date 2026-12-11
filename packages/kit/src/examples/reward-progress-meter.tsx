import {
  RewardProgress,
  RewardProgressBadge,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressNote,
  RewardProgressStep,
} from "../primitives/reward-progress";
import { money } from "./_lib/money";

export const previews = [
  { label: "2 bags", props: { bags: 2 } },
  { label: "3 bags", props: { bags: 3 } },
];

const tiers = [
  { bags: 1, label: "1 Bag", price: 3495 },
  { bags: 2, label: "2 Bags", price: 2995 },
  { bags: 3, label: "3 Bags", price: 2495 },
  { bags: 4, label: "4+ Bags", price: 1995, badge: "Best deal" },
];

/** A compact per-bag price meter with tier labels above the track and a best-deal badge. */
export default function RewardProgressMeter({ bags = 2 }: { bags?: number }) {
  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto" }}>
      <RewardProgress
        layout="meter"
        value={bags}
        stops={tiers.map((tier) => tier.bags)}
        completeLabel="Unlocked"
        upcomingLabel="Locked"
        aria-label="Price per bag"
      >
        {tiers.map((tier) => (
          <RewardProgressStep key={tier.label} status={tier.bags < bags ? "complete" : tier.bags === bags ? "current" : "upcoming"}>
            {tier.badge ? <RewardProgressBadge>{tier.badge}</RewardProgressBadge> : null}
            <RewardProgressLabel>{tier.label}</RewardProgressLabel>
            <RewardProgressMarker />
            {/* The wbr is where a column narrower than the price breaks the line: the unit drops under the amount. */}
            <RewardProgressNote>
              {money(tier.price)}
              <wbr />
              /ea
            </RewardProgressNote>
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

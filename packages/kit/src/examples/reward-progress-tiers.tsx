import {
  RewardProgress,
  RewardProgressBonus,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressNote,
  RewardProgressStep,
  type RewardProgressProps,
} from "../primitives/reward-progress";
import { money } from "./_lib/money";

export const previews = [
  { label: "Filled", props: { variant: "filled" } },
  { label: "Outline", props: { variant: "outline" } },
];

const tiers = [
  { bags: 1, label: "1 Bag", price: 3495 },
  { bags: 2, label: "2 Bags", price: 2995, bonus: "+ 2 free gifts" },
  { bags: 3, label: "3+ Bags", price: 2495, bonus: "+ 2 free gifts" },
];

function Lock({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="8.5" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d={open ? "M6.5 8.5V6a3.5 3.5 0 0 1 6.8-1.2" : "M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="13.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

/** Bundle savings tiers with lock markers, per-bag prices and bonus gifts over a progress bar. */
export default function RewardProgressTiers({ variant = "filled" }: { variant?: RewardProgressProps["variant"] }) {
  const bags = 2;
  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto" }}>
      <RewardProgress
        layout="tiers"
        variant={variant}
        value={bags}
        stops={tiers.map((tier) => tier.bags)}
        completeLabel="Unlocked"
        upcomingLabel="Locked"
        aria-label="Bundle savings"
      >
        {tiers.map((tier) => (
          <RewardProgressStep key={tier.label} status={tier.bags < bags ? "complete" : tier.bags === bags ? "current" : "upcoming"}>
            <RewardProgressMarker>
              <Lock open={tier.bags <= bags} />
            </RewardProgressMarker>
            <RewardProgressLabel>{tier.label}</RewardProgressLabel>
            <RewardProgressNote>{`${money(tier.price)}/ea`}</RewardProgressNote>
            {tier.bonus ? <RewardProgressBonus>{tier.bonus}</RewardProgressBonus> : null}
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

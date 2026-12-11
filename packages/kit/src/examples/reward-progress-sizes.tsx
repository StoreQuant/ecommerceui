import {
  RewardProgress,
  RewardProgressMarker,
  RewardProgressStep,
  type RewardProgressProps,
} from "../primitives/reward-progress";

export const previews = [
  { label: "Small", props: { size: "sm" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Large", props: { size: "lg" } },
];

/** Step progress markers in small, medium and large sizes. */
export default function RewardProgressSizes({ size = "sm" }: { size?: RewardProgressProps["size"] }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <RewardProgress size={size} aria-label="Checkout progress">
        {[1, 2, 3].map((step) => (
          <RewardProgressStep key={step} status={step === 1 ? "complete" : step === 2 ? "current" : "upcoming"}>
            <RewardProgressMarker>{step}</RewardProgressMarker>
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

import { RewardProgress, RewardProgressMarker, RewardProgressStep } from "../primitives/reward-progress";

/** The start of a flow: the first step is current and the rest are still ahead. */
export default function RewardProgressSteps() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <RewardProgress aria-label="Checkout progress">
        {[1, 2, 3, 4].map((step) => (
          <RewardProgressStep key={step} status={step === 1 ? "current" : "upcoming"}>
            <RewardProgressMarker>{step}</RewardProgressMarker>
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

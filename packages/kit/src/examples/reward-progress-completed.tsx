import { RewardProgress, RewardProgressMarker, RewardProgressStep } from "../primitives/reward-progress";

export const previews = [
  { label: "1 step", props: { completed: 1 } },
  { label: "2 steps", props: { completed: 2 } },
];

/** Completed steps swap their number for a check; the step after them is current. */
export default function RewardProgressCompleted({ completed = 1 }: { completed?: number }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <RewardProgress aria-label="Account setup">
        {[1, 2, 3, 4].map((step) => (
          <RewardProgressStep
            key={step}
            status={step <= completed ? "complete" : step === completed + 1 ? "current" : "upcoming"}
          >
            <RewardProgressMarker>{step}</RewardProgressMarker>
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

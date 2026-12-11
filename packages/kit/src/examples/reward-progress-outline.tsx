import {
  RewardProgress,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressStep,
} from "../primitives/reward-progress";

export const previews = [
  { label: "Shipped", props: { current: 2 } },
  { label: "In transit", props: { current: 3 } },
];

const steps = ["Ordered", "Shipped", "In transit", "Delivered"];

/** Outline-variant progress steps with unnumbered markers and visually hidden step names. */
export default function RewardProgressOutline({ current = 2 }: { current?: number }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <RewardProgress variant="outline" aria-label="Order progress">
        {steps.map((name, index) => (
          <RewardProgressStep key={name} status={index + 1 < current ? "complete" : index + 1 === current ? "current" : "upcoming"}>
            <RewardProgressMarker />
            {/* A marker with no number still needs a name: screen readers get the label, the row stays markers only. */}
            <RewardProgressLabel visuallyHidden>{name}</RewardProgressLabel>
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

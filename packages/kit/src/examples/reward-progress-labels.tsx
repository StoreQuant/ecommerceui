import {
  RewardProgress,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressStep,
} from "../primitives/reward-progress";

export const previews = [
  { label: "Checkout", props: { mode: "checkout" } },
  { label: "Order status", props: { mode: "order" } },
];

const flows = {
  checkout: { label: "Checkout progress", steps: ["Cart", "Shipping", "Payment", "Confirm"], variant: "filled" },
  order: { label: "Order status", steps: ["Ordered", "Shipped", "In transit", "Delivered"], variant: "outline" },
} as const;

/** Progress steps with visible labels under each marker in filled and outline variants. */
export default function RewardProgressLabels({ mode = "checkout" }: { mode?: keyof typeof flows }) {
  const flow = flows[mode];
  const current = 2;
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <RewardProgress variant={flow.variant} aria-label={flow.label}>
        {flow.steps.map((name, index) => (
          <RewardProgressStep
            key={name}
            status={index < current ? "complete" : index === current ? "current" : "upcoming"}
          >
            <RewardProgressMarker>{flow.variant === "filled" ? index + 1 : null}</RewardProgressMarker>
            <RewardProgressLabel>{name}</RewardProgressLabel>
          </RewardProgressStep>
        ))}
      </RewardProgress>
    </div>
  );
}

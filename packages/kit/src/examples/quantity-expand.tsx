import { QuantityStepper, type QuantityStepperProps } from "../primitives/quantity-stepper";

export const previews = [
  { label: "Default", props: {} },
  { label: "Extra small", props: { size: "xs" } },
  { label: "Small", props: { size: "sm" } },
  { label: "Start at 2", props: { defaultValue: 2 } },
];

/** A round plus button that expands into a quantity stepper on add and folds back at zero. */
export default function QuantityExpand({ size = "md", defaultValue = 0 }: { size?: QuantityStepperProps["size"]; defaultValue?: number }) {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <QuantityStepper variant="expand" label="Cherry Pie" name="cherry-pie" size={size} defaultValue={defaultValue} max={10} />
    </div>
  );
}

import { QuantityStepper, type QuantityStepperProps } from "../primitives/quantity-stepper";

export const previews = [
  { label: "Default", props: {} },
  { label: "Small", props: { size: "sm" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Custom label", props: { addLabel: "Add to bundle" } },
];

/** A quantity stepper that starts as an Add button and opens in place into a stepper on the first add. */
export default function QuantityAdd({ size = "md", addLabel = "Add" }: { size?: QuantityStepperProps["size"]; addLabel?: string }) {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <QuantityStepper variant="add" label="Cherry Pie" name="cherry-pie" size={size} addLabel={addLabel} max={10} />
    </div>
  );
}

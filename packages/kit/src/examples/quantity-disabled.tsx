import { QuantityStepper, type QuantityStepperProps } from "../primitives/quantity-stepper";

export const previews = [
  { label: "Stepper", props: {} },
  { label: "Sold out", props: { variant: "add", addLabel: "Sold out" } },
  { label: "Round +", props: { variant: "expand" } },
];

/** Disabled quantity steppers in inline, sold-out add button and round plus variants. */
export default function QuantityDisabled({ variant = "inline", addLabel = "Add" }: { variant?: QuantityStepperProps["variant"]; addLabel?: string }) {
  return <QuantityStepper variant={variant} label="Cherry Pie" name="cherry-pie" defaultValue={variant === "inline" ? 1 : 0} max={10} addLabel={addLabel} disabled />;
}

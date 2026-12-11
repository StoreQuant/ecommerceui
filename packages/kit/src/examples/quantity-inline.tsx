import { QuantityStepper, type QuantityStepperProps } from "../primitives/quantity-stepper";

export const previews = [
  { label: "Default", props: {} },
  { label: "Extra small", props: { size: "xs" } },
  { label: "Small", props: { size: "sm" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Extra large", props: { size: "xl" } },
];

/** An inline quantity stepper across the five control heights, bounded between 1 and 10. */
export default function QuantityInline({ size = "md" }: { size?: QuantityStepperProps["size"] }) {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <QuantityStepper label="Coffee" name="quantity" size={size} min={1} max={10} />
    </div>
  );
}

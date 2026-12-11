import { Checkbox } from "../primitives/checkbox";

// Smallest first, each named in words; `sm` (Small) is the default size.
export const previews = [
  { label: "Extra small", props: { size: "xs" } },
  { label: "Small", props: { size: "sm" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Large", props: { size: "lg" } },
];

/** Checkbox box sizes from extra small to large while keeping a 44px touch target. */
export default function CheckboxSizes({ size = "sm" }: { size?: "xs" | "sm" | "md" | "lg" }) {
  return <Checkbox name="gift-wrap" defaultChecked size={size} label="Gift wrap this order" description="Wrapped by hand, with a card for your message." />;
}

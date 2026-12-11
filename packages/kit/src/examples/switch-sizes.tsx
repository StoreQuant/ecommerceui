import { Switch } from "../primitives/switch";

// Largest first: `md` is the default size. The labels are the prop values, so three fit on a phone.
export const previews = [
  { label: "md", props: { size: "md" } },
  { label: "sm", props: { size: "sm" } },
  { label: "xs", props: { size: "xs" } },
];

/** Medium, small and extra-small switch track sizes keeping a 44px touch target. */
export default function SwitchSizes({ size = "md" }: { size?: "xs" | "sm" | "md" }) {
  return <Switch name="ship-together" defaultChecked size={size} label="Ship my items together" />;
}

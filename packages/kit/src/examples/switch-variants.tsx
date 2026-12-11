import { Switch } from "../primitives/switch";

export const previews = [
  { label: "Solid", props: { variant: "solid" } },
  { label: "Outline", props: { variant: "outline" } },
  { label: "Plain", props: { variant: "plain" } },
];

/** Solid, outline and plain switch track variants in the on state. */
export default function SwitchVariants({ variant = "solid" }: { variant?: "solid" | "outline" | "plain" }) {
  return <Switch name="gift" defaultChecked variant={variant} label="This order is a gift" description="Prices stay off the packing slip." />;
}

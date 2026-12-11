import { Checkbox } from "../primitives/checkbox";

export const previews = [
  { label: "Solid", props: { variant: "solid" } },
  { label: "Outline", props: { variant: "outline" } },
  { label: "Soft", props: { variant: "soft" } },
];

/** Solid, outline and soft checked checkbox styles. */
export default function CheckboxStyles({ variant = "solid" }: { variant?: "solid" | "outline" | "soft" }) {
  return <Checkbox name="subscribe" defaultChecked variant={variant} label="Subscribe and save 20%" description="Skip or cancel anytime." />;
}

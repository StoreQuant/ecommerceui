import { Switch } from "../primitives/switch";

export const previews = [
  { label: "Off", props: { state: "off" } },
  { label: "On", props: { state: "on" } },
];

/** Disabled off and on switches with descriptions explaining why they cannot be changed. */
export default function SwitchDisabled({ state = "off" }: { state?: "off" | "on" }) {
  if (state === "on") return <Switch name="carbon-neutral" disabled defaultChecked label="Carbon-neutral delivery" description="Included with every order." />;
  return <Switch name="express" disabled label="Express shipping" description="Not available for this address." />;
}

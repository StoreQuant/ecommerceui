import { Switch } from "../primitives/switch";

/** A subscribe-and-save switch with a label and supporting delivery description. */
export default function SwitchSubscribe() {
  return <Switch name="subscribe" defaultChecked label="Subscribe and save 15%" description="Delivered every 30 days. Skip or cancel anytime." />;
}

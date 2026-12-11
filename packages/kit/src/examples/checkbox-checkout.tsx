import { Checkbox } from "../primitives/checkbox";
import { money } from "./_lib/money";

/** Three checkout checkboxes with labels and supporting descriptions. */
export default function CheckboxCheckout() {
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-2)", maxWidth: 420, margin: "0 auto" }}>
      <Checkbox name="shipping-protection" label={`Add shipping protection for ${money(295)}`} description="Covers lost, stolen or damaged packages." />
      <Checkbox name="gift-wrap" label={`Gift wrap this order for ${money(500, 2)}`} description="Wrapped by hand, with a card for your message." />
      <Checkbox name="minimal-packaging" defaultChecked label="Ship in minimal packaging" description="Skips the outer box and the printed inserts." />
    </div>
  );
}

"use client";

import { Button } from "../primitives/button";
import { Switch } from "../primitives/switch";

// The example is its own form: the required switch stops this submit.
export const ownsForm = true;

/** A required switch in its own form that blocks submit with a custom requiredMessage. */
export default function SwitchRequired() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      style={{ display: "grid", gap: "var(--cui-space-3)", width: "100%", maxWidth: 400, margin: "0 auto" }}
    >
      <Switch
        name="final-sale-accepted"
        required
        requiredMessage="Accept final sale to add this item."
        label="I understand this item is final sale"
        description="Clearance items cannot be returned or exchanged."
      />
      <Button type="submit" size="xl" block>
        Add to cart
      </Button>
    </form>
  );
}

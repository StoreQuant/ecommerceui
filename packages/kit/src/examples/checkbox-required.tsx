"use client";

import { Button } from "../primitives/button";
import { Checkbox } from "../primitives/checkbox";

// The example is its own form: the required box stops this submit.
export const ownsForm = true;

/** A required checkbox in its own form that blocks submit with a custom requiredMessage. */
export default function CheckboxRequired() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      style={{ display: "grid", gap: "var(--cui-space-3)", maxWidth: 420, margin: "0 auto" }}
    >
      <Checkbox
        name="ship-date-confirmed"
        required
        requiredMessage="Confirm the ship date to preorder."
        label="I understand this ships in 6 to 8 weeks"
        description="Your card is charged today."
      />
      <Button type="submit" size="xl" block>
        Preorder now
      </Button>
    </form>
  );
}

"use client";

import { Button } from "../primitives/button";
import { Switch } from "../primitives/switch";
import { useState, type FormEvent } from "react";

// The example is its own form: it refuses the submit itself (`noValidate`) and says why in the switch's `error`.
export const ownsForm = true;

/** A noValidate form showing custom error validation and focus management on a switch. */
export default function SwitchError() {
  const [error, setError] = useState<string>();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (new FormData(form).has("age-confirmed")) return;
    setError("Confirm you are 21 or older to buy wine.");
    // Focus goes to the switch that needs the shopper, as the browser's own validation would send it.
    const control = form.elements.namedItem("age-confirmed");
    if (control instanceof HTMLElement) control.focus();
  };
  return (
    <form noValidate onSubmit={submit} style={{ display: "grid", gap: "var(--cui-space-3)", width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <Switch
        name="age-confirmed"
        required
        error={error}
        onCheckedChange={() => setError(undefined)}
        label="I am 21 or older"
        description="An adult signs for wine at delivery."
      />
      <Button type="submit" size="xl" block>
        Add to cart
      </Button>
    </form>
  );
}

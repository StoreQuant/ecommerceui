"use client";

import { Button } from "../primitives/button";
import { Checkbox } from "../primitives/checkbox";
import { useState, type FormEvent } from "react";
import { money } from "./_lib/money";

// The example is its own form: it refuses the submit itself (`noValidate`) and says why in the box's `error`.
export const ownsForm = true;

/** A noValidate subscription form showing custom error validation and focus management on a checkbox. */
export default function CheckboxTerms() {
  const [error, setError] = useState<string>();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (new FormData(form).has("terms")) return;
    setError("Agree to the terms to subscribe.");
    // Focus goes to the box that needs the shopper, as the browser's own validation would send it.
    const box = form.elements.namedItem("terms");
    if (box instanceof HTMLElement) box.focus();
  };
  return (
    <form noValidate onSubmit={submit} style={{ display: "grid", gap: "var(--cui-space-3)", width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <Checkbox
        name="terms"
        required
        error={error}
        onCheckedChange={() => setError(undefined)}
        label="I agree to the subscription terms"
        description={`Renews every 30 days at ${money(3200, 2)}. Cancel anytime.`}
      />
      <Button type="submit" size="xl" block>
        Start subscription
      </Button>
    </form>
  );
}

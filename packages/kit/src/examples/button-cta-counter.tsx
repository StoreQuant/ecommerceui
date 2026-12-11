"use client";

import { Button, ButtonCounter, ButtonDescription, ButtonText } from "../primitives/button";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { useState } from "react";
import { ButtonFrame } from "./_lib/button-frame";

const MIN = 2;
const DEAL = 4;

// The page counts the sets; the button only shows the count and whether checkout is open yet.
/** A checkout button with a pinned counter pill that activates once the minimum quantity is reached. */
export default function ButtonCtaCounter() {
  const [sets, setSets] = useState(1);
  const ready = sets >= MIN;
  return (
    <ButtonFrame>
      <QuantityStepper label="Sets" name="sets" min={0} max={8} value={sets} onValueChange={setSets} />
      <Button size="xl" block inactive={!ready}>
        <ButtonText>
          {ready ? "Proceed to checkout" : `Select at least ${MIN} sets`}
          {ready && sets < DEAL ? <ButtonDescription>Or add {DEAL - sets} more to save 30%</ButtonDescription> : null}
        </ButtonText>
        <ButtonCounter position="end" label={ready ? `${sets} sets selected` : `${sets} of ${MIN} sets selected`}>
          {ready ? sets : `${sets}/${MIN}`}
        </ButtonCounter>
      </Button>
    </ButtonFrame>
  );
}

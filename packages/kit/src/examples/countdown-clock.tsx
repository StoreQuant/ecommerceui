"use client";

import { Countdown, CountdownClock, CountdownExpired, CountdownLabel } from "../primitives/countdown";
import { useState } from "react";

export const previews = [
  { label: "Plain", props: { variant: "plain" } },
  { label: "Boxed", props: { variant: "boxed" } },
  { label: "Urgent", props: { variant: "boxed", tone: "urgency" } },
];

const HOUR = 3_600_000;

/** A sale six and a half hours from its end. A real page passes the date its server knows: `to={new Date(sale.endsAt)}`. */
export default function CountdownClockExample({ variant = "plain", tone = "neutral" }: { variant?: "plain" | "boxed"; tone?: "neutral" | "urgency" }) {
  const [saleEnds] = useState(() => Date.now() + 6.5 * HOUR);
  return (
    <Countdown to={saleEnds} layout="stacked" tone={tone}>
      <CountdownLabel>Sale ends in</CountdownLabel>
      <CountdownClock variant={variant} />
      <CountdownExpired>The sale has ended</CountdownExpired>
    </Countdown>
  );
}

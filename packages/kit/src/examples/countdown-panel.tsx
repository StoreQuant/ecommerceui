"use client";

import { useState } from "react";
import { Countdown, CountdownClock, CountdownExpired, CountdownLabel } from "../primitives/countdown";

export const previews = [
  { label: "Neutral", props: { tone: "neutral" } },
  { label: "Urgent", props: { tone: "urgency" } },
];

const HOUR = 3_600_000;

/** `variant="panel"`: the whole clock on one tile instead of a tile per unit. The tile pair `--ec-countdown-tile-bg/-fg` paints it. */
export default function CountdownPanel({ tone = "neutral" }: { tone?: "neutral" | "urgency" }) {
  const [saleEnds] = useState(() => Date.now() + 6.5 * HOUR);
  return (
    <Countdown to={saleEnds} layout="stacked" tone={tone}>
      <CountdownLabel>Sale ends in</CountdownLabel>
      <CountdownClock variant="panel" />
      <CountdownExpired>The sale has ended</CountdownExpired>
    </Countdown>
  );
}

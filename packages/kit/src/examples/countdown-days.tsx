"use client";

import { Countdown, CountdownClock, CountdownExpired, CountdownLabel } from "../primitives/countdown";
import { useState } from "react";

const DAY = 86_400_000;

/** A launch three and a half days out. A real page passes the date its server knows: `to={new Date(launch.startsAt)}`. */
export default function CountdownDays() {
  const [launch] = useState(() => Date.now() + 3.5 * DAY);
  return (
    <Countdown to={launch} layout="stacked">
      <CountdownLabel>Pumpkin Spice returns in</CountdownLabel>
      <CountdownClock size="lg" units={["days", "hours", "minutes", "seconds"]} />
      <CountdownExpired>Pumpkin Spice is back</CountdownExpired>
    </Countdown>
  );
}

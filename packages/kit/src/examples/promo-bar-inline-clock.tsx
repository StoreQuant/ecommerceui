"use client";

import { useState } from "react";
import { Countdown, CountdownClock } from "../primitives/countdown";
import { PromoBar, PromoBarTitle } from "../widgets/promo-bar";

export const previews = [
  { label: "Clock beside the title", props: {} },
  { label: "Clock on its own row", props: { countdown: "stacked" } },
];

const HOUR = 3_600_000;

/**
 * `countdown="inline"` keeps a small clock beside a short title on a phone-width bar. The default, `stacked`, gives
 * the clock a row of its own under 448px; a title that does not fit beside the clock still wraps to it.
 */
export default function PromoBarInlineClock({ countdown = "inline" }: { countdown?: "inline" | "stacked" }) {
  const [endsAt] = useState(() => Date.now() + 5.25 * HOUR);
  return (
    <div style={{ width: "100%", maxWidth: 390, margin: "0 auto" }}>
      <PromoBar countdown={countdown} aria-label="Flash sale">
        <PromoBarTitle>25% off ends in</PromoBarTitle>
        <Countdown to={endsAt} aria-label="Sale ends in">
          <CountdownClock size="sm" />
        </Countdown>
      </PromoBar>
    </div>
  );
}

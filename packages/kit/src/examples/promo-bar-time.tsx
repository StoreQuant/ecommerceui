"use client";

import { Countdown, CountdownLabel, CountdownTime } from "../primitives/countdown";
import { PromoBar, PromoBarContent, PromoBarTitle } from "../widgets/promo-bar";
import { useState } from "react";

const HOUR = 3_600_000;

/**
 * A flash sale three and a quarter hours from its end. A real page passes the date its server knows: `to={new Date(sale.endsAt)}`.
 * When the time runs out the bar closes, so it never names a sale that has ended.
 */
export default function PromoBarTime() {
  const [saleEnds] = useState(() => Date.now() + 3.25 * HOUR);
  const [open, setOpen] = useState(true);
  return (
    <PromoBar open={open} aria-label="Flash sale">
      <PromoBarContent>
        <PromoBarTitle>Flash sale: 20% off sitewide</PromoBarTitle>
      </PromoBarContent>
      <Countdown to={saleEnds} onExpire={() => setOpen(false)}>
        <CountdownLabel>Ends in</CountdownLabel>
        <CountdownTime />
      </Countdown>
    </PromoBar>
  );
}

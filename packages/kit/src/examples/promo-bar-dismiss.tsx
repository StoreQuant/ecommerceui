"use client";

import { Button } from "../primitives/button";
import { PromoBar, PromoBarClose, PromoBarContent, PromoBarDescription, PromoBarTitle } from "../widgets/promo-bar";
import { useState } from "react";

/** Controlled `open`: the host remembers the dismissal (a cookie, session storage) so the bar stays away on the next page. */
export default function PromoBarDismiss() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <PromoBar variant="inverse" open={open} onOpenChange={setOpen} aria-label="Shipping update">
        <PromoBarContent>
          <PromoBarTitle>Order by 2 pm for same-day dispatch</PromoBarTitle>
          <PromoBarDescription>Monday to Friday, on everything in stock</PromoBarDescription>
        </PromoBarContent>
        <PromoBarClose aria-label="Dismiss shipping update" />
      </PromoBar>
      {open ? null : (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            Show the bar again
          </Button>
        </div>
      )}
    </>
  );
}

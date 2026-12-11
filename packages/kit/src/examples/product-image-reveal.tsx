"use client";

import { Button } from "../primitives/button";
import { ProductImage } from "../primitives/product-image";
import { useState } from "react";
import { SAMPLE_PHOTO } from "./_lib/placeholder";

/**
 * "Load again" withholds the source for a moment, as product data that arrives late would, then hands the frame a
 * fresh URL, so the browser loads the image again and the fade replays.
 */
export default function ProductImageReveal() {
  const [src, setSrc] = useState<string | undefined>(SAMPLE_PHOTO);
  const load = () => {
    setSrc(undefined);
    window.setTimeout(() => setSrc(`${SAMPLE_PHOTO}#${Date.now()}`), 1200);
  };
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-4)", justifyItems: "center", width: "100%", maxWidth: 280, margin: "0 auto" }}>
      <ProductImage ratio="1" src={src} alt="Daily Greens, citrus" />
      <Button variant="outline" size="sm" loading={!src} onClick={load}>
        Load again
      </Button>
    </div>
  );
}

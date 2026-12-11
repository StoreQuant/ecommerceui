"use client";

import { Button } from "../primitives/button";
import { ProductImage } from "../primitives/product-image";
import { useState } from "react";
import { SAMPLE_PHOTO } from "./_lib/placeholder";

// A second picture of the same product: the middle of the stand-in photo, a little over twice as close. A storefront
// passes the image of the variant or the gallery thumbnail the shopper chose.
const CLOSE_UP = `${SAMPLE_PHOTO}#svgView(viewBox(320,170,260,260))`;

/** Toggles between two product image sources to show the cross-fade without flashing an empty frame. */
export default function ProductImageSwap() {
  const [closeUp, setCloseUp] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-4)", justifyItems: "center", width: "100%", maxWidth: 280, margin: "0 auto" }}>
      <ProductImage ratio="1" src={closeUp ? CLOSE_UP : SAMPLE_PHOTO} alt={closeUp ? "Daily Greens, citrus, close-up" : "Daily Greens, citrus"} />
      <Button variant="outline" size="sm" onClick={() => setCloseUp(!closeUp)}>
        {closeUp ? "Show the whole pack" : "Show a close-up"}
      </Button>
    </div>
  );
}

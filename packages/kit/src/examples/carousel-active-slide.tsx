"use client";

import type { CSSProperties } from "react";
import { Carousel, CarouselDots, CarouselNext, CarouselPrevious, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { Placeholder } from "./_lib/placeholder";

const SHOTS = ["Front of pack", "Nutrition panel", "In the shaker", "Scoop and pouch", "On the counter"];

/**
 * `--cui-carousel-active-slide` is the width of the slide the row rests on: here the shot in the middle is more than
 * twice as wide as its neighbours, which keep the width `slidesPerView` gives them. Nothing is scaled, so the wide
 * shot is drawn at its own size.
 */
const LOOK = { "--cui-carousel-active-slide": "54%" } as CSSProperties;

export default function CarouselActiveSlide() {
  return (
    <Carousel aria-label="Product images" align="center" loop="infinite" slidesPerView={4} style={{ width: "100%", ...LOOK }}>
      <CarouselViewport>
        <CarouselTrack>
          {SHOTS.map((shot) => (
            <CarouselSlide key={shot}>
              <figure style={{ display: "grid", gap: "var(--cui-space-2)", margin: 0 }}>
                <div style={{ blockSize: "calc(var(--ec-space-unit) * 50)", overflow: "hidden", borderRadius: "var(--ec-radius-card)", background: "var(--ec-surface)" }}>
                  <Placeholder />
                </div>
                <figcaption style={{ overflow: "hidden", color: "var(--ec-ink-muted)", fontSize: "var(--ec-text-xs)", textAlign: "center", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {shot}
                </figcaption>
              </figure>
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "var(--cui-space-3)" }}>
        <CarouselPrevious placement="inline" />
        <CarouselDots />
        <CarouselNext placement="inline" />
      </div>
    </Carousel>
  );
}

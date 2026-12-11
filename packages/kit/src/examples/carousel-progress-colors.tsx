"use client";

import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselProgress,
  CarouselSlide,
  CarouselTrack,
  CarouselViewport,
} from "../primitives/carousel";
import { type CommerceStyle } from "../primitives/tokens";
import { placeholderSrc } from "./_lib/placeholder";

const REVIEWS = ["r1", "r2", "r3", "r4", "r5", "r6"];

/** The progress bar in colours of its own: `--cui-carousel-progress-fill` and `--cui-carousel-progress-track`, scoped on the carousel. */
const LOOK = {
  "--cui-carousel-progress-fill": "var(--ec-brand)",
  "--cui-carousel-progress-track": "var(--ec-brand-subtle)",
} as CommerceStyle;

/** A row of review photos whose progress bar takes the brand colour on a tint of it. */
export default function CarouselProgressColors() {
  return (
    <Carousel aria-label="Customer photos" slidesPerView={{ base: 1.6, md: 3 }} style={{ width: "100%", maxWidth: 720, margin: "0 auto", ...LOOK }}>
      <CarouselViewport>
        <CarouselTrack>
          {REVIEWS.map((id, i) => (
            <CarouselSlide key={id}>
              <img
                src={placeholderSrc("portrait-4x5")}
                alt={`Customer photo ${i + 1} of ${REVIEWS.length}`}
                draggable={false}
                style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "var(--cui-radius-card)" }}
              />
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--cui-space-3)" }}>
        <CarouselProgress style={{ flex: 1 }} />
        <CarouselPrevious placement="inline" look="plain" />
        <CarouselNext placement="inline" look="plain" />
      </div>
    </Carousel>
  );
}

"use client";

import { Carousel, CarouselDots, CarouselPlayButton, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { placeholderSrc } from "./_lib/placeholder";

const SHOTS = ["s1", "s2", "s3", "s4"];

/**
 * A gallery in a narrow column: with `gridBasis="viewport"`, `gridFrom="md"` reads the screen's width, so the shots
 * become a grid on a 768px screen even though the column is narrower. Autoplay runs per width: off on a phone,
 * every 4 seconds from a 768px carousel (here it never is, so the play button stays away).
 */
export default function CarouselViewportGrid() {
  return (
    <div style={{ width: "100%", maxWidth: 520, margin: "0 auto" }}>
      <Carousel
        aria-label="Product photos"
        slidesPerView={{ base: 1.15, md: 2 }}
        gridFrom="md"
        gridBasis="viewport"
        autoplay={{ base: false, md: 4000 }}
      >
        <CarouselViewport>
          <CarouselTrack>
            {SHOTS.map((id, i) => (
              <CarouselSlide key={id}>
                <img
                  src={placeholderSrc("square-1x1")}
                  alt={`Product photo ${i + 1} of ${SHOTS.length}`}
                  draggable={false}
                  style={{ display: "block", width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: "var(--cui-radius-card)" }}
                />
              </CarouselSlide>
            ))}
          </CarouselTrack>
        </CarouselViewport>
        <div style={{ display: "flex", justifyContent: "center", gap: "var(--cui-space-2)" }}>
          <CarouselDots />
          <CarouselPlayButton />
        </div>
      </Carousel>
    </div>
  );
}

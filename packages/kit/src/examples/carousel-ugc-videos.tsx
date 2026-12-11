"use client";

import { Carousel, CarouselNext, CarouselPrevious, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { placeholderSrc } from "./_lib/placeholder";

const CLIPS = ["Morning routine", "Unboxing", "Taste test", "Gym bag", "Travel kit", "30 days in"].map((title, i) => ({ id: `clip-${i + 1}`, title }));

/**
 * Customer videos in 9:16 cards, 200px wide, running to the page's edges with a 16px gutter where they rest. A video
 * whose card scrolls out of the row pauses on its own, so sound never plays from a card nobody sees.
 */
export default function CarouselUgcVideos() {
  return (
    <Carousel aria-label="Customer videos" slidesPerView="200px" inset="var(--cui-space-4)" style={{ width: "100%" }}>
      <CarouselViewport>
        <CarouselTrack>
          {CLIPS.map((clip) => (
            <CarouselSlide key={clip.id}>
              <figure style={{ margin: 0, display: "grid", gap: "var(--cui-space-2)" }}>
                <video
                  poster={placeholderSrc("portrait-9x16")}
                  controls
                  playsInline
                  preload="none"
                  aria-label={clip.title}
                  style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", borderRadius: "var(--cui-radius-card)", background: "var(--cui-muted)" }}
                />
                <figcaption style={{ fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-medium)" }}>{clip.title}</figcaption>
              </figure>
            </CarouselSlide>
          ))}
        </CarouselTrack>
        <CarouselPrevious />
        <CarouselNext />
      </CarouselViewport>
    </Carousel>
  );
}

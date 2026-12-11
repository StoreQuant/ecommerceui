"use client";

import { Carousel, CarouselDots, CarouselNext, CarouselPlayButton, CarouselPrevious, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { placeholderSrc } from "./_lib/placeholder";

export const previews = [
  { label: "Centered, autoplay", props: {} },
  { label: "Centered, no autoplay", props: { autoplay: false } },
];

const SLIDES = ["Before breakfast", "After the gym", "On the road", "At your desk", "Before bed"].map((title, i) => ({ id: `moment-${i + 1}`, title }));

/**
 * Goes round without an end: the slides are copied on each side, the copies hidden from assistive tech, and the row
 * moves back onto the originals whenever it rests. Autoplay waits 4 seconds a slide, pauses on hover, focus and off
 * screen, never starts under reduced motion, and stops for good once the shopper steps; the button restarts it.
 */
export default function CarouselLoop({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <Carousel
      aria-label="Ways to take it"
      loop="infinite"
      align="center"
      slidesPerView={{ base: 1.25, md: 2.5 }}
      autoplay={autoplay ? 4000 : undefined}
      style={{ width: "100%" }}
    >
      <CarouselViewport>
        <CarouselTrack>
          {SLIDES.map((slide) => (
            <CarouselSlide key={slide.id}>
              <figure style={{ margin: 0, position: "relative", overflow: "hidden", borderRadius: "var(--cui-radius-card)" }}>
                <img src={placeholderSrc("landscape-4x3")} alt="" loading="lazy" draggable={false} style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} />
                <figcaption
                  style={{
                    position: "absolute",
                    insetInline: "var(--cui-space-3)",
                    insetBlockEnd: "var(--cui-space-3)",
                    padding: "var(--cui-space-2) var(--cui-space-3)",
                    borderRadius: "var(--cui-radius-md)",
                    background: "var(--cui-background)",
                    fontSize: "var(--cui-text-sm)",
                    fontWeight: "var(--cui-weight-semibold)",
                    width: "fit-content",
                  }}
                >
                  {slide.title}
                </figcaption>
              </figure>
            </CarouselSlide>
          ))}
        </CarouselTrack>
        <CarouselPrevious />
        <CarouselNext />
      </CarouselViewport>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "var(--cui-space-2)" }}>
        <CarouselPlayButton />
        <CarouselDots />
      </div>
    </Carousel>
  );
}

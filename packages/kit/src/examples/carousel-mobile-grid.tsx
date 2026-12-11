"use client";

import { Carousel, CarouselDots, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { placeholderSrc } from "./_lib/placeholder";

const BENEFITS = [
  { id: "b1", title: "Steady energy", body: "B vitamins and adaptogens for a morning without the 3pm crash." },
  { id: "b2", title: "Easy digestion", body: "Prebiotic fiber and enzymes that settle into your routine." },
  { id: "b3", title: "Daily nutrients", body: "Greens, fruits and minerals in one scoop instead of five pills." },
];

/**
 * Swipeable on a phone, a plain grid from 768px: the same slides, no second layout to keep in step. In the grid the
 * slides stop scrolling and the dots leave.
 */
export default function CarouselMobileGrid() {
  return (
    <Carousel aria-label="Benefits" slidesPerView={{ base: 1.2, md: 3 }} gap={{ base: "var(--cui-space-3)", md: "var(--cui-space-6)" }} gridFrom="md" style={{ width: "100%" }}>
      <CarouselViewport>
        <CarouselTrack>
          {BENEFITS.map((benefit) => (
            <CarouselSlide key={benefit.id}>
              <div style={{ display: "grid", gap: "var(--cui-space-3)" }}>
                <img
                  src={placeholderSrc("landscape-4x3")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "var(--cui-radius-card)" }}
                />
                <strong style={{ fontSize: "var(--cui-text-lg)" }}>{benefit.title}</strong>
                <p style={{ margin: 0, color: "var(--cui-muted-foreground)", fontSize: "var(--cui-text-sm)" }}>{benefit.body}</p>
              </div>
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      <CarouselDots />
    </Carousel>
  );
}

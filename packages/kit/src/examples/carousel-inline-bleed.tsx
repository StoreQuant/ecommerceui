"use client";

import type { CSSProperties } from "react";
import { Carousel, CarouselDots, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";

export const previews = [
  { label: "Room for an offset shadow", props: {} },
  { label: "A peek past the gutter", props: { look: "peek" } },
];

const CARDS = ["Vitamin C", "Zinc", "Elderberry", "Vitamin D3", "Echinacea"];

/**
 * `--cui-carousel-bleed-inline` gives the scrolling row room before and after the slides and takes it back as a
 * negative margin, so the slides rest where they did. A few px keep a card's offset shadow from being cut at the
 * row's end; the page gutter lets the next card show past a carousel that sits inside the page container.
 */
const LOOKS = {
  shadow: { "--cui-carousel-bleed": "var(--cui-space-1-5)", "--cui-carousel-bleed-inline": "var(--cui-space-1-5)" },
  peek: { "--cui-carousel-bleed": "var(--cui-space-1-5)", "--cui-carousel-bleed-inline": "var(--cui-space-4)" },
} satisfies Record<string, CSSProperties | Record<string, string>>;

export default function CarouselInlineBleed({ look = "shadow" }: { look?: keyof typeof LOOKS }) {
  return (
    <div style={{ width: "100%", paddingInline: "var(--cui-space-4)", overflow: "hidden" }}>
      <Carousel aria-label="Ingredients" slidesPerView={look === "peek" ? { base: 1.6, md: 3.4 } : { base: 1, md: 3 }} style={{ width: "100%", ...LOOKS[look] } as CSSProperties}>
        <CarouselViewport>
          <CarouselTrack>
            {CARDS.map((card) => (
              <CarouselSlide key={card}>
                <article
                  style={{
                    display: "grid",
                    gap: "var(--cui-space-1)",
                    padding: "var(--cui-space-4)",
                    border: "var(--ec-border-width) solid var(--ec-ink)",
                    borderRadius: "var(--ec-radius-card)",
                    background: "var(--ec-bg)",
                    boxShadow: "var(--cui-space-1) var(--cui-space-1) 0 var(--ec-ink)",
                  }}
                >
                  <strong style={{ fontSize: "var(--ec-text-body)" }}>{card}</strong>
                  <span style={{ color: "var(--ec-ink-muted)", fontSize: "var(--ec-text-sm)" }}>Clinically studied dose</span>
                </article>
              </CarouselSlide>
            ))}
          </CarouselTrack>
        </CarouselViewport>
        <CarouselDots />
      </Carousel>
    </div>
  );
}

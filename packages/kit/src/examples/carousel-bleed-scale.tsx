"use client";

import type { CSSProperties } from "react";
import { Carousel, CarouselDots, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { Badge } from "../primitives/badge";
import { placeholderSrc } from "./_lib/placeholder";

const PLANS = [
  { id: "p1", title: "Starter", body: "One pouch a month" },
  { id: "p2", title: "Best value", body: "Three pouches, 25% off", badge: "Most popular" },
  { id: "p3", title: "Family", body: "Six pouches, 35% off" },
  { id: "p4", title: "Trial", body: "Seven single servings" },
];

/**
 * `--cui-carousel-bleed` gives the row room above and below, so a card's shadow and a badge over its top edge are not
 * cut, and `--cui-carousel-inactive-scale` shrinks every card but the current one (a transform, so snap points stay put).
 */
const LOOK = { "--cui-carousel-bleed": "var(--cui-space-4)", "--cui-carousel-inactive-scale": "0.92" } as CSSProperties;

export default function CarouselBleedScale() {
  return (
    <Carousel aria-label="Plans" align="center" defaultIndex={1} slidesPerView={{ base: 1.4, md: 2.4 }} style={{ width: "100%", ...LOOK }}>
      <CarouselViewport>
        <CarouselTrack>
          {PLANS.map((plan) => (
            <CarouselSlide key={plan.id}>
              <article
                style={{
                  position: "relative",
                  display: "grid",
                  gap: "var(--cui-space-2)",
                  padding: "var(--cui-space-4)",
                  borderRadius: "var(--ec-radius-card)",
                  background: "var(--ec-bg)",
                  boxShadow: "var(--ec-shadow-md)",
                }}
              >
                {plan.badge ? (
                  <Badge variant="popular" style={{ position: "absolute", insetBlockStart: 0, insetInlineStart: "50%", translate: "-50% -50%" }}>
                    {plan.badge}
                  </Badge>
                ) : null}
                <img
                  src={placeholderSrc("landscape-4x3")}
                  alt=""
                  draggable={false}
                  style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "var(--cui-radius-image)" }}
                />
                <strong style={{ fontSize: "var(--ec-text-body)" }}>{plan.title}</strong>
                <span style={{ color: "var(--ec-ink-muted)", fontSize: "var(--ec-text-sm)" }}>{plan.body}</span>
              </article>
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      <CarouselDots />
    </Carousel>
  );
}

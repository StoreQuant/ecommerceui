"use client";

import {
  Carousel,
  CarouselCounter,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
  CarouselProgress,
  CarouselSlide,
  CarouselThumb,
  CarouselThumbs,
  CarouselTrack,
  CarouselViewport,
} from "../primitives/carousel";
import { ProductImage } from "../primitives/product-image";
import { type CommerceStyle } from "../primitives/tokens";
import { placeholderSrc } from "./_lib/placeholder";

export const previews = [
  { label: "Progress and range", props: {} },
  { label: "Page dots, square", props: { controls: "dots" } },
  { label: "Fixed thumbnails, faded", props: { controls: "thumbs" } },
  { label: "Bare thumbnails, no ring", props: { controls: "bare" } },
  { label: "Corner dots, round current dot", props: { controls: "corner" } },
];

const CARDS = Array.from({ length: 8 }, (_, i) => ({ id: `card-${i + 1}`, alt: `Customer photo ${i + 1} of 8` }));

/** Square dots: the current one as short as the rest, with small corners. */
const SQUARE_DOTS = { "--cui-carousel-dot-active-width": "var(--cui-carousel-dot-size)", "--cui-carousel-dot-radius": "2px" } as CommerceStyle;

/** A 12px round current dot beside 7px dots. */
const ROUND_CURRENT = { "--cui-carousel-dot-size": "7px", "--cui-carousel-dot-active-size": "12px" } as CommerceStyle;

/** Arrows: a 1px ring in the brand ink on a clear disc. */
const BRAND_ARROWS = { "--cui-carousel-control-fg": "var(--ec-brand-ink)", "--cui-carousel-control": "transparent" } as CommerceStyle;

/** Thumbnails at rest at 45%, the current one full. */
const FADED_THUMBS = { "--cui-carousel-thumb-opacity": "0.45" } as CommerceStyle;

/**
 * Other control looks for one carousel: a segment bar with “1–3 of 8” and plain arrows; a dot per page of cards, square,
 * at the row's start beside ringed arrows; a gallery whose thumbnails stay 90px at every width and rest faded, with no
 * edge (and with no ring: the current one is marked by full opacity only); and a gallery with brand-ink ring arrows and
 * its dots in the bottom-start corner, the current one a larger circle.
 */
export default function CarouselControls({ controls = "progress" }: { controls?: "progress" | "dots" | "thumbs" | "bare" | "corner" }) {
  if (controls === "corner") {
    return (
      <Carousel aria-label="Product images" loop="rewind" style={{ width: "100%", maxWidth: 480, margin: "0 auto", ...ROUND_CURRENT, ...BRAND_ARROWS }}>
        <CarouselViewport style={{ borderRadius: "var(--cui-radius-card)", overflow: "hidden" }}>
          <CarouselTrack>
            {CARDS.map((card, i) => (
              <CarouselSlide key={card.id}>
                <ProductImage ratio="1" src={placeholderSrc("square-1x1")} alt={card.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
              </CarouselSlide>
            ))}
          </CarouselTrack>
          <CarouselPrevious look="ring" />
          <CarouselNext look="ring" />
          <CarouselDots placement="overlay" align="start" />
        </CarouselViewport>
      </Carousel>
    );
  }
  if (controls === "thumbs" || controls === "bare") {
    return (
      <Carousel aria-label="Product images" loop="rewind" style={{ width: "100%", maxWidth: 480, margin: "0 auto", ...FADED_THUMBS }}>
        <CarouselViewport style={{ borderRadius: "var(--cui-radius-card)", overflow: "hidden" }}>
          <CarouselTrack>
            {CARDS.map((card, i) => (
              <CarouselSlide key={card.id}>
                <ProductImage ratio="1" src={placeholderSrc("square-1x1")} alt={card.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
              </CarouselSlide>
            ))}
          </CarouselTrack>
          <CarouselPrevious />
          <CarouselNext />
        </CarouselViewport>
        <CarouselThumbs thumbSize="90px" edge={false} ring={controls !== "bare"}>
          {CARDS.map((card, i) => (
            <CarouselThumb key={card.id} index={i}>
              <img src={placeholderSrc("square-1x1")} alt="" loading="lazy" draggable={false} />
            </CarouselThumb>
          ))}
        </CarouselThumbs>
      </Carousel>
    );
  }
  return (
    <Carousel
      aria-label="Customer photos"
      slidesPerView={{ base: 2.2, md: 3 }}
      style={{ width: "100%", maxWidth: 720, margin: "0 auto", ...(controls === "dots" ? SQUARE_DOTS : null) }}
    >
      <CarouselViewport>
        <CarouselTrack>
          {CARDS.map((card) => (
            <CarouselSlide key={card.id}>
              <ProductImage ratio="4 / 5" src={placeholderSrc("portrait-4x5")} alt={card.alt} loading="lazy" draggable={false} style={{ borderRadius: "var(--cui-radius-image)" }} />
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      {controls === "dots" ? (
        <div style={{ display: "flex", alignItems: "center", gap: "var(--cui-space-2)" }}>
          <CarouselDots align="start" step="page" style={{ flex: 1 }} />
          <CarouselPrevious placement="inline" look="ring" />
          <CarouselNext placement="inline" look="ring" />
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "var(--cui-space-3)" }}>
          <CarouselProgress style={{ flex: 1 }} />
          <CarouselCounter format="range" />
          <CarouselPrevious placement="inline" look="plain" />
          <CarouselNext placement="inline" look="plain" />
        </div>
      )}
    </Carousel>
  );
}

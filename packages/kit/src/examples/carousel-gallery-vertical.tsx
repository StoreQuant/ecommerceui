"use client";

import { Carousel, CarouselCounter, CarouselSlide, CarouselThumb, CarouselThumbs, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { ProductImage } from "../primitives/product-image";
import { placeholderSrc } from "./_lib/placeholder";

const IMAGES = Array.from({ length: 8 }, (_, i) => ({ id: `angle-${i + 1}`, alt: `Daily Greens, angle ${i + 1} of 8` }));

/** Thumbnails in a column beside a 4:5 image, as tall as it; a counter on the image says where the shopper is. */
export default function CarouselGalleryVertical() {
  return (
    <Carousel aria-label="Product images" loop="rewind" style={{ width: "100%", maxWidth: 520, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr)", gap: "var(--cui-space-3)" }}>
        <CarouselThumbs orientation="vertical">
          {IMAGES.map((image, i) => (
            <CarouselThumb key={image.id} index={i}>
              <img src={placeholderSrc("portrait-4x5")} alt="" loading="lazy" draggable={false} />
            </CarouselThumb>
          ))}
        </CarouselThumbs>
        <CarouselViewport style={{ borderRadius: "var(--cui-radius-card)", overflow: "hidden" }}>
          <CarouselTrack>
            {IMAGES.map((image, i) => (
              <CarouselSlide key={image.id}>
                <ProductImage ratio="4 / 5" src={placeholderSrc("portrait-4x5")} alt={image.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
              </CarouselSlide>
            ))}
          </CarouselTrack>
          <CarouselCounter placement="overlay" />
        </CarouselViewport>
      </div>
    </Carousel>
  );
}

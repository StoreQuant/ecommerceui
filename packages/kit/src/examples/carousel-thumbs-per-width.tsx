"use client";

import { Carousel, CarouselSlide, CarouselThumb, CarouselThumbs, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { ProductImage } from "../primitives/product-image";
import { type CommerceStyle } from "../primitives/tokens";
import { placeholderSrc } from "./_lib/placeholder";

const IMAGES = Array.from({ length: 9 }, (_, i) => ({ id: `view-${i + 1}`, alt: `Daily Greens, view ${i + 1} of 9` }));

/**
 * A gallery in a column whose thumbnail count follows the screen: `perView={{ base: 4.5, md: 7 }}` on the rail and
 * `slidesBasis="viewport"` on the carousel, so a 768px screen shows seven even though the column is narrower.
 * `--cui-carousel-thumb-radius` rounds the thumbnails apart from the main image.
 */
export default function CarouselThumbsPerWidth() {
  return (
    <Carousel
      aria-label="Product images"
      slidesBasis="viewport"
      style={{ width: "100%", maxWidth: 480, margin: "0 auto", "--cui-carousel-thumb-radius": "var(--cui-radius-full)" } as CommerceStyle}
    >
      <CarouselViewport style={{ borderRadius: "var(--cui-radius-card)", overflow: "hidden" }}>
        <CarouselTrack>
          {IMAGES.map((image, i) => (
            <CarouselSlide key={image.id}>
              <ProductImage ratio="1" src={placeholderSrc("square-1x1")} alt={image.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      <CarouselThumbs perView={{ base: 4.5, md: 7 }}>
        {IMAGES.map((image, i) => (
          <CarouselThumb key={image.id} index={i}>
            <img src={placeholderSrc("square-1x1")} alt="" loading="lazy" draggable={false} />
          </CarouselThumb>
        ))}
      </CarouselThumbs>
    </Carousel>
  );
}

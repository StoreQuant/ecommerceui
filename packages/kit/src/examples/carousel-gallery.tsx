"use client";

import {
  Carousel,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselThumb,
  CarouselThumbs,
  CarouselTrack,
  CarouselViewport,
} from "../primitives/carousel";
import { ProductImage } from "../primitives/product-image";
import { placeholderSrc } from "./_lib/placeholder";

export const previews = [
  { label: "Arrows on the image", props: {} },
  { label: "Arrows beside the thumbnails", props: { arrows: "thumbs" } },
  { label: "Six thumbnails", props: { thumbs: 6 } },
  { label: "Landscape", props: { ratio: "landscape" } },
  { label: "Dots, no thumbnails", props: { thumbs: 0, dots: true } },
];

const IMAGES = Array.from({ length: 7 }, (_, i) => ({ id: `view-${i + 1}`, alt: `Daily Greens, view ${i + 1} of 7` }));

/**
 * A product gallery: one image per view, thumbnails that keep the next one in reach, arrows on the image or beside the
 * thumbnails, and rewind from the last image to the first. The first image loads at once for the page's largest paint;
 * the rest load as they come near.
 */
export default function CarouselGallery({
  arrows = "image",
  thumbs = 5,
  ratio = "square",
  dots = false,
}: {
  arrows?: "image" | "thumbs" | "none";
  thumbs?: number;
  ratio?: "square" | "landscape";
  dots?: boolean;
}) {
  const frame = ratio === "landscape" ? "16 / 9" : "1";
  const src = placeholderSrc(ratio === "landscape" ? "wide-16x9" : "square-1x1");
  const rail = thumbs > 0 ? (
    <CarouselThumbs perView={thumbs} style={{ flex: 1, minWidth: 0 }}>
      {IMAGES.map((image, i) => (
        <CarouselThumb key={image.id} index={i}>
          <img src={placeholderSrc("square-1x1")} alt="" loading="lazy" draggable={false} />
        </CarouselThumb>
      ))}
    </CarouselThumbs>
  ) : null;

  return (
    <Carousel aria-label="Product images" loop="rewind" style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <CarouselViewport style={{ borderRadius: "var(--cui-radius-card)", overflow: "hidden" }}>
        <CarouselTrack>
          {IMAGES.map((image, i) => (
            <CarouselSlide key={image.id}>
              <ProductImage
                ratio={frame}
                src={src}
                alt={image.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                draggable={false}
              />
            </CarouselSlide>
          ))}
        </CarouselTrack>
        {arrows === "image" ? (
          <>
            <CarouselPrevious />
            <CarouselNext />
          </>
        ) : null}
        {dots ? <CarouselDots placement="overlay" /> : null}
      </CarouselViewport>
      {arrows === "thumbs" && rail ? (
        <div style={{ display: "flex", alignItems: "center", gap: "var(--cui-space-2)" }}>
          <CarouselPrevious placement="inline" />
          {rail}
          <CarouselNext placement="inline" />
        </div>
      ) : (
        rail
      )}
    </Carousel>
  );
}

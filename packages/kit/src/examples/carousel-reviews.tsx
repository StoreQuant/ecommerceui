"use client";

import { Carousel, CarouselDots, CarouselNext, CarouselPrevious, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { Rating } from "../primitives/rating";

const REVIEWS = [
  { id: "r1", name: "Maya R.", title: "Finally a greens I finish", body: "Mixes clean in cold water and tastes like citrus, not grass. Three weeks in and I have not skipped a morning." },
  { id: "r2", name: "Daniel K.", title: "Replaced three supplements", body: "I was taking a multi, a probiotic and a fiber powder. One scoop covers it, and my counter is finally clear." },
  { id: "r3", name: "Priya S.", title: "Less afternoon slump", body: "The 3pm crash is mostly gone. Hard to say what did it, but this is the only thing I changed." },
  { id: "r4", name: "Tom W.", title: "Subscription is easy", body: "Skipped a month while travelling with one tap. No emails asking why, no hoops." },
  { id: "r5", name: "Ana L.", title: "Good with oat milk", body: "I shake it with oat milk and ice. Smooth, no clumps, and the pouch lasts the full month." },
];

/**
 * A review rail: one card and a peek of the next on a phone, two and a peek from 768px, three from 1024px. The arrows sit
 * beside the heading, out of the cards' way, and stop at the ends.
 */
export default function CarouselReviews() {
  return (
    <Carousel aria-label="Customer reviews" slidesPerView={{ base: 1.15, md: 2.2, lg: 3 }} style={{ width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--cui-space-3)" }}>
        <h3 style={{ margin: 0, fontSize: "var(--cui-text-xl)", fontWeight: "var(--cui-weight-semibold)" }}>What customers say</h3>
        <div style={{ display: "flex", gap: "var(--cui-space-2)" }}>
          <CarouselPrevious placement="inline" />
          <CarouselNext placement="inline" />
        </div>
      </div>
      <CarouselViewport>
        <CarouselTrack>
          {REVIEWS.map((review) => (
            <CarouselSlide key={review.id}>
              <article
                style={{
                  display: "grid",
                  gap: "var(--cui-space-2)",
                  height: "100%",
                  padding: "var(--cui-space-5)",
                  border: "1px solid var(--cui-border)",
                  borderRadius: "var(--cui-radius-card)",
                  background: "var(--cui-background)",
                  alignContent: "start",
                }}
              >
                <Rating stars={5} label="Rated 5 out of 5" />
                <strong style={{ fontSize: "var(--cui-text-base)" }}>{review.title}</strong>
                <p style={{ margin: 0, color: "var(--cui-muted-foreground)", fontSize: "var(--cui-text-sm)", lineHeight: "var(--cui-leading-normal)" }}>{review.body}</p>
                <span style={{ fontSize: "var(--cui-text-xs)", fontWeight: "var(--cui-weight-medium)" }}>{review.name} · Verified buyer</span>
              </article>
            </CarouselSlide>
          ))}
        </CarouselTrack>
      </CarouselViewport>
      <CarouselDots />
    </Carousel>
  );
}

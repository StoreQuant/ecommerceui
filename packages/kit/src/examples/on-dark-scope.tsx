"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../primitives/accordion";
import { Button } from "../primitives/button";
import { Carousel, CarouselDots, CarouselNext, CarouselPrevious, CarouselSlide, CarouselTrack, CarouselViewport } from "../primitives/carousel";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "../primitives/item";
import { ProductImage } from "../primitives/product-image";
import { SelectorCard, SelectorCardContent, SelectorCardDescription, SelectorCardIndicator, SelectorCardTitle, SelectorGroup } from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder, placeholderSrc } from "./_lib/placeholder";

const PLANS = [
  { value: "monthly", title: "Monthly", note: `${money(3995)} every 30 days` },
  { value: "once", title: "One-time", note: `${money(4995)}, pay once` },
];

const FAQ = [
  { value: "ship", q: "How quickly does my order ship?", a: "Orders placed before 2pm ship the same business day." },
  { value: "cancel", q: "Can I pause or cancel?", a: "Yes. Skip, swap or cancel in one tap from your account." },
];

const SLIDES = Array.from({ length: 4 }, (_, i) => ({ id: `view-${i + 1}`, alt: `Daily Greens, view ${i + 1} of 4` }));

/**
 * One dark band, and every kit part on it told so with `tone="inverse"`: the plan cards, an item row, the carousel's
 * ringed arrows and dots, and the FAQ take the kit's on-dark scope; the outline button takes an ink edge.
 */
export default function OnDarkScope() {
  return (
    <div
      className="ec-band-dark"
      style={{ display: "grid", gap: "var(--cui-space-5)", width: "100%", maxWidth: 480, margin: "0 auto", padding: "var(--cui-space-6) var(--cui-space-4)", borderRadius: "var(--ec-radius-card)" }}
    >
      <Carousel tone="inverse" aria-label="Product images" loop="rewind">
        <CarouselViewport style={{ borderRadius: "var(--cui-radius-card)", overflow: "hidden" }}>
          <CarouselTrack>
            {SLIDES.map((slide, i) => (
              <CarouselSlide key={slide.id}>
                <ProductImage ratio="4 / 3" src={placeholderSrc("landscape-4x3")} alt={slide.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
              </CarouselSlide>
            ))}
          </CarouselTrack>
        </CarouselViewport>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--cui-space-2)" }}>
          <CarouselDots align="start" style={{ flex: 1 }} />
          <CarouselPrevious placement="inline" look="ring" />
          <CarouselNext placement="inline" look="ring" />
        </div>
      </Carousel>
      <SelectorGroup tone="inverse" aria-label="Plan" name="dark-plan" defaultValue="monthly">
        {PLANS.map((plan) => (
          <SelectorCard key={plan.value} value={plan.value}>
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>{plan.title}</SelectorCardTitle>
              <SelectorCardDescription>{plan.note}</SelectorCardDescription>
            </SelectorCardContent>
          </SelectorCard>
        ))}
      </SelectorGroup>
      <ItemGroup tone="inverse" aria-label="Included with your order">
        <Item variant="outline" size="sm">
          <ItemMedia>
            <Placeholder ratio="square-1x1" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Glass shaker</ItemTitle>
            <ItemDescription>{`${money(1800, 2)} value, with your first order`}</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
      <Button variant="outline" tone="inverse" edge="ink" size="lg" block>
        Compare plans
      </Button>
      <Accordion tone="inverse" defaultValue={["ship"]}>
        {FAQ.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

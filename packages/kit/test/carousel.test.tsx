import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Carousel,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselTrack,
  CarouselViewport,
  carouselSlideWidth,
  carouselStep,
} from "../src/primitives/carousel";
import { Marquee } from "../src/primitives/marquee";

const at = { atStart: false, atEnd: false };

describe("carouselStep", () => {
  it("steps one slide inside the row", () => {
    expect(carouselStep({ index: 2, count: 5, direction: 1, loop: "none", ...at })).toBe(3);
    expect(carouselStep({ index: 2, count: 5, direction: -1, loop: "none", ...at })).toBe(1);
  });
  it("stops at the ends without a loop", () => {
    expect(carouselStep({ index: 4, count: 5, direction: 1, loop: "none", atStart: false, atEnd: true })).toBeNull();
    expect(carouselStep({ index: 0, count: 5, direction: -1, loop: "none", atStart: true, atEnd: false })).toBeNull();
  });
  it("rewinds to the other end", () => {
    expect(carouselStep({ index: 4, count: 5, direction: 1, loop: "rewind", atStart: false, atEnd: true })).toBe(0);
    expect(carouselStep({ index: 0, count: 5, direction: -1, loop: "rewind", atStart: true, atEnd: false })).toBe(4);
  });
  it("reads the end from the scroll position, not the index, so a row showing three cards rewinds from its third-last", () => {
    expect(carouselStep({ index: 2, count: 5, direction: 1, loop: "rewind", atStart: false, atEnd: true })).toBe(0);
  });
  it("goes nowhere with one slide", () => {
    expect(carouselStep({ index: 0, count: 1, direction: 1, loop: "rewind", atStart: true, atEnd: true })).toBeNull();
  });
});

describe("carouselSlideWidth", () => {
  it("shares the row between slides per view, minus the gaps", () => {
    expect(carouselSlideWidth(1)).toBe("100%");
    expect(carouselSlideWidth(3)).toBe("calc((100% - 2 * var(--_gap)) / 3)");
    expect(carouselSlideWidth(1.25)).toBe("calc((100% - 0.25 * var(--_gap)) / 1.25)");
  });
  it("passes a CSS width through and refuses zero", () => {
    expect(carouselSlideWidth("200px")).toBe("200px");
    expect(carouselSlideWidth("auto")).toBe("auto");
    expect(() => carouselSlideWidth(0)).toThrow();
  });
});

const row = (props: Record<string, unknown> = {}, slides = 3) =>
  renderToStaticMarkup(
    h(
      Carousel,
      { "aria-label": "Reviews", ...props },
      h(CarouselViewport, null, h(CarouselTrack, null, ...Array.from({ length: slides }, (_, i) => h(CarouselSlide, { key: i }, `Slide ${i}`))), h(CarouselPrevious), h(CarouselNext)),
      h(CarouselDots),
    ),
  );

describe("Carousel markup", () => {
  it("is a named carousel region of slides named by their place", () => {
    const html = row();
    expect(html).toContain('role="region"');
    expect(html).toContain('aria-roledescription="carousel"');
    expect(html).toContain('aria-label="Reviews"');
    expect(html).toContain('aria-roledescription="slide" aria-label="1 of 3"');
    expect(html).toContain('aria-label="3 of 3"');
  });
  it("draws the server's first slide as current, the back arrow off and the next arrow on", () => {
    const html = row();
    expect(html).toMatch(/data-slot="carousel-previous"[^>]*aria-disabled="true"/);
    expect(html).not.toMatch(/data-slot="carousel-next"[^>]*aria-disabled/);
  });
  it("sets slides per view and gap per container width on the track", () => {
    const html = row({ slidesPerView: { base: 1.5, md: 3 }, gap: { base: "8px", lg: "24px" } });
    expect(html).toContain("--cui-carousel-slide:calc((100% - 0.5 * var(--_gap)) / 1.5)");
    expect(html).toContain("--cui-carousel-slide-md:calc((100% - 2 * var(--_gap)) / 3)");
    expect(html).toContain("--cui-carousel-gap:8px");
    expect(html).toContain("--cui-carousel-gap-lg:24px");
  });
  it("copies the slides on each side for an infinite loop, the copies inert and hidden", () => {
    const html = row({ loop: "infinite" });
    expect(html.match(/data-slot="carousel-slide"/g)).toHaveLength(9);
    expect(html.match(/data-clone="(before|after)"[^>]*aria-hidden="true"[^>]*inert/g)).toHaveLength(6);
  });
  it("does not copy a single slide", () => {
    expect(row({ loop: "infinite" }, 1).match(/data-slot="carousel-slide"/g)).toHaveLength(1);
  });
  it("refuses a slide outside a track", () => {
    expect(() => renderToStaticMarkup(h(Carousel, null, h(CarouselSlide)))).toThrow(/CarouselTrack/);
  });
});

describe("Marquee markup", () => {
  it("draws the list twice, the repeat inert and hidden, with no pause button unless asked", () => {
    const html = renderToStaticMarkup(h(Marquee, null, h("span", null, "A"), h("span", null, "B")));
    expect(html.match(/data-slot="marquee-group"/g)).toHaveLength(2);
    expect(html).toMatch(/data-clone=""[^>]*aria-hidden="true"[^>]*inert/);
    expect(html).not.toContain('data-slot="marquee-toggle"');
    const withButton = renderToStaticMarkup(h(Marquee, { pauseButton: true }, h("span", null, "A")));
    expect(withButton).toContain('aria-label="Pause scrolling"');
  });
});

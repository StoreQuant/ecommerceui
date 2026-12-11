// Kit wave 3 primitives: tap areas, Button tone and shape, PromoBar and Countdown roles, Tabs, Carousel, Accordion,
// OfferCard media, Rating lg, Dialog media height and Marquee staticFrom.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { createClassCompiler } from "../scripts/compile-cui-classes.mjs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Carousel,
  CarouselPlayButton,
  CarouselSlide,
  CarouselTrack,
  CarouselViewport,
  Countdown,
  CountdownClock,
  Marquee,
  OfferCard,
  OfferCardContent,
  OfferCardMedia,
  OfferCardRibbon,
  Rating,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  carouselResponsiveValue,
  type CarouselResponsive,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const html = (node: ReturnType<typeof h>) => renderToStaticMarkup(node);
/** The block of a stylesheet from the first line holding `start`, through its matching closing brace. */
function block(sheet: string, start: string): string {
  const from = sheet.indexOf(start);
  expect(from, start).toBeGreaterThan(-1);
  let depth = 0;
  for (let i = sheet.indexOf("{", from); i < sheet.length; i++) {
    if (sheet[i] === "{") depth++;
    if (sheet[i] === "}" && --depth === 0) return sheet.slice(from, i + 1);
  }
  throw new Error(`Unclosed block ${start}`);
}
const HIT = "inset: min(0px, calc((100% - max(44px, var(--ec-space-unit) * 11)) / 2));";

describe("44px tap areas: an invisible ::before, the drawing unchanged", () => {
  it("Carousel arrows and play button grow a positioned hit area and keep --cui-carousel-control-size", () => {
    const controls = block(css("primitives/carousel.css"), ':is([data-slot="carousel-previous"], [data-slot="carousel-next"], [data-slot="carousel-play"]) {');
    expect(controls).toContain("position: relative;");
    expect(controls).toMatch(/&::before \{\s*content: "";\s*position: absolute;\s*inset: min\(0px/);
    expect(controls).toContain(HIT);
    expect(controls).toContain("inline-size: var(--cui-carousel-control-size);");
    expect(css("primitives/carousel.tokens.ts")).toMatch(/"carousel-control-size": \{ value: "40px"/);
    const play = block(css("primitives/carousel.css"), '[data-slot="carousel-play"][data-placement="overlay"] {');
    expect(play).toContain("inline-size: 32px;");
  });

  it("Tabs triggers keep their padding and add a hit area on both axes", () => {
    const trigger = block(css("primitives/tabs.css"), '    [data-slot="tabs-trigger"] {');
    expect(trigger).toContain("padding-block: var(--cui-space-2-5);");
    expect(trigger).toContain("position: relative;");
    expect(trigger).toContain("inset-block: min(0px, calc((100% - max(44px, var(--ec-space-unit) * 11)) / 2));");
    expect(trigger).toContain("inset-inline: min(0px, calc((100% - max(44px, var(--ec-space-unit) * 11)) / 2));");
  });

  it("the Marquee toggle stays a 32px drawing with a 44px hit area", () => {
    const toggle = block(css("primitives/marquee.css"), '[data-slot="marquee-toggle"] {');
    expect(toggle).toContain("inline-size: 32px;");
    expect(toggle).toContain("position: relative;");
    expect(toggle).toContain(HIT);
  });

  it("the PromoBar01 code chip keeps its 28px drawing and gains a 44px-tall ::before", () => {
    const source = css("sections/announcement/promo-bar-01/index.tsx");
    const chip = source.match(/className="(relative inline-flex min-h-\[28px\][^"]*)"/)?.[1] ?? "";
    expect(chip).toContain("min-h-[28px]");
    expect(chip).toContain("before:absolute");
    expect(chip).toContain("before:inset-y-[min(0px,calc((100%-44px)/2))]");
    expect(chip).toContain("before:content-['']");
  });
});

describe("Button tone and shape", () => {
  it("writes data-tone and data-shape only when set", () => {
    expect(html(h(Button, null, "Buy"))).not.toMatch(/data-tone|data-shape/);
    const markup = html(h(Button, { tone: "inverse", shape: "circle", "aria-label": "Next" }, "→"));
    expect(markup).toContain('data-tone="inverse"');
    expect(markup).toContain('data-shape="circle"');
  });

  it("paints the inverse tone from the dark-band roles", () => {
    const sheet = css("primitives/button.css");
    const inverse = block(sheet, '&[data-tone="inverse"] {');
    expect(inverse).toMatch(/&\[data-variant="primary"\] \{[^}]*--_tone-bg: var\(--ec-cta-alt-bg, var\(--ec-on-dark\)\);[^}]*--_tone-fg: var\(--ec-cta-alt-fg, var\(--ec-dark-surface\)\);/);
    expect(inverse).toMatch(/&\[data-variant="outline"\] \{[^}]*color: var\(--ec-on-dark\);/);
    expect(inverse).toContain("outline-color: var(--ec-on-dark);");
    expect(sheet).toMatch(/&\[data-tone="inverse"\] \{\s*color: var\(--ec-dark-muted\);/);
  });

  it("draws a circle as wide as the size is tall, from the same height map", () => {
    const sheet = css("primitives/button.css");
    expect(sheet).toContain("min-block-size: var(--_btn-h);");
    expect(sheet).toMatch(/&\[data-size="xl"\] \{[^}]*--_btn-h: var\(--ec-cta-height, calc\(var\(--cui-button-height\) \* 1\.5\)\);/);
    expect(sheet).toMatch(/&\[data-shape="circle"\] \{\s*inline-size: var\(--_btn-h\);\s*block-size: var\(--_btn-h\);\s*padding: 0;\s*border-radius: var\(--cui-radius-full\);/);
  });

  it("gives secondary and outline the CTA edge and shadow roles, keeps ghost boxless, and adds a label-size token", () => {
    const sheet = css("primitives/button.css");
    expect(sheet).toMatch(/&\[data-variant="secondary"\] \{\s*--_btn-hover-border: var\(--ec-cta-border, transparent\);\s*border-color: var\(--ec-cta-border, transparent\);[^}]*box-shadow: var\(--ec-cta-shadow, none\);/);
    expect(sheet).not.toMatch(/data-variant="ghost"\][^{]*\{[^}]*--ec-cta-(border|shadow)/);
    expect(sheet).toContain("border-color: var(--ec-cta-border, var(--ec-border));");
    expect(sheet).toContain("var(--ec-cta-weight, var(--cui-weight-semibold)) var(--cui-button-font-size, var(--ec-text-body))");
    expect(sheet).toContain("font-size: var(--cui-button-font-size, var(--ec-text-sm));");
  });
});

describe("PromoBar and Countdown", () => {
  it("the promo roles paint every variant over each variant's own roles", () => {
    const bar = block(css("widgets/promo-bar.css"), '    [data-slot="promo-bar"] {');
    expect(bar).toContain("--_bar-fill: var(--ec-promo-bg, var(--_bar-bg));");
    expect(bar).toContain("--_bar-fg: var(--ec-promo-fg, var(--ec-sale-fg));");
    expect(bar).toContain("--_bar-title: var(--ec-promo-title, var(--_bar-fg));");
    expect(bar).toContain("--_bar-fg: var(--ec-promo-fg, var(--ec-ink));");
    expect(bar).toContain("--_bar-title: var(--ec-promo-title, var(--ec-promo-fg, var(--ec-savings-fg)));");
    expect(bar).toContain('[data-slot="countdown-clock"]:is([data-variant="boxed"], [data-variant="panel"])');
  });

  it("CountdownClock variant=panel sets the clock on one tile from the tile roles", () => {
    const markup = html(h(Countdown, { duration: 600 }, h(CountdownClock, { variant: "panel" })));
    expect(markup).toMatch(/data-slot="countdown-clock"[^>]*data-variant="panel"/);
    const panel = block(css("primitives/countdown.css"), '&[data-variant="panel"] {');
    expect(panel).toContain("padding: var(--cui-countdown-panel-padding);");
    expect(panel).toContain("background: var(--ec-countdown-tile-bg, var(--_cui-countdown-tile));");
    expect(panel).toContain("color: var(--ec-countdown-tile-fg, var(--_cui-countdown-figure));");
    expect(css("primitives/countdown.tokens.ts")).toContain('"countdown-panel-padding"');
  });
});

describe("Tabs size, layout and chips", () => {
  const tabs = (props: Record<string, unknown>, listProps: Record<string, unknown> = {}) =>
    html(
      h(
        Tabs,
        { defaultValue: "a", ...props },
        h(TabsList, listProps, h(TabsTrigger, { value: "a" }, "Formula"), h(TabsTrigger, { value: "b" }, "Use")),
        h(TabsContent, { value: "a" }, "A"),
      ),
    );

  it("writes data-size and data-layout only off the defaults", () => {
    expect(tabs({})).not.toMatch(/data-size|data-layout/);
    const markup = tabs({ size: "lg", variant: "chips" }, { layout: "grid" });
    expect(markup).toMatch(/data-slot="tabs"[^>]*data-variant="chips"[^>]*data-size="lg"/);
    expect(markup).toMatch(/data-slot="tabs-list"[^>]*data-layout="grid"/);
  });

  it("fills, grids and sizes from tokens, and chips fill the chosen tab with no indicator", () => {
    const sheet = css("primitives/tabs.css");
    expect(sheet).toMatch(/&\[data-layout="fill"\] \{[\s\S]*?flex: 1 1 0;/);
    expect(sheet).toContain("grid-template-columns: repeat(var(--cui-tabs-columns), minmax(0, 1fr));");
    expect(sheet).toContain("block-size: var(--cui-tabs-indicator-size);");
    const chips = block(sheet, '&[data-variant="chips"] {');
    expect(chips).toMatch(/\[data-slot="tabs-trigger"\]:is\(\[data-active\], \[data-selected\]\) \{[^}]*background: var\(--ec-control-thumb, var\(--ec-ink\)\);[^}]*color: var\(--ec-control-thumb-fg, var\(--ec-bg\)\);/);
    expect(chips).toMatch(/\[data-slot="tabs-indicator"\] \{\s*display: none;/);
    expect(sheet).toMatch(/&\[data-size="sm"\] \[data-slot="tabs-trigger"\] \{[^}]*font-size: var\(--cui-tabs-trigger-font-size, var\(--ec-text-xs\)\);/);
    const tokens = css("primitives/tabs.tokens.ts");
    expect(tokens).toContain('"tabs-indicator-size": { value: "2px"');
    expect(tokens).toContain('"tabs-columns": { value: "2"');
  });
});

describe("Accordion icon", () => {
  const faq = (icon?: ReactNode) =>
    html(
      h(
        Accordion,
        { defaultValue: ["a"] },
        h(AccordionItem, { value: "a" }, h(AccordionTrigger, icon === undefined ? null : { icon }, "Shipping"), h(AccordionContent, null, "Two days.")),
      ),
    );

  it("keeps the chevron by default, draws a plus, or holds your node", () => {
    expect(faq()).toContain('d="M4 6l4 4 4-4"');
    expect(faq()).not.toContain("data-icon");
    const plus = faq("plus");
    expect(plus).toMatch(/data-slot="accordion-icon"[^>]*data-icon="plus"/);
    expect(plus).toContain('d="M8 3.5v9M3.5 8h9"');
    const own = faq(h("i", { className: "my-icon" }));
    expect(own).toMatch(/data-icon="custom"[^>]*><i class="my-icon"><\/i>/);
  });

  it("turns a plus into a cross and leaves your icon still", () => {
    const sheet = css("primitives/accordion.css");
    expect(sheet).toMatch(/&\[data-icon="plus"\] \{\s*transform: rotate\(45deg\);/);
    expect(sheet).toMatch(/&\[data-icon="custom"\] \{\s*transform: none;/);
  });
});

describe("Carousel bleed, viewport basis, responsive autoplay, inactive scale", () => {
  const carousel = (props: Record<string, unknown>) =>
    html(
      h(
        Carousel,
        { "aria-label": "Reviews", ...props },
        h(CarouselViewport, null, h(CarouselTrack, null, h(CarouselSlide, null, "1"), h(CarouselSlide, null, "2"))),
        h(CarouselPlayButton, null),
      ),
    );

  it("picks the autoplay delay for the container width", () => {
    const value: CarouselResponsive<number | false> = { base: false, md: 5000 };
    expect(carouselResponsiveValue(value, null)).toBe(false);
    expect(carouselResponsiveValue(value, 600)).toBe(false);
    expect(carouselResponsiveValue(value, 800)).toBe(5000);
    expect(carouselResponsiveValue(value, 1200)).toBe(5000);
    expect(carouselResponsiveValue({ base: 3000, lg: 6000 }, 900)).toBe(3000);
    expect(carouselResponsiveValue({ base: 3000, lg: 6000 }, 1100)).toBe(6000);
    expect(carouselResponsiveValue(4000, 1200)).toBe(4000);
  });

  it("draws the play button only while autoplay is on at the server's base width", () => {
    expect(carousel({ autoplay: 4000 })).toContain('data-slot="carousel-play"');
    expect(carousel({ autoplay: { base: false, md: 5000 } })).not.toContain('data-slot="carousel-play"');
  });

  it("marks a viewport basis and repeats the grid and slide-width rules in viewport media queries", () => {
    expect(carousel({})).not.toContain("data-grid-basis");
    expect(carousel({ gridFrom: "md", gridBasis: "viewport" })).toContain('data-grid-basis="viewport"');
    const sheet = css("primitives/carousel.css");
    expect(sheet).toMatch(/@media \(width >= 48rem\) \{\s*\[data-slot="carousel"\]\[data-grid-from="md"\]\[data-grid-basis="viewport"\]/);
    expect(sheet).toMatch(/@media \(width >= 64rem\) \{\s*\[data-slot="carousel"\]\[data-grid-from="lg"\]\[data-grid-basis="viewport"\]/);
    expect(sheet).toMatch(/\[data-grid-basis="viewport"\], \[data-slides-basis="viewport"\]\) \[data-slot="carousel-track"\] \{[\s\S]*?@media \(width >= 48rem\)/);
  });

  it("bleeds through padding given back by a negative margin, and scales only slides that are not current", () => {
    const sheet = css("primitives/carousel.css");
    expect(sheet).toContain("margin-block: calc(var(--cui-carousel-bleed) * -1);");
    expect(sheet).toContain("padding-block: var(--cui-carousel-bleed);");
    expect(css("primitives/carousel.tokens.ts")).toMatch(/"carousel-bleed": \{ value: "0px"/);
    expect(sheet).toMatch(/&:not\(\[data-current\]\) \{\s*scale: var\(--cui-carousel-inactive-scale, none\);/);
  });
});

describe("Marquee staticFrom", () => {
  it("marks the row and stills it from the viewport width, without the repeat or the toggle", () => {
    expect(html(h(Marquee, null, h("span", null, "A")))).not.toContain("data-static-from");
    expect(html(h(Marquee, { staticFrom: "md" }, h("span", null, "A")))).toContain('data-static-from="md"');
    const sheet = css("primitives/marquee.css");
    const md = block(sheet, "@media (width >= 48rem) {");
    expect(md).toContain('[data-slot="marquee"][data-static-from="md"]');
    expect(md).toContain("animation: none;");
    expect(md).toContain('[data-slot="marquee-group"][data-clone], [data-slot="marquee-toggle"]');
  });
});

describe("OfferCard media, ribbon and edge", () => {
  it("writes the media ratio, flush and ribbon size as attributes", () => {
    const markup = html(
      h(
        OfferCard,
        null,
        h(OfferCardRibbon, { size: "lg" }, "Most popular"),
        h(OfferCardMedia, { ratio: "4:5", flush: true }, h("img", { alt: "" })),
        h(OfferCardContent, null, "Deal"),
      ),
    );
    expect(markup).toMatch(/data-slot="offer-card-ribbon"[^>]*data-size="lg"/);
    expect(markup).toMatch(/data-slot="offer-card-media"[^>]*data-ratio="portrait"[^>]*data-flush=/);
    expect(html(h(OfferCardMedia, null))).not.toMatch(/data-ratio|data-flush/);
  });

  it("keeps 16:9 as the default ratio and lets a flush shot take the card's corners", () => {
    const sheet = css("widgets/offer-card.css");
    expect(sheet).toContain("--_oc-ratio: calc(9 / 16);");
    expect(sheet).toContain("padding-block-end: round(calc(100% * var(--_oc-ratio)), 1px);");
    expect(sheet).toMatch(/&:is\(\[data-ratio="portrait"\], \[data-ratio-stacked="portrait"\]\) \{\s*--_oc-ratio: calc\(5 \/ 4\);/);
    expect(sheet).toMatch(/&\[data-flush\] \{\s*--_oc-r: calc\(var\(--cui-offer-card-radius, var\(--ec-radius-card\)\) - var\(--ec-border-width\)\);\s*margin: 0;/);
    expect(sheet).toContain("border: var(--ec-border-width) var(--cui-offer-card-border-style) var(--cui-offer-card-border, var(--ec-border));");
    expect(css("widgets/offer-card.tokens.ts")).toMatch(/"offer-card-border-style": \{\s*value: "solid"/);
  });
});

describe("Rating lg and Dialog media height", () => {
  it("Rating size=lg draws 24px stars", () => {
    expect(html(h(Rating, { label: "Rated 4.8", size: "lg", stars: 4.8 }, "4.8"))).toContain('data-size="lg"');
    expect(css("primitives/rating.css")).toMatch(/&\[data-size="lg"\] \{\s*--_rating-star: var\(--cui-space-6\);/);
  });

  it("the dialog media frame reads --cui-dialog-media-height, defaulting to today's height", () => {
    expect(css("primitives/dialog.css")).toContain("block-size: var(--cui-dialog-media-height);");
    expect(css("primitives/dialog.tokens.ts")).toContain('value: "min(calc(var(--ec-space-unit) * 40), 30dvh)"');
  });
});

describe("HTML target compiles the new attributes to classes", () => {
  it("maps every new prop to a modifier class", () => {
    const files = [
      "primitives/button.css",
      "primitives/tabs.css",
      "primitives/accordion.css",
      "primitives/countdown.css",
      "primitives/carousel.css",
      "primitives/marquee.css",
      "primitives/rating.css",
      "widgets/offer-card.css",
    ];
    const inputs = files.map((filename) => ({ filename, name: path.basename(filename, ".css"), isBase: false, css: css(filename) }));
    const compiler = createClassCompiler(inputs, { rolesCssPath: path.resolve(KIT, "../tokens/src/roles.css") });
    const out = (markup: string) => compiler.compileMarkup(markup).html;
    expect(out('<button data-slot="button" data-tone="inverse" data-shape="circle"></button>')).toMatch(/cui-button--inverse[\s\S]*cui-button--circle|cui-button--circle[\s\S]*cui-button--inverse/);
    expect(out('<div data-slot="tabs" data-variant="chips" data-size="lg"></div>')).toMatch(/cui-tabs--chips/);
    expect(out('<div data-slot="tabs" data-variant="chips" data-size="lg"></div>')).toMatch(/cui-tabs--lg/);
    expect(out('<div data-slot="tabs-list" data-layout="grid"></div>')).toContain("cui-tabs-list--grid");
    expect(out('<span data-slot="accordion-icon" data-icon="plus"></span>')).toMatch(/cui-accordion-icon--(icon-)?plus/);
    expect(out('<div data-slot="countdown-clock" data-variant="panel"></div>')).toContain("cui-countdown-clock--panel");
    expect(out('<div data-slot="carousel" data-grid-from="md" data-grid-basis="viewport"></div>')).toContain("cui-carousel--viewport");
    expect(out('<div data-slot="marquee" data-static-from="lg"></div>')).toMatch(/cui-marquee--(static-from-)?lg/);
    expect(out('<span data-slot="rating" data-size="lg"></span>')).toContain("cui-rating--lg");
    const media = out('<div data-slot="offer-card-media" data-ratio="square" data-flush=""></div>');
    expect(media).toContain("cui-offer-card-media--square");
    expect(media).toContain("cui-offer-card-media--flush");
    expect(out('<span data-slot="offer-card-ribbon" data-size="lg"></span>')).toContain("cui-offer-card-ribbon--lg");
  });
});

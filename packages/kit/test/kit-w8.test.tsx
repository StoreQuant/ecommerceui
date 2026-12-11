// Kit wave 8: carousel control looks, offer-card looks, the CTA price chip and ink frame, sticky buy bar layouts,
// brand-swap readability on chosen fills, and the excluded included-list row.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h, type CSSProperties, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  Button,
  ButtonPrice,
  ButtonText,
  Carousel,
  CarouselDots,
  CarouselNext,
  CarouselSlide,
  CarouselThumb,
  CarouselThumbs,
  CarouselTrack,
  CarouselViewport,
  Gift,
  GiftBadge,
  GiftList,
  GiftTitle,
  IncludedList,
  IncludedListItem,
  IncludedListValue,
  OfferCard,
  OfferCardContent,
  OfferCardGuarantee,
  OfferCardMedia,
  OfferCardRibbon,
  OfferCardTerm,
  OfferCardTerms,
  OfferCardTitle,
  SelectorCard,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarTitle,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const SHEET = [
  "styles/ec-theme.tokens.css",
  "styles/tokens.css",
  "styles/ec-roles.css",
  "primitives/base.css",
  "primitives/button.css",
  "primitives/carousel.css",
  "primitives/included-list.css",
  "primitives/price.css",
  "selectors/selector.css",
  "widgets/gift.css",
  "widgets/offer-card.css",
  "widgets/sticky-buy-bar.css",
]
  .map(css)
  .join("\n");

const slides = () => h(CarouselViewport, null, h(CarouselTrack, null, [0, 1, 2].map((i) => h(CarouselSlide, { key: i }, `Slide ${i}`))));

describe("wave 8: markup", () => {
  it("unset props write no new attributes, so every page built before keeps its markup", () => {
    const thumbs = renderToStaticMarkup(h(Carousel, { "aria-label": "Images" }, h(CarouselThumbs, null, h(CarouselThumb, { index: 0 }, ""))));
    expect(thumbs).not.toMatch(/data-edge|data-ring/);
    expect(renderToStaticMarkup(h(OfferCardTerms, null, h(OfferCardTerm, null, "Cancel anytime")))).not.toMatch(/data-variant/);
    expect(renderToStaticMarkup(h(IncludedList, null, h(IncludedListItem, null, "Guide")))).not.toMatch(/data-strike/);
    expect(renderToStaticMarkup(h(StickyBuyBar, { open: true }, h(StickyBuyBarContent, null, "Buy")))).not.toMatch(/data-content|data-placement/);
  });

  it("the new props write their attributes", () => {
    const thumbs = renderToStaticMarkup(h(Carousel, { "aria-label": "Images" }, h(CarouselThumbs, { edge: false, ring: false }, h(CarouselThumb, { index: 0 }, ""))));
    expect(thumbs).toMatch(/data-edge="none"/);
    expect(thumbs).toMatch(/data-ring="none"/);
    expect(renderToStaticMarkup(h(OfferCard, { layout: "split", split: "3:2" }))).toMatch(/data-split="3:2"/);
    expect(renderToStaticMarkup(h(OfferCardTerms, { variant: "plain" }))).toMatch(/data-variant="plain"/);
    expect(renderToStaticMarkup(h(IncludedList, { strike: "value" }))).toMatch(/data-strike="value"/);
    const bar = renderToStaticMarkup(h(StickyBuyBar, { open: true, content: "always", placement: "corner-end" }));
    expect(bar).toMatch(/data-content="always"/);
    expect(bar).toMatch(/data-placement="corner-end"/);
  });
});

describe("wave 8: in the browser", () => {
  let browser: any;
  let page: any;

  beforeAll(async () => {
    const { chromium } = await import("playwright");
    browser = await chromium.launch({ channel: "chrome" });
    page = await browser.newPage();
  }, 30_000);

  afterAll(async () => {
    if (browser) await browser.close();
  });

  async function render<T>(node: ReactNode, probe: string, box = "inline-size: 390px", viewport = 390): Promise<T> {
    await page.setViewportSize({ width: viewport, height: 900 });
    await page.setContent(
      `<!doctype html><html><head><style>${SHEET}</style></head><body style="margin: 0"><div id="box" style="${box}">${renderToStaticMarkup(
        h("div", null, node),
      )}</div></body></html>`,
    );
    await page.evaluate(() => document.fonts.ready);
    return page.evaluate(probe);
  }
  const style = (selector: string, prop: string) => `getComputedStyle(document.querySelector('${selector}')).${prop}`;
  /** A role resolved where `selector` sits, as an rgb() string. */
  const role = (selector: string, value: string) =>
    `(() => { const el = document.createElement('i'); el.style.color = '${value}'; document.querySelector('${selector}').append(el); return getComputedStyle(el).color; })()`;
  const rect = (selector: string) => `document.querySelector('${selector}').getBoundingClientRect()`;

  describe("carousel controls", () => {
    it("bare thumbnails: edge={false} drops the hairline, ring={false} the current ring", async () => {
      const rail = (props: object) =>
        render<string[]>(
          h(Carousel, { "aria-label": "Images" }, h(CarouselThumbs, props, [0, 1].map((i) => h(CarouselThumb, { key: i, index: i, "aria-current": i === 0 ? "true" : undefined }, "")))),
          `[${style('[data-slot="carousel-thumb"]', "borderTopWidth")}, getComputedStyle(document.querySelector('[data-slot="carousel-thumb"]'), '::after').content]`,
        );
      const [edge, ring] = await rail({});
      expect(edge).not.toBe("0px");
      expect(ring).not.toBe("none");
      const [bareEdge, bareRing] = await rail({ edge: false, ring: false });
      expect(bareEdge).toBe("0px");
      expect(bareRing).toBe("none");
    });

    it("--cui-carousel-dot-active-size draws the current dot as a larger circle, and the gaps between dots stay even", async () => {
      const probe = `[...document.querySelectorAll('[data-slot="carousel-dot"]')].map((d) => { const s = getComputedStyle(d, '::before'); const r = d.getBoundingClientRect(); return [parseFloat(s.width), parseFloat(s.height), r.left, r.right]; })`;
      const dots = await render<number[][]>(
        h(Carousel, { "aria-label": "Images" }, slides(), h(CarouselDots)),
        probe,
        "inline-size: 390px; --cui-carousel-dot-size: 7px; --cui-carousel-dot-active-size: 12px",
      );
      expect(dots[0].slice(0, 2)).toEqual([12, 12]);
      expect(dots[1].slice(0, 2)).toEqual([7, 7]);
      // Each button's box grows with its mark, so the space between marks is the same on both sides of the current dot.
      const mark = (i: number) => [dots[i][2] + (dots[i][3] - dots[i][2] - dots[i][0]) / 2, dots[i][3] - (dots[i][3] - dots[i][2] - dots[i][0]) / 2];
      expect(mark(1)[0] - mark(0)[1]).toBeCloseTo(mark(2)[0] - mark(1)[1], 0);
    });

    it("overlay dots with align=start sit in the viewport's start corner", async () => {
      const [viewport, pill] = await render<DOMRect[]>(
        h(Carousel, { "aria-label": "Images" }, slides(), h(CarouselDots, { placement: "overlay", align: "start" })),
        `[${rect('[data-slot="carousel-viewport"]')}, ${rect('[data-slot="carousel-dots"]')}].map((r) => r.toJSON())`,
      );
      expect(pill.left).toBeGreaterThan(viewport.left);
      expect(pill.left - viewport.left).toBeLessThan(40);
      expect(pill.right).toBeLessThan(viewport.left + viewport.width / 2);
    });

    it("--cui-carousel-control-fg inks the arrows; unset, the ink", async () => {
      const arrow = (box?: string) => render<string>(h(Carousel, { "aria-label": "Images" }, slides(), h(CarouselNext)), style('[data-slot="carousel-next"]', "color"), box);
      const ink = await render<string>(h("span"), role("#box", "var(--ec-ink)"));
      expect(await arrow()).toBe(ink);
      expect(await arrow("inline-size: 390px; --cui-carousel-control-fg: rgb(12, 80, 60)")).toBe("rgb(12, 80, 60)");
    });
  });

  describe("offer card", () => {
    it("split=3:2 gives the copy three parts of the row and the shot two", async () => {
      const [content, media] = await render<number[]>(
        h(OfferCard, { layout: "split", split: "3:2" }, h(OfferCardMedia, null, h("span")), h(OfferCardContent, null, h(OfferCardTitle, null, "Starter kit"))),
        `[${rect('[data-slot="offer-card-content"]')}.width, ${rect('[data-slot="offer-card-media"]')}.width]`,
        "inline-size: 1000px",
        1280,
      );
      expect(content / media).toBeGreaterThan(1.3);
      expect(content / media).toBeLessThan(1.7);
    });

    it("the edge, ribbon type and guarantee weight take their tokens", async () => {
      const box =
        "inline-size: 390px; --cui-offer-card-border: rgb(12, 80, 60); --cui-offer-card-ribbon-font-size: 20px; --cui-offer-card-ribbon-padding: 3px 9px; --cui-offer-card-guarantee-weight: 400";
      const [edge, featured, size, pad, weight] = await render<string[]>(
        h(
          "div",
          null,
          h(OfferCard, { id: "a" }, h(OfferCardRibbon, null, "Best value"), h(OfferCardContent, null, h(OfferCardGuarantee, null, "60-day guarantee"))),
          h(OfferCard, { id: "b", variant: "featured" }),
        ),
        `[${style("#a", "borderTopColor")}, ${style("#b", "borderTopColor")}, ${style('[data-slot="offer-card-ribbon"]', "fontSize")}, ${style('[data-slot="offer-card-ribbon"]', "padding")}, ${style('[data-slot="offer-card-guarantee"]', "fontWeight")}]`,
        box,
      );
      expect([edge, featured, size, pad, weight]).toEqual(["rgb(12, 80, 60)", "rgb(12, 80, 60)", "20px", "3px 9px", "400"]);
    });

    it("plain terms are a ruled row with no fill, in the ink", async () => {
      const [bg, color, ink] = await render<string[]>(
        h(OfferCard, null, h(OfferCardContent, null, h(OfferCardTerms, { variant: "plain" }, h(OfferCardTerm, null, "Cancel anytime")))),
        `[${style('[data-slot="offer-card-terms"]', "backgroundColor")}, ${style('[data-slot="offer-card-terms"]', "color")}, ${role("#box", "var(--ec-ink)")}]`,
      );
      expect(bg).toBe("rgba(0, 0, 0, 0)");
      expect(color).toBe(ink);
    });
  });

  describe("CTA", () => {
    it("the price pill wears the brand's chip fill and struck-price colour; unset, today's tint", async () => {
      const node = h(Button, { variant: "primary" }, h(ButtonText, null, "Add to cart"), h(ButtonPrice, { compare: "$49.90" }, "$24.95"));
      const probe = `[${style('[data-slot="button-price"]', "backgroundColor")}, ${style('[data-slot="button-price-compare"]', "color")}]`;
      const [tint] = await render<string[]>(node, probe);
      expect(tint).not.toBe("rgba(0, 0, 0, 0)");
      const [chip, compare] = await render<string[]>(node, probe, "inline-size: 390px; --ec-cta-chip-bg: rgb(122, 42, 0); --ec-cta-chip-compare: rgb(255, 217, 194)");
      expect([chip, compare]).toEqual(["rgb(122, 42, 0)", "rgb(255, 217, 194)"]);
    });

    it("primary and secondary buttons take an ink frame with edge=ink, beside the hard shadow", async () => {
      const box = "inline-size: 390px; --ec-shadow-hard: 4px 4px 0 rgb(0, 0, 0)";
      for (const variant of ["primary", "secondary"] as const) {
        const [edge, shadow, ink] = await render<string[]>(
          h(Button, { variant, edge: "ink", shadow: "hard" }, "Buy"),
          `[${style('[data-slot="button"]', "borderTopColor")}, ${style('[data-slot="button"]', "boxShadow")}, ${role("#box", "var(--ec-ink)")}]`,
          box,
        );
        expect(edge).toBe(ink);
        expect(shadow).toMatch(/4px 4px 0px/);
      }
    });

    it("the CTA face is the brand's control font (typography.fontControl)", async () => {
      const font = await render<string>(h(Button, null, "Buy"), style('[data-slot="button"]', "fontFamily"), "inline-size: 390px; --ec-font-control: Georgia");
      expect(font).toBe("Georgia");
    });
  });

  describe("sticky buy bar", () => {
    const bar = (props: object, actions: ReactNode = h(Button, { size: "sm" }, "Buy now")) =>
      h(StickyBuyBar, { open: true, position: "sticky", ...props }, h(StickyBuyBarContent, null, h(StickyBuyBarTitle, null, "Starter kit"), h(StickyBuyBarDescription, null, "Ships free")), h(StickyBuyBarActions, null, actions));

    it("--cui-sticky-buy-bar-bg/-fg/-border paint the bar and its quiet lines", async () => {
      const box = "inline-size: 390px; --cui-sticky-buy-bar-bg: rgb(10, 10, 10); --cui-sticky-buy-bar-fg: rgb(250, 250, 250); --cui-sticky-buy-bar-border: rgb(60, 60, 60)";
      const got = await render<string[]>(
        bar({}),
        `[${style('[data-slot="sticky-buy-bar"]', "backgroundColor")}, ${style('[data-slot="sticky-buy-bar"]', "color")}, ${style('[data-slot="sticky-buy-bar"]', "borderTopColor")}, ${style('[data-slot="sticky-buy-bar-description"]', "color")}]`,
        box,
      );
      expect(got).toEqual(["rgb(10, 10, 10)", "rgb(250, 250, 250)", "rgb(60, 60, 60)", "rgb(250, 250, 250)"]);
    });

    it("content=always keeps the title on a narrow bar", async () => {
      const shown = (content?: "always") => render<number>(bar({ content }), `${rect('[data-slot="sticky-buy-bar-content"]')}.width`, "inline-size: 360px", 360);
      expect(await shown()).toBe(0);
      // Wave 10 bug 4: the button keeps its 240px least width, so a 360px bar leaves the title about 72px.
      expect(await shown("always")).toBeGreaterThan(60);
    });

    it("a corner placement is a pill as wide as its content, at the start or end", async () => {
      const probe = `[${rect('[data-slot="sticky-buy-bar"]')}.left, ${rect('[data-slot="sticky-buy-bar"]')}.right, ${rect("#box")}.right, parseFloat(${style('[data-slot="sticky-buy-bar"]', "borderTopLeftRadius")})]`;
      const [left, right, boxRight, radius] = await render<number[]>(bar({ placement: "corner-start" }), probe, "inline-size: 1000px", 1280);
      expect(right - left).toBeLessThan(600);
      expect(left).toBeGreaterThan(0);
      expect(radius).toBeGreaterThan(20);
      const [, endRight] = await render<number[]>(bar({ placement: "corner-end" }), probe, "inline-size: 1000px", 1280);
      expect(boxRight - endRight).toBeGreaterThan(0);
      expect(boxRight - endRight).toBeLessThan(40);
    });

    it("a link-only bar centres its link in the bar's ink", async () => {
      const [color, link, barBox] = await render<[string, DOMRect, DOMRect]>(
        bar({}, h(Button, { variant: "link", render: h("a", { href: "#offer" }) }, "See the offer")),
        `[${style('[data-slot="button"]', "color")}, ${rect('[data-slot="button"]')}.toJSON(), ${rect('[data-slot="sticky-buy-bar-actions"]')}.toJSON()]`,
        "inline-size: 390px; --cui-sticky-buy-bar-fg: rgb(20, 20, 120)",
      );
      expect(color).toBe("rgb(20, 20, 120)");
      expect(link.width).toBeLessThan(barBox.width);
      expect(Math.abs(link.left + link.width / 2 - (barBox.left + barBox.width / 2))).toBeLessThan(2);
    });
  });

  describe("brand swap on chosen fills", () => {
    const chosen = (child: ReactNode) =>
      h(SelectorGroup, { "aria-label": "Plan", defaultValue: "a" }, h(SelectorCard, { value: "a" }, h(SelectorCardIndicator), h(SelectorCardContent, null, h(SelectorCardTitle, null, "Monthly"), child)));
    const brand = "inline-size: 390px; --ec-selected-bg: rgb(167, 182, 178); --ec-selected-fg: rgb(20, 20, 20)";

    it("the chosen fill's text reaches SelectorCardDescription (regression: a derived chosen text on a swapped brand)", async () => {
      expect(await render<string>(chosen(h(SelectorCardDescription, null, "Ships every 30 days")), style('[data-slot="selector-card-description"]', "color"), brand)).toBe("rgb(20, 20, 20)");
    });

    it("a plain gift badge and its struck value read the chosen text on a chosen fill; elsewhere, their own inks", async () => {
      const gifts = h(GiftList, { variant: "list" }, h(Gift, { unlocked: true }, h(GiftTitle, null, "Shaker"), h(GiftBadge, { variant: "plain", compare: "$19" }, "Free")));
      const probe = `[${style('[data-slot="gift-badge-label"]', "color")}, ${style('[data-slot="gift-badge-compare"]', "color")}]`;
      expect(await render<string[]>(chosen(gifts), probe, brand)).toEqual(["rgb(20, 20, 20)", "rgb(20, 20, 20)"]);
      const [, compare] = await render<string[]>(gifts, probe, "inline-size: 390px; --cui-gift-compare-fg: rgb(90, 30, 30)");
      expect(compare).toBe("rgb(90, 30, 30)");
      const [label, savings, plain, subtle] = await render<string[]>(
        gifts,
        `[${style('[data-slot="gift-badge-label"]', "color")}, ${role("#box", "var(--ec-savings-fg)")}, ${style('[data-slot="gift-badge-compare"]', "color")}, ${role("#box", "var(--ec-compare-at)")}]`,
      );
      expect(label).toBe(savings);
      expect(plain).toBe(subtle);
    });
  });

  describe("included list, excluded row", () => {
    const list = (strike?: "value") =>
      h(IncludedList, { strike }, h(IncludedListItem, { state: "excluded" }, "Recipe guide", h(IncludedListValue, null, "$9")));

    it("the default excluded row is today's: struck words in the muted ink", async () => {
      const [line, color, muted] = await render<string[]>(
        list(),
        `[${style('[data-slot="included-list-label"]', "textDecorationLine")}, ${style('[data-slot="included-list-label"]', "color")}, ${role("#box", "var(--ec-ink-muted)")}]`,
      );
      expect(color).toBe(muted);
      expect(line).toMatch(/line-through/);
    });

    it("hooks set the excluded words, mark and strike; strike=value strikes the value alone", async () => {
      const box = "inline-size: 390px; --cui-included-list-excluded-fg: rgb(120, 120, 120); --cui-included-list-excluded-mark: rgb(12, 80, 60); --cui-included-list-strike: rgb(200, 0, 0)";
      const probe = `[...document.querySelectorAll('[data-slot="included-list-item"] *, [data-slot="included-list-item"]')].map((el) => { const s = getComputedStyle(el); return [el.getAttribute('data-slot'), s.color, s.textDecorationLine, s.textDecorationColor]; })`;
      const rows = await render<string[][]>(list("value"), probe, box);
      const value = rows.find((r) => r[0] === "included-list-value")!;
      expect(value[2]).toMatch(/line-through/);
      expect(value[3]).toBe("rgb(200, 0, 0)");
      const mark = rows.find((r) => r[0] === "included-list-check")!;
      expect(mark[1]).toBe("rgb(12, 80, 60)");
      const words = rows.find((r) => r[0] === "included-list-label")!;
      expect(words[1]).toBe("rgb(120, 120, 120)");
      expect(words[2]).not.toMatch(/line-through/);
    });
  });
});

// Kit wave 7: CTA tones and shadows, the kit's on-dark scope, carousel control looks, included-list rows, brand-swap
// readability, and the bugs the wave 6 rebuilds found.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h, type CSSProperties, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { checkScopedPairs, runThemeLint } from "../../../scripts/lint-theme.mjs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  CAROUSEL_LABELS,
  Carousel,
  CarouselDots,
  CarouselNext,
  CarouselSlide,
  CarouselThumb,
  CarouselThumbs,
  CarouselTrack,
  CarouselViewport,
  Countdown,
  CountdownClock,
  Gift,
  GiftList,
  GiftMedia,
  GiftTitle,
  IncludedList,
  IncludedListHighlight,
  IncludedListItem,
  IncludedListValue,
  Marquee,
  OfferCard,
  OfferCardTerms,
  SelectorCard,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
  SocialProof,
  SocialProofAvatar,
  SocialProofAvatars,
  onDarkRoles,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const SHEET = [
  "styles/ec-theme.tokens.css",
  "styles/tokens.css",
  "styles/ec-roles.css",
  "primitives/base.css",
  "primitives/accordion.css",
  "primitives/button.css",
  "primitives/carousel.css",
  "primitives/countdown.css",
  "primitives/included-list.css",
  "primitives/marquee.css",
  "primitives/price.css",
  "primitives/social-proof.css",
  "selectors/selector.css",
  "widgets/gift.css",
  "widgets/offer-card.css",
]
  .map(css)
  .join("\n");

describe("wave 7: scoped pair lint (bug: the --_on-fill carrier on a moved chosen fill)", () => {
  it("flags a group that moves the chosen fill but keeps the brand's chosen text (a rebuilt page's plan box)", () => {
    const repro = `const LOOK = { "--ec-selected-bg": "var(--ec-bg)", "--ec-selected-border": "var(--ec-ink)" };`;
    const errors = checkScopedPairs("page.tsx", repro);
    expect(errors).toHaveLength(2);
    expect(errors[0]).toMatch(/page\.tsx:1: sets --ec-selected-bg without --ec-selected-fg/);
  });

  it("passes when the same scope sets the text or clears it with initial, in a style object or a CSS rule", () => {
    expect(checkScopedPairs("page.tsx", `const LOOK = { "--ec-selected-bg": "var(--ec-bg)", "--ec-selected-fg": "initial" };`)).toEqual([]);
    expect(checkScopedPairs("page.css", `.plans { --ec-selected-bg: var(--ec-bg); --ec-selected-fg: initial; }`)).toEqual([]);
    expect(checkScopedPairs("page.css", `.plans { --ec-selected-bg: var(--ec-bg); } .other { --ec-selected-fg: initial; }`)).toHaveLength(1);
  });

  it("leaves a fill whose text is a core token alone: that text shows in the page's own brand", () => {
    expect(checkScopedPairs("page.tsx", `const G = { "--ec-cta-fill": "linear-gradient(90deg, var(--ec-brand), var(--ec-accent))" };`)).toEqual([]);
  });

  it("finds no hit in the kit, its examples or the site", () => {
    const { errors } = runThemeLint();
    expect(errors.filter((line) => line.includes("in the same scope"))).toEqual([]);
  });

  it("the kit's on-dark scope clears every brand text it moves the fill from", () => {
    const scope = onDarkRoles as Record<string, string>;
    expect(scope["--ec-selected-fg"]).toBe("initial");
    expect(scope["--ec-selected-border-fg"]).toBe("var(--ec-dark-surface)");
    expect(checkScopedPairs("tokens.tsx", `const S = ${JSON.stringify(scope)};`)).toEqual([]);
  });
});

describe("wave 7: markup", () => {
  it("a Button tone that changes from 768px writes the wide tone (the default base writes none); a shadow and an ink edge write their own", () => {
    const html = renderToStaticMarkup(h(Button, { tone: { base: "default", md: "alt" }, shadow: "hard", variant: "primary" }, "Buy"));
    expect(html).not.toContain("data-tone=");
    expect(html).toContain('data-tone-md="alt"');
    expect(renderToStaticMarkup(h(Button, { tone: { base: "accent", md: "default" } }, "Buy"))).toMatch(/data-tone="accent" data-tone-md="default"/);
    expect(html).toContain('data-shadow="hard"');
    expect(renderToStaticMarkup(h(Button, { variant: "outline", edge: "ink" }, "Compare"))).toContain('data-edge="ink"');
  });

  it("an excluded row says so to a screen reader, since a strike-through is not announced", () => {
    const html = renderToStaticMarkup(h(IncludedList, null, h(IncludedListItem, { state: "excluded" }, "Recipe guide", h(IncludedListValue, null, "$9"))));
    expect(html).toContain('data-state="excluded"');
    expect(html).toMatch(/class="cui-sr-only">Not included: </);
  });

  it("the range counter label reads the slides in view", () => {
    expect(CAROUSEL_LABELS.range(1, 3, 8)).toBe("1–3 of 8");
    expect(CAROUSEL_LABELS.range(8, 8, 8)).toBe("8 of 8");
  });

  it("a GiftList that never locks says so; one that may keeps the default", () => {
    expect(renderToStaticMarkup(h(GiftList, { locks: false }))).toContain('data-locks="false"');
    expect(renderToStaticMarkup(h(GiftList))).not.toContain("data-locks");
  });
});

describe("wave 7: in the browser", () => {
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

  it("tone accent paints the accent trio; a {base, md} tone switches at 768px", async () => {
    const accent = await render<string[]>(h(Button, { tone: "accent" }, "Buy"), `[${style('[data-slot="button"]', "backgroundColor")}, ${role('#box', "var(--ec-accent)")}]`);
    expect(accent[0]).toBe(accent[1]);
    const box = "inline-size: 390px; --ec-cta-alt-bg: rgb(20, 40, 60); --ec-cta-alt-fg: rgb(255, 255, 255)";
    const node = h(Button, { tone: { base: "default", md: "alt" } }, "Buy");
    const narrow = await render<string>(node, style('[data-slot="button"]', "backgroundColor"), box, 390);
    const wide = await render<string>(node, style('[data-slot="button"]', "backgroundColor"), box, 1280);
    expect(narrow).not.toBe("rgb(20, 40, 60)");
    expect(wide).toBe("rgb(20, 40, 60)");
  });

  it("shadow=hard wears the brand's hard shadow, apart from the shadow style", async () => {
    const shadow = await render<string>(h(Button, { shadow: "hard" }, "Buy"), style('[data-slot="button"]', "boxShadow"), "inline-size: 390px; --ec-shadow-hard: 4px 4px 0 rgb(0, 0, 0)");
    expect(shadow).toBe("rgb(0, 0, 0) 4px 4px 0px 0px");
  });

  it("a group that moves the chosen fill and clears the chosen text shows its own inks on the chosen card", async () => {
    const plan = (scoped: boolean) =>
      h(
        SelectorGroup,
        { "aria-label": "Plan", defaultValue: "a", style: scoped ? ({ "--ec-selected-bg": "var(--ec-bg)", "--ec-selected-fg": "initial" } as CSSProperties) : undefined },
        h(SelectorCard, { value: "a" }, h(SelectorCardIndicator), h(SelectorCardContent, null, h(SelectorCardTitle, null, "Monthly"), h(SelectorCardDescription, null, "Ships every 30 days"))),
      );
    const brand = "inline-size: 390px; --ec-selected-bg: rgb(0, 0, 0); --ec-selected-fg: rgb(255, 255, 255)";
    const [title, ink] = await render<string[]>(plan(true), `[${style('[data-slot="selector-card-title"]', "color")}, ${role('#box', "var(--ec-ink)")}]`, brand);
    expect(title).toBe(ink);
    expect(await render<string>(plan(false), style('[data-slot="selector-card-title"]', "color"), brand)).toBe("rgb(255, 255, 255)");
  });

  it("tone=inverse puts selectors, accordions and carousel controls on the on-dark inks", async () => {
    const box = "inline-size: 390px; --ec-dark-surface: rgb(10, 10, 10); --ec-on-dark: rgb(250, 250, 250)";
    const title = await render<string>(
      h(SelectorGroup, { tone: "inverse", "aria-label": "Plan", defaultValue: "a" }, h(SelectorCard, { value: "b" }, h(SelectorCardContent, null, h(SelectorCardTitle, null, "Once")))),
      style('[data-slot="selector-card-title"]', "color"),
      box,
    );
    expect(title).toBe("rgb(250, 250, 250)");
    const trigger = await render<string>(
      h(Accordion, { tone: "inverse" }, h(AccordionItem, { value: "a" }, h(AccordionTrigger, null, "Shipping"), h(AccordionContent, null, "Two days"))),
      style('[data-slot="accordion-trigger"]', "color"),
      box,
    );
    expect(trigger).toBe("rgb(250, 250, 250)");
    const arrow = await render<string>(
      h(Carousel, { tone: "inverse", "aria-label": "Images" }, h(CarouselViewport, null, h(CarouselTrack, null, h(CarouselSlide, null, "1"), h(CarouselSlide, null, "2")), h(CarouselNext, { look: "ring", placement: "inline" }))),
      `[${style('[data-slot="carousel-next"]', "color")}, ${style('[data-slot="carousel-next"]', "backgroundColor")}, ${style('[data-slot="carousel-next"]', "borderTopColor")}]`,
      box,
    );
    expect(arrow).toEqual(["rgb(250, 250, 250)", "rgba(0, 0, 0, 0)", "rgb(250, 250, 250)"]);
  });

  it("an outline Button with edge=ink takes the ink, not the strong rule, as its edge", async () => {
    const [edge, ink] = await render<string[]>(h(Button, { variant: "outline", edge: "ink" }, "Compare"), `[${style('[data-slot="button"]', "borderTopColor")}, ${role('#box', "var(--ec-ink)")}]`);
    expect(edge).toBe(ink);
  });

  it("carousel thumbnails take a fixed size at every width and a resting opacity", async () => {
    const rail = (width: number) =>
      render<number[]>(
        h(Carousel, { "aria-label": "Images" }, h(CarouselThumbs, { thumbSize: "90px" }, [0, 1, 2].map((i) => h(CarouselThumb, { key: i, index: i, "aria-current": i === 0 ? "true" : undefined }, "")))),
        `[...document.querySelectorAll('[data-slot="carousel-thumb"]')].map((t) => [t.getBoundingClientRect().width, Number(getComputedStyle(t).opacity)]).flat()`,
        `inline-size: ${width}px; --cui-carousel-thumb-opacity: 0.4`,
      );
    for (const width of [390, 1280]) {
      const [w0, o0, w1, o1] = await rail(width);
      expect([w0, w1]).toEqual([90, 90]);
      expect(o1).toBeCloseTo(0.4);
      expect(o0).toBeGreaterThan(0.4);
    }
  });

  it("dots with align=start put the current dot's pill on the row's start edge", async () => {
    const [row, pill, justify] = await render<[number, number, string]>(
      h(
        Carousel,
        { "aria-label": "Images" },
        h(CarouselViewport, null, h(CarouselTrack, null, [0, 1, 2].map((i) => h(CarouselSlide, { key: i }, `Slide ${i}`)))),
        h(CarouselDots, { align: "start" }),
      ),
      `(() => { const d = document.querySelector('[data-slot="carousel-dot"]'); const pad = parseFloat(getComputedStyle(d).paddingInlineStart); return [document.querySelector('[data-slot="carousel"]').getBoundingClientRect().left, d.getBoundingClientRect().left + pad, getComputedStyle(d).justifyContent]; })()`,
    );
    expect(pill).toBe(row);
    expect(justify).toMatch(/-start$/);
  });

  it("IncludedList: the check reads its own pair, a plain mark has no disc and a heavier tick, a highlight takes the brand ink, and mutes on an excluded row", async () => {
    const list = (mark?: "plain") =>
      h(IncludedList, { mark }, h(IncludedListItem, null, h(IncludedListHighlight, null, "Free"), " shipping"), h(IncludedListItem, { state: "excluded" }, h(IncludedListHighlight, null, "Guide"), h(IncludedListValue, null, "$9")));
    const pair = await render<string[]>(
      list(),
      `[${style('[data-slot="included-list-check"]', "backgroundColor")}, ${style('[data-slot="included-list-check"]', "color")}]`,
      "inline-size: 390px; --cui-included-list-check-bg: rgb(1, 2, 3); --cui-included-list-check-fg: rgb(4, 5, 6)",
    );
    expect(pair).toEqual(["rgb(1, 2, 3)", "rgb(4, 5, 6)"]);
    const [disc, stroke] = await render<string[]>(list("plain"), `[${style('[data-slot="included-list-check"]', "backgroundColor")}, ${style('[data-slot="included-list-check"] svg', "strokeWidth")}]`);
    expect(disc).toBe("rgba(0, 0, 0, 0)");
    expect(Number.parseFloat(stroke)).toBeGreaterThan(2);
    const [mark, brandInk, struck] = await render<string[]>(
      list(),
      `[${style('[data-slot="included-list-highlight"]', "color")}, ${role('#box', "var(--ec-brand-ink)")}, ${style('[data-state="excluded"] [data-slot="included-list-value"]', "textDecorationLine")}]`,
    );
    expect(mark).toBe(brandInk);
    expect(struck).toBe("line-through");
    // An excluded row's lead words mute with the row instead of keeping the brand ink.
    const [lead, muted] = await render<string[]>(list(), `[${style('[data-state="excluded"] [data-slot="included-list-highlight"]', "color")}, ${role('#box', "var(--ec-ink-muted)")}]`);
    expect(lead).toBe(muted);
  });

  it("OfferCardTerms keeps the urgent ink, and --cui-offer-card-terms-fg restores another (bug: no token to restore it)", async () => {
    const terms = (box: string) => render<string>(h(OfferCard, null, h(OfferCardTerms, null, h("li", null, "Cancel anytime"))), style('[data-slot="offer-card-terms"]', "color"), box);
    const [urgent] = await render<string[]>(h(OfferCard, null, h(OfferCardTerms, null, h("li", null, "x"))), `[${role('#box', "var(--ec-urgent-fg)")}]`);
    expect(await terms("inline-size: 390px")).toBe(urgent);
    expect(await terms("inline-size: 390px; --cui-offer-card-terms-fg: rgb(7, 8, 9)")).toBe("rgb(7, 8, 9)");
  });

  it("a tile GiftList with locks={false} keeps no empty status row (bug: the reserve on static lists)", async () => {
    const list = (locks?: boolean) =>
      h(
        GiftList,
        { "aria-label": "Gifts", locks },
        ["Shaker", "Tumbler"].map((name) => h(Gift, { key: name, unlocked: true, render: h("div") }, h(GiftMedia, null, h("img", { alt: "", src: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", width: 300, height: 200 })), h(GiftTitle, null, name))),
      );
    const height = `document.querySelector('[data-slot="gift-list"]').getBoundingClientRect().height`;
    const lockable = await render<number>(list(), height);
    const fixed = await render<number>(list(false), height);
    expect(fixed).toBeLessThan(lockable);
  });

  it("SocialProof initials sit in the middle of their avatar (bug: inline-end padding shifted them)", async () => {
    const offset = await render<number>(
      h(SocialProof, null, h(SocialProofAvatars, null, h(SocialProofAvatar, null, "DM"), h(SocialProofAvatar, null, "RK"))),
      `(() => { const a = document.querySelector('[data-slot="social-proof-avatar"]'); const r = document.createRange(); r.selectNodeContents(a); const t = r.getBoundingClientRect(); const b = a.getBoundingClientRect(); return Math.abs((t.left + t.width / 2) - (b.left + b.width / 2)); })()`,
    );
    expect(offset).toBeLessThan(1);
  });

  it("a boxed clock with caption=below keeps the caption off the tile, in the caption ink", async () => {
    const clock = await render<string[]>(
      h(Countdown, { duration: 3600 }, h(CountdownClock, { variant: "boxed", caption: "below" })),
      `[${style('[data-slot="countdown-unit"]', "backgroundColor")}, ${style('[data-slot="countdown-value"]', "backgroundColor")}, ${style('[data-slot="countdown-unit-label"]', "color")}, ${role('#box', "var(--ec-ink-muted)")}]`,
    );
    expect(clock[0]).toBe("rgba(0, 0, 0, 0)");
    expect(clock[1]).not.toBe("rgba(0, 0, 0, 0)");
    expect(clock[2]).toBe(clock[3]);
  });

  it("Marquee pack=start packs the items at the start; the selector's resting ring takes its token", async () => {
    const first = `(() => { const g = document.querySelector('[data-slot="marquee-group"]'); return g.firstElementChild.getBoundingClientRect().left - g.getBoundingClientRect().left; })()`;
    expect(await render<number>(h(Marquee, { pack: "start" }, h("span", null, "Fast"), h("span", null, "Clean")), first)).toBe(0);
    expect(await render<number>(h(Marquee, null, h("span", null, "Fast"), h("span", null, "Clean")), first)).toBeGreaterThan(0);
    const ring = await render<string>(
      h(SelectorGroup, { "aria-label": "Plan" }, h(SelectorCard, { value: "a" }, h(SelectorCardIndicator), h(SelectorCardContent, null, h(SelectorCardTitle, null, "A")))),
      style('[data-slot="selector-card-indicator"]', "borderTopColor"),
      "inline-size: 390px; --cui-selector-indicator-ring: rgb(182, 159, 209)",
    );
    expect(ring).toBe("rgb(182, 159, 209)");
  });
});

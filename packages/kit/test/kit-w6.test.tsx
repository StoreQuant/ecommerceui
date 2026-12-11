// Kit wave 6, readability: text on a chosen card follows the chosen fill, root-resolved looks follow a scoped dark band,
// the brand's on-dark ink and disabled CTA pair reach the kit, and the bugs found by rebuilding real pages stay fixed.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { checkCarrierReads, checkPairedFills, checkTokenReads, runThemeLint } from "../../../scripts/lint-theme.mjs";
import {
  Badge,
  Button,
  Countdown,
  CountdownTime,
  Gift,
  GiftList,
  GiftMedia,
  GiftStatus,
  GiftTitle,
  OfferCard,
  OfferCardContent,
  OfferCardDeadline,
  Price,
  PriceAmount,
  Rating,
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const SHEET = [
  "styles/ec-theme.tokens.css",
  "styles/tokens.css",
  "styles/ec-roles.css",
  "primitives/base.css",
  "primitives/badge.css",
  "primitives/button.css",
  "primitives/countdown.css",
  "primitives/price.css",
  "primitives/rating.css",
  "selectors/selector.css",
  "widgets/gift.css",
  "widgets/offer-card.css",
]
  .map(css)
  .join("\n");

describe("wave 6: stylesheet contracts", () => {
  it("ships the role classes with the kit: commerce-kit.css imports them and the package exports them", () => {
    expect(css("styles/commerce-kit.css")).toMatch(/@import "\.\/ec-roles\.css";/);
    const exports = JSON.parse(readFileSync(path.join(KIT, "package.json"), "utf8")).exports as Record<string, string>;
    expect(exports["./styles/ec-roles.css"]).toBe("./src/styles/ec-roles.css");
    expect(exports["./roles.css"]).toBe("./src/styles/ec-roles.css");
    for (const name of [".ec-payments {", ".ec-font-accent {"]) expect(css("styles/ec-roles.css")).toContain(name);
  });

  it("Badge and the accordion trigger read the UI weight; Badge reads the UI face before the body face", () => {
    expect(css("primitives/badge.css")).toContain(
      "font: var(--ec-weight-ui, var(--cui-weight-semibold)) var(--ec-text-xs) / var(--cui-leading-none) var(--ec-font-control, var(--ec-font-ui, var(--ec-font-body)));",
    );
    expect(css("primitives/accordion.css")).toContain("font-weight: var(--ec-weight-ui, var(--cui-weight-semibold));");
  });

  it("the eight looks that resolved at the root are unset by default and read with a fallback", () => {
    const tokens = css("styles/tokens.css");
    for (const name of [
      "checkbox-card-border",
      "checkbox-card-soft",
      "countdown-tile",
      "included-list-chip",
      "included-list-chip-foreground",
      "social-proof-avatar-background",
      "social-proof-ring",
      "social-proof-avatar-foreground",
    ]) {
      expect(tokens, name).not.toContain(`--cui-${name}:`);
    }
  });

  it("a dark band paints brand-coloured text with the brand's on-dark ink", () => {
    expect(css("styles/ec-roles.css")).toMatch(/\.ec-band-dark :is\(\.ec-eyebrow, \.ec-link-cta, \.ec-btn-ghost\) \{\s*color: var\(--ec-brand-ink-on-dark, var\(--ec-on-dark\)\);/);
  });
});

describe("wave 6: pair lint", () => {
  it("flags a paired fill without its text colour, in the rule or one it nests in", () => {
    const sheet = [
      '[data-slot="a"] { background: var(--ec-sale-bg); }',
      '[data-slot="b"] { color: var(--ec-sale-fg); & [data-slot="c"] { background: var(--ec-sale-bg); } }',
      '[data-slot="d"] { background: var(--ec-selected-border); color: var(--ec-selected-border-fg, var(--ec-brand-fg)); }',
      '[data-slot="e"] { background: var(--ec-selected-border); color: var(--ec-brand-fg); }',
      '[data-slot="f"] { background: color-mix(in oklab, var(--ec-sale-bg) 50%, var(--ec-bg)); }',
    ].join("\n");
    const hits = checkPairedFills("x.css", sheet);
    expect(hits).toHaveLength(2);
    expect(hits[0]).toMatch(/^x\.css:1: background --ec-sale-bg without color from --ec-sale-fg/);
    expect(hits[1]).toMatch(/^x\.css:4: background --ec-selected-border without color from --ec-selected-border-fg/);
  });

  it("holds a private carrier to the rule that sets it", () => {
    const ok = '[data-slot="a"] { --_fill: var(--ec-cta-fill-hover); color: var(--ec-cta-fg); & [data-slot="b"] { background: var(--_fill); } }';
    const bad = '[data-slot="a"] { --_fill: var(--ec-cta-fill-hover); & [data-slot="b"] { background: var(--_fill); color: var(--ec-cta-fg); } }';
    expect(checkPairedFills("x.css", ok)).toEqual([]);
    expect(checkPairedFills("x.css", bad)).toHaveLength(1);
  });

  it("lets a carrier hold a bare optional token only when every read of the carrier has a fallback", () => {
    const set = '[data-checked] { --_on-fill: var(--ec-selected-fg); }';
    const reads = checkTokenReads("x.css", set);
    expect(reads.errors).toEqual([]);
    expect([...reads.carriers]).toEqual(["--_on-fill"]);
    expect(checkCarrierReads("y.css", "a { color: var(--_on-fill, var(--ec-ink)); }", reads.carriers)).toEqual([]);
    expect(checkCarrierReads("y.css", "a { color: var(--_on-fill); }", reads.carriers)).toHaveLength(1);
    expect(checkTokenReads("x.css", "a { color: var(--ec-selected-fg); }").errors).toHaveLength(1);
  });

  it("finds no hit in the kit", () => {
    const { errors } = runThemeLint();
    expect(errors.filter((line) => line.includes("without color from"))).toEqual([]);
  });
});

describe("wave 6: in the browser", () => {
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

  /** Renders a node in the kit's styles inside a box of the given width and style, then runs `probe` in the page. */
  async function render<T>(node: ReactNode, probe: string, box = "inline-size: 390px", head = ""): Promise<T> {
    await page.setContent(
      `<!doctype html><html><head><style>${SHEET}</style>${head}</head><body style="margin: 0"><div id="box" style="${box}">${renderToStaticMarkup(
        h("div", null, node),
      )}</div></body></html>`,
    );
    await page.evaluate(() => document.fonts.ready);
    return page.evaluate(probe);
  }
  const colorOf = (selector: string) => `getComputedStyle(document.querySelector('${selector}')).color`;

  const plan = (description = true) =>
    h(
      SelectorGroup,
      { "aria-label": "Plan", defaultValue: "a" },
      h(
        SelectorCard,
        { value: "a" },
        h(SelectorCardIndicator),
        h(SelectorCardContent, null, h(SelectorCardTitle, null, "Monthly"), description ? h(SelectorCardDescription, null, "Ships every 30 days") : null),
        h(SelectorCardAside, null, h(Price, null, h(PriceAmount, null, "$29"))),
      ),
    );

  it("every text in a chosen card reads --ec-selected-fg on a pinned fill, and keeps its own colour unset", async () => {
    const pinned = await render<string[]>(
      plan(),
      `[${colorOf('[data-slot="selector-card-title"]')}, ${colorOf('[data-slot="selector-card-description"]')}, ${colorOf('[data-slot="price-amount"]')}]`,
      "inline-size: 390px; --ec-selected-bg: rgb(16, 32, 42); --ec-selected-fg: rgb(255, 255, 255)",
    );
    expect(pinned).toEqual(["rgb(255, 255, 255)", "rgb(255, 255, 255)", "rgb(255, 255, 255)"]);
    const unset = await render<string[]>(plan(), `[${colorOf('[data-slot="selector-card-description"]')}, getComputedStyle(document.querySelector('#box')).getPropertyValue('--ec-ink-muted')]`);
    const probe = await render<string>(plan(), `(() => { const el = document.createElement('i'); el.style.color = 'var(--ec-ink-muted)'; document.querySelector('[data-slot="selector-card"]').append(el); return getComputedStyle(el).color; })()`);
    expect(unset[0]).toBe(probe);
  });

  it("a countdown tile follows a dark band scoped on a wrapper, not the root", async () => {
    const tile = `(() => { const el = document.createElement('i'); el.style.background = 'var(--_cui-countdown-tile)'; document.querySelector('[data-slot="countdown"]').append(el); return getComputedStyle(el).backgroundColor; })()`;
    const node = h(Countdown, { to: Date.UTC(2030, 0, 1) }, h(CountdownTime));
    const light = await render<string>(node, tile);
    const dark = await render<string>(node, tile, "inline-size: 390px; --ec-bg: rgb(12, 13, 18); --ec-ink: rgb(242, 243, 247)");
    expect(dark).not.toBe(light);
  });

  it("a Countdown with tone=\"inherit\" in an OfferCardDeadline takes the text colour it sits in", async () => {
    const node = h(
      OfferCard,
      null,
      h(OfferCardContent, null, h(OfferCardDeadline, { style: { color: "rgb(1, 2, 3)" } }, h(Countdown, { to: Date.UTC(2030, 0, 1), tone: "inherit" }, h(CountdownTime)))),
    );
    expect(await render<string>(node, colorOf('[data-slot="countdown-time"]'))).toBe("rgb(1, 2, 3)");
  });

  it("an outline Button takes the strong rule as its edge on a dark page", async () => {
    const edge = `getComputedStyle(document.querySelector('[data-slot="button"]')).borderTopColor`;
    const strong = `(() => { const el = document.createElement('i'); el.style.color = 'var(--ec-border-strong)'; document.querySelector('[data-slot="button"]').append(el); return getComputedStyle(el).color; })()`;
    const node = h(Button, { variant: "outline" }, "Details");
    const dark = "inline-size: 390px; color-scheme: dark";
    expect(await render<string>(node, edge, dark)).toBe(await render<string>(node, strong, dark));
    expect(await render<string>(node, edge)).not.toBe(await render<string>(node, strong));
  });

  it("an inactive primary Button lies flat and takes the brand's disabled pair", async () => {
    const node = h(Button, { inactive: true }, "Sold out");
    const look = `(() => { const s = getComputedStyle(document.querySelector('[data-slot="button"]')); return [s.backgroundColor, s.color, s.boxShadow]; })()`;
    const box = "inline-size: 390px; --ec-cta-shadow: 0 4px 0 black; --ec-cta-disabled-bg: rgb(228, 228, 231); --ec-cta-disabled-fg: rgb(82, 82, 91)";
    expect(await render<string[]>(node, look, box)).toEqual(["rgb(228, 228, 231)", "rgb(82, 82, 91)", "none"]);
  });

  it("Rating fills a 4.7 to seven tenths of the fifth star's shape", async () => {
    const fill = `(() => { const s = document.querySelector('[data-slot="rating-stars"]'); return document.querySelector('[data-slot="rating-stars-fill"]').getBoundingClientRect().width / s.getBoundingClientRect().width; })()`;
    const ratio = await render<number>(h(Rating, { stars: 4.7, label: "Rated 4.7 out of 5" }, "4.7"), fill);
    expect(ratio).toBeCloseTo((4 + (2.2 + 0.7 * 19.6) / 24) / 5, 2);
    expect(await render<number>(h(Rating, { stars: 5, label: "Rated 5 out of 5" }, "5"), fill)).toBeCloseTo(1, 3);
  });

  it("a Badge with an icon keeps the icon beside its label, and a short badge stays whole in a squeezed row", async () => {
    const icon = h("svg", { viewBox: "0 0 24 24", width: 12, height: 12 }, h("circle", { cx: 12, cy: 12, r: 10 }));
    const row = `(() => { const b = document.querySelector('[data-slot="badge"]'); const i = b.querySelector('svg').getBoundingClientRect(); const r = b.getBoundingClientRect(); return { oneLine: r.height < 30, side: i.right <= r.left + r.width / 2, whole: b.scrollWidth <= b.clientWidth }; })()`;
    const node = h("div", { style: { display: "flex", alignItems: "flex-start", gap: 8, width: 120 } }, h("span", null, "A long tile title that wants room"), h(Badge, null, icon, "15% OFF"));
    expect(await render(node, row)).toEqual({ oneLine: true, side: true, whole: true });
  });

  it("a Button keeps a short label on one line in a squeezed row", async () => {
    const node = h("div", { style: { display: "flex", gap: 8, width: 240 } }, h("span", null, "Mushroom Coffee, 30 servings, $18 today"), h(Button, null, "Claim 50% off"));
    const lines = `(() => { const l = document.querySelector('[data-slot="button-label"]') ?? document.querySelector('[data-slot="button"]'); return Math.round(l.getBoundingClientRect().height / parseFloat(getComputedStyle(l).lineHeight)); })()`;
    expect(await render<number>(node, lines)).toBe(1);
  });

  it("a row SelectorCard in a narrow grid tile keeps its aside beside the title", async () => {
    const tiles = h(
      SelectorGroup,
      { "aria-label": "Pack", defaultValue: "1", layout: "grid", columns: 3, collapse: false },
      ["1", "2", "3"].map((value) =>
        h(
          SelectorCard,
          { key: value, value },
          h(SelectorCardIndicator, { hidden: true }),
          h(SelectorCardContent, null, h(SelectorCardTitle, null, `${value} bag`)),
          h(SelectorCardAside, null, h(Price, { size: "sm" }, h(PriceAmount, null, "$24"))),
        ),
      ),
    );
    const beside = `(() => { const card = document.querySelector('[data-slot="selector-card"]'); const t = card.querySelector('[data-slot="selector-card-title"]').getBoundingClientRect(); const a = card.querySelector('[data-slot="selector-card-aside"]').getBoundingClientRect(); return a.top < t.bottom && a.left >= t.right - 1; })()`;
    expect(await render<boolean>(tiles, beside, "inline-size: 358px")).toBe(true);
  });

  it("a tile GiftList whose gifts lock keeps the same height when the last status goes", async () => {
    const list = (status: boolean) =>
      h(
        GiftList,
        { "aria-label": "Gifts" },
        ["Shaker", "Tumbler"].map((name) =>
          h(Gift, { key: name, unlocked: !status, render: h("div") }, h(GiftMedia, null, h("img", { alt: "", src: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", width: 300, height: 200 })), h(GiftTitle, null, name), status ? h(GiftStatus, null, "2+ bags") : null),
        ),
      );
    const height = `document.querySelector('[data-slot="gift-list"]').getBoundingClientRect().height`;
    expect(await render<number>(list(false), height)).toBe(await render<number>(list(true), height));
  });
});

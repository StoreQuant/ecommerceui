// Kit wave 5: the type, ring-width and thumb-ring roles, the selector plan pair, Tabs pill shape, segmented
// measurements, Gift list looks, Carousel slide sizing, the PromoBar clock option, the QuantityStepper that keeps its
// width and its solid look, and the payment row class.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OPTIONAL_TOKEN_NAMES } from "@ecommerceui/tokens";
import {
  Gift,
  GiftBadge,
  GiftContent,
  GiftList,
  GiftMarker,
  GiftMedia,
  GiftMore,
  GiftTitle,
  PromoBar,
  PromoBarTitle,
  QuantityStepper,
  SelectorCard,
  SelectorCardIndicator,
  SelectorGroup,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const html = (node: ReturnType<typeof h>) => renderToStaticMarkup(node);
const count = (sheet: string, text: string) => sheet.split(text).length - 1;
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
const roles = readFileSync(path.join(KIT, "../tokens/src/roles.css"), "utf8");
const generatedTokens = css("styles/tokens.css");

describe("wave 5 optional tokens", () => {
  const WAVE_5 = ["weight-ui", "font-control", "font-accent", "label-case", "selected-width", "control-thumb-border"];

  it("are the six after wave 4, each with a reader that falls back", () => {
    expect(OPTIONAL_TOKEN_NAMES.slice(38, 44)).toEqual(WAVE_5);
    const sheets = ["primitives/badge.css", "primitives/button.css", "primitives/price.css", "primitives/tabs.css", "selectors/selector.css"].map(css).join("\n") + roles;
    for (const name of WAVE_5) expect(sheets, name).toContain(`var(--ec-${name}, `);
  });

  it("unset, each reader keeps the value it had: the badge case, semibold, the 2px ring, no thumb ring", () => {
    const kit = ["primitives", "selectors", "widgets"].flatMap((layer) => ["badge", "price", "item", "selector", "gift", "offer-card", "variant-swatch", "checkbox-card"].map((name) => `${layer}/${name}.css`));
    const sheets = kit.flatMap((file) => {
      try {
        return [css(file)];
      } catch {
        return [];
      }
    });
    for (const sheet of sheets) {
      // No bare read is left behind: every read of the kit token goes through the role first.
      expect(count(sheet, "var(--cui-case-badge)")).toBe(count(sheet, "var(--ec-label-case, var(--cui-case-badge))"));
      expect(count(sheet, "var(--cui-selected-width)")).toBe(count(sheet, "var(--ec-selected-width, var(--cui-selected-width))"));
    }
    expect(css("primitives/price.css")).toContain("font: var(--ec-weight-ui, var(--cui-weight-semibold)) var(--ec-text-body)");
    expect(count(css("selectors/selector.css"), "font: var(--ec-weight-ui, var(--cui-weight-semibold)) var(--cui-selector-title-size, var(--ec-text-body))")).toBe(2);
    expect(css("primitives/badge.css")).toContain("var(--ec-font-control, var(--ec-font-ui, var(--ec-font-body)))");
    expect(css("primitives/button.css")).toContain("var(--ec-font-control, var(--ec-font-ui, var(--ec-font-display)))");
    expect(css("primitives/variant-swatch.css")).toContain("font-family: var(--ec-font-control, var(--ec-font-ui, var(--ec-font-body)));");
    expect(css("primitives/variant-select.css")).toContain("text-transform: var(--ec-label-case, var(--cui-variant-select-field-label-case));");
  });

  it(".ec-font-accent reads the accent face over the display face", () => {
    expect(block(roles, ".ec-font-accent {")).toContain("font-family: var(--ec-font-accent, var(--ec-font-display));");
  });
});

describe("selector plan pair: a bigger radio and its dot", () => {
  const sheet = css("selectors/selector.css");

  it('marks size="xl" on the indicator and sizes it from a 24px token', () => {
    const markup = html(h(SelectorGroup, { name: "plan", defaultValue: "a", "aria-label": "Plan" }, h(SelectorCard, { value: "a" }, h(SelectorCardIndicator, { size: "xl" }))));
    expect(markup).toContain('data-size="xl"');
    expect(sheet).toContain("--_card-indicator: var(--cui-selector-indicator-size-xl, 24px);");
    expect(generatedTokens).toContain("--cui-selector-indicator-size-xl: 24px;");
  });

  it("the dot is a third of the ring unless its token is set", () => {
    expect(count(sheet, "var(--cui-selector-indicator-dot, calc(var(--_card-indicator, var(--cui-indicator-size)) / 3))")).toBe(2);
    expect(generatedTokens).not.toContain("--cui-selector-indicator-dot");
  });
});

describe("segmented group: its own height and title size, a ringed thumb", () => {
  const sheet = css("selectors/selector.css");

  it("reads the two tokens before the size step, and keeps each size's value when they are unset", () => {
    expect(sheet).toContain("min-block-size: var(--cui-selector-segment-height, var(--_seg-height, var(--cui-selector-min-height)));");
    expect(sheet).toContain("font-size: var(--cui-selector-segment-font-size, var(--_seg-text, var(--ec-text-sm)));");
    expect(sheet).toContain("--_seg-text: var(--ec-text-xs);");
    expect(sheet).toContain("--_seg-height: calc(max(44px, var(--ec-space-unit) * 11) - 2 * var(--_seg-inset));");
    for (const name of ["--cui-selector-segment-height", "--cui-selector-segment-font-size"]) expect(generatedTokens).not.toContain(`${name}:`);
  });

  it("rings the thumb only when the role is set", () => {
    expect(sheet).toContain("border-color: var(--ec-control-thumb-border, transparent);");
  });
});

describe("Tabs pill shape and chip edge", () => {
  const sheet = css("primitives/tabs.css");

  it("the track's edge and corners and the thumb's corners are tokens that default to today's values", () => {
    expect(sheet).toContain("border: var(--cui-tabs-track-border, 1px solid var(--ec-border));");
    expect(sheet).toContain("border-radius: var(--cui-tabs-track-radius, var(--ec-radius-card));");
    expect(sheet).toContain("border-radius: var(--cui-tabs-thumb-radius, var(--ec-radius-input));");
  });

  it("the thumb's ring is transparent and the chosen chip's edge its fill, unless the role is set", () => {
    const ring = sheet.slice(sheet.indexOf('& [data-slot="tabs-indicator"]::after {'));
    expect(ring.slice(0, ring.indexOf("}"))).toContain("border: var(--ec-border-width) solid var(--ec-control-thumb-border, transparent);");
    const pill = sheet.slice(sheet.indexOf("inset-block: var(--cui-space-1);"));
    expect(pill.slice(0, pill.indexOf("}"))).not.toContain("border:");
    const chips = sheet.slice(sheet.indexOf('&[data-variant="chips"] {'), sheet.indexOf("/* Sizes */"));
    expect(chips).toContain("border-color: var(--ec-control-thumb-border, var(--ec-control-thumb, var(--ec-ink)));");
    expect(chips).not.toContain("--ec-control-fg");
  });
});

describe("Gift list looks", () => {
  const sheet = css("widgets/gift.css");
  const gift = (props: Record<string, unknown> = {}) => h(Gift, { render: h("div"), ...props }, h(GiftMedia), h(GiftTitle, null, "Shaker"));

  it("a gift with no unlocked prop draws as unlocked with no check or lock; a given one keeps its state", () => {
    const plain = html(h(GiftList, { "aria-label": "Gifts" }, gift()));
    expect(plain).toContain("data-unlocked");
    expect(plain).not.toContain('data-slot="gift-state"');
    expect(html(h(GiftList, { "aria-label": "Gifts" }, gift({ unlocked: true })))).toContain('data-slot="gift-state"');
    expect(html(h(GiftList, { "aria-label": "Gifts" }, gift({ unlocked: false })))).toContain('data-state="locked"');
  });

  it("tileWidth, size and square tiles are marked on the list and left off by default", () => {
    const strip = html(h(GiftList, { "aria-label": "Gifts", tileWidth: "76px", size: "sm", media: "square" }, gift()));
    expect(strip).toContain('data-tiles="fixed"');
    expect(strip).toContain('data-size="sm"');
    expect(strip).toContain('data-media="square"');
    expect(strip).toContain("--cui-gift-tile-width:76px");
    const usual = html(h(GiftList, { "aria-label": "Gifts" }, gift({ unlocked: true })));
    for (const attribute of ["data-tiles", "data-size", "data-media", "--cui-gift-tile-width"]) expect(usual).not.toContain(attribute);
    expect(sheet).toContain("grid-template-columns: repeat(auto-fill, var(--cui-gift-tile-width, var(--cui-gift-tile-min-width)));");
  });

  it("renders the marker, the stacked content, the plain badge and a more tile that spans rows", () => {
    const row = html(
      h(
        GiftList,
        { variant: "list", "aria-label": "Gifts" },
        h(Gift, { render: h("div") }, h(GiftMarker, null, "+"), h(GiftContent, null, h(GiftTitle, null, "Jar")), h(GiftBadge, { variant: "plain" }, "Free")),
        h(GiftMore, { spanRows: true }, "8 more"),
      ),
    );
    expect(row).toContain('data-slot="gift-marker"');
    expect(row).toContain('data-slot="gift-content"');
    expect(row).toContain('data-variant="plain"');
    expect(row).toContain("data-span-rows");
    expect(sheet).toContain('&[data-variant="plain"] [data-slot="gift-badge-label"] {');
    expect(sheet).toContain('& [data-slot="gift-more"][data-span-rows] > [data-slot="gift-more-label"] {');
  });
});

describe("Carousel slide sizing, gap and thumbs", () => {
  const sheet = css("primitives/carousel.css");

  it("the root spaces its rows only, so a grid layout on it keeps its own column gap", () => {
    const root = block(sheet, '[data-slot="carousel"] {');
    expect(root).toContain("row-gap: var(--cui-space-3);");
    expect(root).not.toMatch(/^\s*gap:/m);
  });

  it("the current slide takes its own width when the token is set, and the inline bleed is 0px by default", () => {
    expect(sheet).toContain("flex-basis: var(--cui-carousel-active-slide, var(--_car-slide));");
    expect(sheet).toContain("margin-inline: calc(var(--cui-carousel-bleed-inline) * -1);");
    expect(sheet).toContain("padding-inline: calc(var(--_car-inset) + var(--cui-carousel-bleed-inline));");
    expect(generatedTokens).toContain("--cui-carousel-bleed-inline: 0px;");
    expect(generatedTokens).not.toContain("--cui-carousel-active-slide");
  });

  it("the controls' fill follows the ground where they sit, so a scoped band repaints them", () => {
    expect(count(sheet, "background: var(--cui-carousel-control, color-mix(in oklab, var(--ec-bg) 92%, transparent));")).toBe(3);
    expect(generatedTokens).not.toContain("--cui-carousel-control:");
  });

  it("a thumbnail keeps its clipped box; the rail gives it room above and below and hands it presses within 44px", () => {
    const thumb = block(sheet, '\n    [data-slot="carousel-thumb"] {');
    expect(thumb).toContain("overflow: hidden;");
    expect(thumb).not.toContain("&::before");
    const rail = block(sheet, '[data-slot="carousel-thumbs"] {');
    expect(rail).toContain("margin-block: calc(var(--_car-thumb-bleed) * -1);");
    expect(rail).toContain("padding-block: var(--_car-thumb-bleed);");
    // The room is 0px unless the rail measures thumbnails under 44px, so a rail of larger ones is drawn as before.
    expect(rail).toContain("--_car-thumb-bleed: var(--_cui-carousel-thumb-room, 0px);");
    const source = readFileSync(path.join(KIT, "src/primitives/carousel.tsx"), "utf8");
    expect(source).toContain("const room = height ? Math.max(0, Math.ceil((44 - height) / 2)) : 0;");
    expect(source).toContain("const reach = 22 * scaleOf(event.currentTarget);");
  });

  it("the wide slide is the one the row rests on, copies included, and current stays the slide on screen", () => {
    const source = readFileSync(path.join(KIT, "src/primitives/carousel.tsx"), "utf8");
    expect(source).toContain('data-current={!clone && c.index === index ? "" : undefined}');
    expect(source).toContain('data-active={c.active === index ? "" : undefined}');
    expect(block(sheet, "&[data-active] {")).toContain("flex-basis: var(--cui-carousel-active-slide, var(--_car-slide));");
    // The row is put back on the resting slide only when the token is set: any other row rests where it stopped.
    expect(source).toContain('getComputedStyle(track).getPropertyValue("--cui-carousel-active-slide").trim()) scrollTo(index, { behavior: "instant" });');
  });
});

describe("PromoBar clock placement", () => {
  it('countdown="inline" is marked and exempt from the narrow bar\'s own-row rule; the default is not marked', () => {
    expect(html(h(PromoBar, { countdown: "inline" }, h(PromoBarTitle, null, "Sale")))).toContain('data-countdown="inline"');
    expect(html(h(PromoBar, null, h(PromoBarTitle, null, "Sale")))).not.toContain("data-countdown");
    expect(css("widgets/promo-bar.css")).toContain('[data-slot="promo-bar"]:not([data-countdown="inline"]):has([data-slot="countdown-clock"]) > [data-slot="countdown"] {');
  });
});

describe("QuantityStepper: expand keeps its width, and the solid look", () => {
  const sheet = css("primitives/quantity-stepper.css");
  const expand = block(sheet, '&[data-variant="expand"] {');

  it("closed, the expand variant stacks the + over a hidden stepper that still holds its width", () => {
    expect(expand).toContain("display: inline-grid;");
    expect(expand).toContain("grid-area: 1 / 1;");
    expect(block(expand, '&[data-collapsed] > [data-slot="quantity-stepper-group"] {')).toContain("visibility: hidden;");
    expect(block(expand, '& > [data-slot="quantity-stepper-open"] {')).toContain("justify-self: end;");
    // The stepper is never taken out of layout: only the + is, once it is open.
    expect(expand).not.toMatch(/data-collapsed\] > \[data-slot="quantity-stepper-group"\][^{]*\{\s*display: none/);
    expect(expand).toContain('&:not([data-collapsed]) > [data-slot="quantity-stepper-open"] {');
  });

  it("a centred grid tile keeps its closed + in the middle, where it was", () => {
    expect(css("primitives/item.css")).toContain('& > [data-slot="quantity-stepper"][data-variant="expand"] > [data-slot="quantity-stepper-open"] {\n          justify-self: center;');
  });

  it("the closed stepper's empty room lets presses through to the row; only the + takes them", () => {
    expect(block(expand, "&[data-collapsed] {")).toContain("pointer-events: none;");
    expect(block(expand, '&[data-collapsed]:not([data-closing]) > [data-slot="quantity-stepper-open"] {')).toContain("pointer-events: auto;");
  });

  it('look="solid" is marked on the root and left off for the frame', () => {
    expect(html(h(QuantityStepper, { label: "Mango", look: "solid" }))).toContain('data-look="solid"');
    expect(html(h(QuantityStepper, { label: "Mango" }))).not.toContain("data-look");
    expect(html(h(QuantityStepper, { label: "Mango", variant: "expand", look: "solid" }))).toContain('data-slot="quantity-stepper-open"');
  });

  it("solid: no frame, buttons the frame's size in the CTA colours, a gap token and a count width token", () => {
    const solid = block(sheet, '[data-slot="quantity-stepper"][data-look="solid"] {');
    expect(solid).toContain("--_qty-size: var(--_qty-frame);");
    expect(solid).toContain("gap: var(--cui-quantity-stepper-gap, var(--cui-space-1));");
    expect(solid).toContain("border: 0;");
    expect(solid).toContain("background: var(--ec-cta-fill, var(--ec-cta-bg));");
    expect(solid).toContain("color: var(--ec-cta-fg);");
    expect(solid).toContain("background: var(--ec-cta-fill-hover, var(--ec-cta-hover));");
    expect(solid).toContain("var(--cui-quantity-stepper-count-width, calc(2ch + var(--cui-space-3)))");
    // The number never goes under its digits, whatever the token says.
    expect(solid).toContain("calc(var(--_cui-quantity-digits, 2) * 1ch + var(--cui-space-2))");
  });

  it("the frame look is untouched: its gap, padding and border are as they were", () => {
    const frame = block(sheet, '\n    [data-slot="quantity-stepper-group"] {');
    expect(frame).toContain("gap: var(--cui-space-0-5);");
    expect(frame).toContain("padding: var(--cui-space-0-5);");
    expect(frame).toContain("border: var(--ec-border-width) solid var(--ec-border);");
    for (const name of ["--cui-quantity-stepper-gap", "--cui-quantity-stepper-count-width"]) expect(generatedTokens).not.toContain(`${name}:`);
  });
});

describe("the payment row role class", () => {
  it("lays out equal mark slots and paints nothing of its own", () => {
    expect(block(roles, ".ec-payments {")).toContain("flex-wrap: wrap;");
    const slot = block(roles, ".ec-payments > * {");
    expect(slot).toContain("block-size: calc(var(--ec-space-unit) * 6);");
    expect(slot).toContain("aspect-ratio: 19 / 12;");
    expect(roles).not.toMatch(/\.ec-payments[^{]*\{[^}]*(background|color):/);
  });
});

describe("a pinned selected fill brings its text colour", () => {
  it("swatch outline, item and the selected card read --ec-selected-fg beside --ec-selected-bg", () => {
    const pair = "color: var(--ec-selected-fg, var(--ec-ink));";
    expect(block(css("primitives/variant-swatch.css"), "/* Outline variant */")).toContain(pair);
    expect(block(css("primitives/item.css"), "&[data-selected] {")).toContain(pair);
    expect(block(roles, ".ec-card-featured {")).toContain(pair);
  });
});

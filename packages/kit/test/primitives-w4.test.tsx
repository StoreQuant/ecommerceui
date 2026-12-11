// Kit wave 4: Button tone="alt" and shadow scope, the buy fill tokens, Badge brand/accent/info pairs, Accordion icon size and turn, the
// shared control role on Tabs and the segmented group, selector tile sizing, OfferCard looks, the PromoBar clock and
// the PromoBar01 section's promo roles.
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OPTIONAL_TOKEN_NAMES } from "@ecommerceui/tokens";
import { checkGradientReads } from "../../../scripts/lint-theme.mjs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  OfferCard,
  OfferCardMedia,
  OfferCardRibbon,
  SelectorCard,
  SelectorGroup,
} from "../src/index";
import { PromoBar01 } from "../src/sections/announcement/promo-bar-01";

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
const generatedTokens = css("styles/tokens.css");

describe("wave 4 optional tokens", () => {
  it("every one has a kit reader that falls back to a core token", () => {
    const sheets = ["primitives/button.css", "primitives/badge.css", "primitives/tabs.css", "selectors/selector.css", "widgets/offer-card.css"].map(css).join("\n");
    for (const name of OPTIONAL_TOKEN_NAMES.slice(24, 38)) expect(sheets, name).toContain(`var(--ec-${name}, `);
    expect(OPTIONAL_TOKEN_NAMES.slice(24, 38)).toHaveLength(14);
  });
});

describe("Button tone=alt and the CTA shadow scope", () => {
  const sheet = css("primitives/button.css");

  it("marks the tone and fills the primary with the alt pair, the buy pair when unset", () => {
    expect(html(h(Button, { tone: "alt" }, "Buy once"))).toContain('data-tone="alt"');
    const alt = block(sheet, '&[data-tone="alt"][data-variant="primary"] {');
    expect(alt).toContain("--_btn-alt: var(--ec-cta-alt-bg, var(--ec-cta-fill, var(--ec-cta-bg)));");
    // A tone sets the primary's --_tone-* only (button.css paints them), so it can change at a breakpoint.
    expect(alt).toContain("--_tone-bg: var(--_btn-alt);");
    expect(alt).toContain("--_tone-fg: var(--ec-cta-alt-fg, var(--ec-cta-fg));");
    expect(alt).toContain("--_tone-hover: var(--ec-cta-alt-hover, linear-gradient(color-mix(in oklab, currentColor 12%, transparent) 0 0) border-box, var(--_btn-alt));");
  });

  it("gives the inverse primary the alt pair when a brand sets one, the dark-band roles when not", () => {
    const inverse = block(sheet, '&[data-tone="inverse"] {');
    expect(inverse).toContain("--_tone-bg: var(--ec-cta-alt-bg, var(--ec-on-dark));");
    expect(inverse).toContain("--_tone-fg: var(--ec-cta-alt-fg, var(--ec-dark-surface));");
  });

  it("only the primary reads the scoped shadow; secondary and outline keep --ec-cta-shadow", () => {
    expect(sheet.split("--ec-cta-primary-shadow").length - 1).toBe(1);
    expect(block(sheet, '&[data-variant="primary"] {')).toContain("box-shadow: var(--ec-cta-primary-shadow, var(--ec-cta-shadow, none));");
    expect(sheet.split("box-shadow: var(--ec-cta-shadow, none);").length - 1).toBe(2);
  });
});

describe("the buy fill: --ec-cta-bg stays a colour, a gradient goes out as --ec-cta-fill", () => {
  const FILL = "var(--ec-cta-fill, var(--ec-cta-bg))";
  const FILL_HOVER = "var(--ec-cta-fill-hover, var(--ec-cta-hover))";
  const roles = readFileSync(path.join(KIT, "../tokens/src/roles.css"), "utf8");

  it("the primary Button, the stepper's add button and the .ec-btn role paint the fill tokens", () => {
    const primary = block(css("primitives/button.css"), '&[data-variant="primary"] {');
    expect(primary).toContain(`--_tone-bg: ${FILL};`);
    expect(primary).toContain("background: var(--_tone-bg) border-box;");
    expect(primary).toContain(`--_tone-hover: ${FILL_HOVER};`);
    const stepper = css("primitives/quantity-stepper.css");
    expect(stepper.split(`background: ${FILL};`).length - 1).toBe(3);
    expect(stepper.split(`background: ${FILL_HOVER};`).length - 1).toBe(5);
    expect(block(roles, ".ec-btn {")).toContain(`background: ${FILL};`);
    expect(block(roles, ".ec-btn:hover {")).toContain(`background: ${FILL_HOVER};`);
  });

  it("every kit background that paints the buy colour reads it as the fallback of its fill token", () => {
    const sheets = [roles, ...globSync("{primitives,selectors,widgets,sections,templates,html}/**/*.css", { cwd: path.join(KIT, "src") }).map(css)];
    let fills = 0;
    for (const sheet of sheets) {
      for (const [declaration, property, , token] of sheet.matchAll(/([\w-]+):([^;{}]*)var\(--ec-cta-(bg|hover)\)[^;{}]*;/g)) {
        // A text colour, or the ledge under a button (a shadow colour, never a gradient), reads the solid colour.
        if (property === "color" || property === "--_tone-ledge") continue;
        expect(["background", "--_btn-hover", "--_btn-alt", "--_tone-bg", "--_tone-hover"], declaration).toContain(property);
        expect(declaration, declaration).toContain(token === "bg" ? FILL : FILL_HOVER);
        fills++;
      }
    }
    // 13, plus the 768px default and alt tones of `tone={{ base, md }}` (wave 7).
    // + TextField's solid action and its hover (wave 9).
    expect(fills).toBe(18);
    // Sections and templates paint their own buy buttons with classes.
    const classes = globSync("**/*.tsx", { cwd: path.join(KIT, "src") }).map(css).join("\n");
    expect(classes).not.toMatch(/bg-\[var\(--ec-cta-/);
    expect(classes.split("[background:var(--ec-cta-fill,var(--ec-cta-bg))]").length - 1).toBe(26);
    expect(classes.split("hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]").length - 1).toBe(25);
  });

  it("lint:theme fails a colour reader of a gradient token", () => {
    const fails = (rel: string, source: string, read: string) =>
      expect(checkGradientReads(rel, source), source).toEqual([expect.stringContaining(`may hold a gradient, so only a background may read it (read as "${read}")`)]);
    fails("x.css", `.a { color: ${FILL}; }`, "color");
    fails("x.css", ".a { border-color: var(--ec-cta-fill-hover, var(--ec-cta-hover)); }", "border-color");
    fails("x.css", ".a { background-color: var(--ec-promo-bg, var(--ec-dark-surface)); }", "background-color");
    fails("x.css", `.a { background: color-mix(in oklab, var(--ec-cta-fill, var(--ec-ink)) 80%, transparent); }`, "background");
    fails("x.css", ".a { --_fill: var(--ec-promo-bg, var(--ec-ink)); background: var(--_fill); border-color: var(--_fill); }", "--_fill");
    fails("x.tsx", '<a className="bg-[var(--ec-cta-fill,var(--ec-ink))]" />', "background-color");
    fails("x.tsx", '<a className="text-[var(--ec-promo-bg,var(--ec-ink))]" />', "a colour");
  });

  it("lint:theme fails a background that reads the solid buy colour past its fill token, and passes the rest", () => {
    const skips = (rel: string, source: string, token: string) =>
      expect(checkGradientReads(rel, source), source).toEqual([expect.stringContaining(`a background reads --ec-${token} directly`)]);
    skips("x.css", ".a { background: var(--ec-cta-bg); }", "cta-bg");
    skips("x.css", ".a { background: var(--ec-cta-fill-hover, var(--ec-cta-bg)); }", "cta-bg");
    skips("x.css", ".a { --_h: var(--ec-cta-hover); } .a:hover { background: var(--_h) border-box; }", "cta-hover");
    skips("x.tsx", '<a className="hover:bg-[var(--ec-cta-hover)]" />', "cta-hover");
    for (const [rel, source] of [
      ["x.css", `.a { background: ${FILL} border-box; } .a:hover { background: ${FILL_HOVER}; }`],
      ["x.css", `.a { --_alt: var(--ec-cta-alt-bg, ${FILL}); --_h: linear-gradient(var(--ec-ink) 0 0), var(--_alt); background: var(--_h); }`],
      ["x.css", ".a { color: var(--ec-cta-bg); border-color: var(--ec-cta-hover); }"],
      ["x.css", ".a { background: color-mix(in oklab, var(--ec-cta-bg) 12%, var(--ec-bg)); }"],
      ["x.tsx", '<a className="[background:var(--ec-cta-fill,var(--ec-cta-bg))] hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] text-[var(--ec-cta-bg)]" />'],
    ]) {
      expect(checkGradientReads(rel, source), source).toEqual([]);
    }
  });
});

describe("Badge brand, accent and info", () => {
  const sheet = css("primitives/badge.css");

  it("renders the brand variant on the brand pair", () => {
    expect(html(h(Badge, { variant: "brand" }, "Bestseller"))).toContain('data-variant="brand"');
    expect(sheet).toMatch(/&\[data-variant="brand"\] \{\s*background: var\(--ec-brand\);\s*color: var\(--ec-brand-fg\);/);
  });

  it("accent and info read a pair of their own, with today's colors as the fallback", () => {
    expect(sheet).toMatch(/&\[data-variant="accent"\] \{\s*background: var\(--ec-badge-accent-bg, var\(--ec-selected-border\)\);\s*color: var\(--ec-badge-accent-fg, var\(--ec-selected-border-fg, var\(--ec-brand-fg\)\)\);/);
    expect(sheet).toMatch(/&\[data-variant="info"\] \{\s*background: var\(--ec-info-bg, var\(--ec-brand-subtle\)\);\s*color: var\(--ec-info-fg, var\(--ec-brand-ink\)\);/);
  });
});

describe("Accordion icon size, color and turn", () => {
  const item = (props: object) =>
    html(h(Accordion, null, h(AccordionItem, { value: "a" }, h(AccordionTrigger, props, "Question"), h(AccordionContent, null, "Answer"))));

  it("leaves data-size off at md and marks sm, lg and a custom icon's turn", () => {
    expect(item({})).not.toMatch(/data-size|data-turn/);
    expect(item({ icon: "plus", iconSize: "lg" })).toMatch(/data-slot="accordion-icon"[^>]*data-icon="plus"[^>]*data-size="lg"/);
    expect(item({ icon: h("i"), iconSize: "sm", iconTurn: 45 })).toMatch(/data-slot="accordion-icon"[^>]*data-icon="custom"[^>]*data-size="sm"[^>]*data-turn="45"/);
    // The chevron and the plus turn by themselves.
    expect(item({ icon: "plus", iconTurn: 45 })).not.toContain("data-turn");
  });

  it("sizes the mark from the token (16px, today's glyph) and colors it from a local token", () => {
    const sheet = css("primitives/accordion.css");
    const icon = block(sheet, '    [data-slot="accordion-icon"] {');
    expect(icon).toContain("--_acc-icon: var(--cui-accordion-icon-size);");
    expect(icon).toContain("inline-size: calc(var(--_acc-icon) + 4px);");
    expect(icon).toContain("color: var(--cui-accordion-icon-color, var(--ec-ink-muted));");
    expect(icon).toMatch(/&\[data-size="sm"\] \{\s*--_acc-icon: calc\(var\(--cui-accordion-icon-size\) \* 0\.75\);/);
    expect(icon).toMatch(/&\[data-size="lg"\] \{\s*--_acc-icon: calc\(var\(--cui-accordion-icon-size\) \* 1\.5\);/);
    expect(icon).toMatch(/& svg \{\s*inline-size: var\(--_acc-icon\);\s*block-size: var\(--_acc-icon\);/);
    expect(sheet).toMatch(/&\[data-turn="45"\] \{\s*transform: rotate\(45deg\);/);
    expect(sheet).toMatch(/&\[data-turn="180"\] \{\s*transform: rotate\(180deg\);/);
    expect(generatedTokens).toContain("--cui-accordion-icon-size: 16px;");
  });
});

describe("the control role: pills and chips tabs, segmented group", () => {
  it("pills read the track, labels and thumb; chips the thumb pair; each with today's color as fallback", () => {
    const sheet = css("primitives/tabs.css");
    const pills = block(sheet, '&[data-variant="pills"] {');
    expect(pills).toContain("background: var(--ec-control-track, var(--ec-surface));");
    expect(pills).toMatch(/& \[data-slot="tabs-trigger"\] \{\s*color: var\(--ec-control-fg, var\(--ec-ink-muted\)\);/);
    expect(pills).toMatch(/& \[data-slot="tabs-trigger"\]:hover \{\s*color: var\(--ec-control-fg, var\(--ec-ink\)\);/);
    expect(pills).toMatch(/:is\(\[data-active\], \[data-selected\]\) \{\s*color: var\(--ec-control-thumb-fg, var\(--ec-ink\)\);/);
    expect(pills).toContain("background: var(--ec-control-thumb, var(--ec-bg));");
    expect(pills).toContain("box-shadow: var(--ec-control-thumb-shadow, var(--ec-shadow-sm));");
    const chips = block(sheet, '&[data-variant="chips"] {');
    expect(chips).toContain("border-color: var(--ec-control-thumb-border, var(--ec-control-thumb, var(--ec-ink)));");
    expect(chips).not.toContain("--ec-control-track");
    // The underline variant keeps its own line.
    expect(block(sheet, '&[data-variant="underline"] {')).not.toContain("--ec-control-");
  });

  it("the segmented group reads the same five tokens over the chosen look", () => {
    const sheet = css("selectors/selector.css");
    const segmented = block(sheet, '[data-slot="selector-group"][data-layout="segmented"] {');
    expect(segmented).toContain("background: var(--ec-control-track, var(--ec-surface));");
    expect(segmented).toContain("color: var(--ec-control-fg, var(--ec-ink-muted));");
    expect(segmented).toContain("background: var(--ec-control-thumb, var(--ec-selected-bg));");
    expect(segmented).toContain("box-shadow: var(--ec-control-thumb-shadow, var(--ec-selected-shadow, var(--ec-shadow-sm)));");
    expect(segmented).toContain("color: var(--ec-control-fg, var(--ec-ink));");
  });
});

describe("segmented size and track tokens", () => {
  const group = (props: object) => html(h(SelectorGroup, { "aria-label": "Mode", name: "mode", defaultValue: "a", ...props }, h(SelectorCard, { value: "a" }, "A")));

  it("marks sm and lg on a segmented group only", () => {
    expect(group({ layout: "segmented", size: "lg" })).toMatch(/data-layout="segmented"[^>]*data-size="lg"/);
    expect(group({ layout: "segmented", size: "md" })).not.toMatch(/data-slot="selector-group"[^>]*data-size/);
    expect(group({ layout: "list", size: "lg" })).not.toMatch(/data-slot="selector-group"[^>]*data-size/);
  });

  it("draws the edge and inset from tokens whose defaults are today's values", () => {
    const segmented = block(css("selectors/selector.css"), '[data-slot="selector-group"][data-layout="segmented"] {');
    expect(segmented).toContain("--_seg-inset: var(--cui-selector-segment-inset);");
    expect(segmented).toContain("border: var(--cui-selector-segment-border);");
    expect(segmented).toMatch(/&\[data-size="sm"\] > \[data-slot="selector-card"\] \{\s*--_card-py: var\(--cui-space-1-5\);/);
    expect(segmented).toMatch(/&\[data-size="lg"\] > \[data-slot="selector-card"\] \{[^}]*--_seg-height: calc\(max\(44px, var\(--ec-space-unit\) \* 11\) - 2 \* var\(--_seg-inset\)\);/);
    expect(generatedTokens).toContain("--cui-selector-segment-inset: var(--cui-space-1);");
    expect(generatedTokens).toContain("--cui-selector-segment-border: none;");
  });
});

describe("selector tile sizing", () => {
  const group = (props: object) => html(h(SelectorGroup, { "aria-label": "Supply", name: "supply", defaultValue: "a", ...props }, h(SelectorCard, { value: "a" }, "A")));
  const sheet = css("selectors/selector.css");

  it("collapse={false} holds the columns of a grid; the default still collapses", () => {
    expect(group({ layout: "grid", columns: 3, collapse: false })).toMatch(/data-columns="3"[^>]*data-collapse="false"/);
    expect(group({ layout: "grid", columns: 3 })).not.toContain("data-collapse");
    expect(group({ layout: "list", collapse: false })).not.toContain("data-collapse");
    expect(sheet).toMatch(/&\[data-collapse="false"\] \{\s*--_sel-col-floor: 0px;/);
    expect(sheet).toContain('&:not([data-collapse="false"]):has(> [data-slot="selector-card"] > :is([data-slot="selector-card-extra"]');
    expect(sheet).toContain("--_sel-col-floor: var(--cui-selector-column-min-width);");
  });

  it("--cui-selector-min-height (0px) reaches a card and, through a strut, the rows a grid's cards share", () => {
    expect(generatedTokens).toContain("--cui-selector-min-height: 0px;");
    expect(block(sheet, '    [data-slot="selector-card"] {')).toContain("min-block-size: var(--cui-selector-min-height);");
    const subgrid = block(sheet, "@supports (grid-template-rows: subgrid) {");
    expect(subgrid).toContain("--_sel-row: minmax(min-content, 0px);");
    expect(subgrid).toMatch(/grid-auto-rows: (var\(--_sel-row\) ){8}auto var\(--_sel-row\);/);
    expect(subgrid).toMatch(/&::before \{\s*content: "";\s*grid-area: 1 \/ 2 \/ -1 \/ 3;\s*inline-size: 0;\s*min-block-size: calc\(var\(--cui-selector-min-height\) - /);
  });
});

describe("OfferCard looks", () => {
  const sheet = css("widgets/offer-card.css");

  it("marks the shot's side, the split and the tone, on a split card only where they apply", () => {
    const split = html(h(OfferCard, { layout: "split", mediaSide: "end", split: "5:4", tone: "ink" }));
    expect(split).toMatch(/data-media-side="end"[^>]*data-split="5:4"[^>]*data-tone="ink"/);
    const stacked = html(h(OfferCard, { mediaSide: "end", split: "5:4" }));
    expect(stacked).not.toMatch(/data-media-side|data-split|data-tone/);
    expect(html(h(OfferCard, { layout: "split", split: "1:1" }))).not.toContain("data-split");
  });

  it("runs the row backwards for the side, gives the shot 4/9 at 5:4 and inks the perk and guarantee", () => {
    expect(sheet).toMatch(/\[data-media-side="end"\]:has\(> \[data-slot="offer-card-media"\] ~ \[data-slot="offer-card-content"\]\), \[data-media-side="start"\]:has\(> \[data-slot="offer-card-content"\] ~ \[data-slot="offer-card-media"\]\)\) \{\s*flex-direction: row-reverse;/);
    expect(sheet).toMatch(/&\[data-split="5:4"\] \[data-slot="offer-card-media"\] \{\s*flex-grow: 0;\s*flex-basis: max\(var\(--_oc-basis\), 400% \/ 9\);/);
    expect(sheet).toMatch(/&\[data-tone="ink"\] :is\(\[data-slot="offer-card-perk"\], \[data-slot="offer-card-guarantee"\]\) \{\s*color: var\(--ec-ink\);/);
  });

  it("takes a ratio per layout and keeps a single ratio as it was", () => {
    expect(html(h(OfferCardMedia, { ratio: "4:5" }))).toMatch(/data-ratio="portrait"/);
    const both = html(h(OfferCardMedia, { ratio: { stacked: "1:1", split: "4:5" } }));
    expect(both).toMatch(/data-ratio-stacked="square"[^>]*data-ratio-split="portrait"/);
    expect(both).not.toMatch(/data-ratio="/);
    expect(sheet).toMatch(/&\[data-ratio-split="portrait"\] \{\s*--_oc-ratio-split: calc\(5 \/ 4\);/);
    expect(sheet).toContain("--_oc-shape: calc(clamp(0px, calc(var(--_oc-wide) * -1), 100% * var(--_oc-ratio)) + clamp(0px, var(--_oc-wide), 100% * var(--_oc-ratio-split)));");
  });

  it("the xl ribbon, the accent pair and the card's own tokens, each defaulting to today's value", () => {
    expect(html(h(OfferCardRibbon, { size: "xl" }, "Reader offer"))).toContain('data-size="xl"');
    const ribbon = block(sheet, '    [data-slot="offer-card-ribbon"] {');
    expect(ribbon).toMatch(/&\[data-size="xl"\] \{[^}]*font-size: var\(--cui-offer-card-ribbon-font-size, var\(--ec-text-lead\)\);/);
    expect(ribbon).toContain("border-radius: var(--cui-offer-card-ribbon-radius, var(--ec-radius-badge));");
    expect(ribbon).toContain("background: var(--ec-badge-accent-bg, var(--ec-selected-border));");
    expect(ribbon).toContain("font: var(--cui-offer-card-ribbon-weight) ");
    expect(generatedTokens).toContain("--cui-offer-card-ribbon-weight: var(--cui-weight-semibold);");
    expect(sheet).toContain("border-radius: var(--cui-offer-card-radius, var(--ec-radius-card));");
    expect(sheet).toContain("font-weight: var(--cui-offer-card-title-weight, var(--ec-weight-display));");
  });
});

describe("PromoBar clock and the PromoBar01 section", () => {
  it("a clock inherits the bar's text color instead of being handed it, so a box of its own keeps its color", () => {
    const bar = block(css("widgets/promo-bar.css"), '    [data-slot="promo-bar"] {');
    const clock = block(bar, '&[data-slot] [data-slot="countdown"] {');
    expect(clock).toContain("--_cui-countdown-figure: currentColor;");
    expect(clock).toContain("color: inherit;");
    expect(clock).not.toContain("--_bar-fg");
    // The bar itself still sets that color, so a clock straight in the bar reads as before.
    expect(bar).toContain("color: var(--_bar-fg);");
  });

  it("the section paints from the promo roles, on its dark band when they are unset", () => {
    const markup = html(h(PromoBar01));
    expect(markup).toContain("[background:var(--ec-promo-bg,var(--ec-dark-surface))]");
    expect(markup).toContain("[--_fg:var(--ec-promo-fg,var(--ec-on-dark))]");
    expect(markup).toContain("text-[var(--ec-promo-title,var(--_fg))]");
    expect(markup).not.toContain("ec-band-dark");
  });
});

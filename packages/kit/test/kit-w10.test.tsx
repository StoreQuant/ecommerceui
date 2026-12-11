// Kit wave 10: the TextField input fills its box, a full-width ItemGroup rule, the corner bar's offset token, a narrow
// always-content bar keeps its button width; then TextField looks, type roles, selector tile sizing, countdown looks,
// CTA inputs, the accordion plus-minus mark and rules, and selector chosen looks.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Countdown,
  CountdownClock,
  SelectorCard,
  SelectorGroup,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const html = (node: ReturnType<typeof h>) => renderToStaticMarkup(node);

describe("bug 1: the TextField input fills its box", () => {
  const sheet = css("primitives/text-field.css");
  it("draws the input the box's full height inside its edge, so a 48px box gives a 46px input, not 38px", () => {
    expect(sheet).toContain("--_tf-input: calc(var(--cui-text-field-height) - var(--_tf-edge) * 2);");
    expect(sheet).toMatch(/\[data-slot="text-field-input"\] \{[^}]*block-size: var\(--_tf-input\);\s*margin-block: calc\(var\(--cui-text-field-padding\) \* -1\);/);
  });
  it("gives a box under 44px an invisible 44px press area on its rim", () => {
    expect(sheet).toMatch(
      /A box under 44px answers a 44px press on its rim, which focuses the input\. \*\/\s*&::before \{\s*content: "";\s*position: absolute;\s*inset-block: min\(0px, calc\(\(100% - 44px\) \/ 2\)\);/,
    );
    expect(css("primitives/text-field.tsx")).toContain('querySelector<HTMLInputElement>(\'[data-slot="text-field-input"]\')?.focus()');
  });
});

describe("bug 2: ItemGroup divided draws the full border width", () => {
  it("rules rows with --ec-border-width, not half of it", () => {
    const sheet = css("primitives/item.css");
    expect(sheet).toContain("border-block-start: var(--ec-border-width) solid var(--ec-rule, var(--ec-border));");
    expect(sheet).not.toContain("border-block-start: calc(var(--ec-border-width) / 2) solid var(--ec-rule");
  });
});

describe("bug 3: the corner bar's offset is a token", () => {
  it("sits --cui-sticky-buy-bar-corner-offset off the bottom and the side, 16px by default", () => {
    const sheet = css("widgets/sticky-buy-bar.css");
    expect(sheet).toContain("margin-block-end: max(var(--cui-sticky-buy-bar-corner-offset), env(safe-area-inset-bottom));");
    expect(sheet).toContain("margin-inline: var(--cui-sticky-buy-bar-corner-offset) auto;");
    expect(sheet).not.toContain("margin-block-end: max(var(--cui-space-4), env(safe-area-inset-bottom));");
    expect(css("widgets/sticky-buy-bar.tokens.ts")).toMatch(/"sticky-buy-bar-corner-offset": \{\s*value: "var\(--cui-space-4\)"/);
  });
});

describe("bug 4: a narrow always-content bar keeps its button width", () => {
  it("floors the action at the button column's least width on a narrow bar; a wide bar keeps the action width", () => {
    const sheet = css("widgets/sticky-buy-bar.css");
    expect(sheet).toContain(
      "min-inline-size: clamp(min(var(--cui-sticky-buy-bar-action-min-width), 100cqi - var(--cui-space-8)), (100cqi - var(--cui-sticky-buy-bar-narrow-below)) * 999, var(--cui-sticky-buy-bar-action-width));",
    );
  });
});

describe("text-input-field: TextField looks", () => {
  const sheet = css("primitives/text-field.css");
  it("reads each look token with today's value as the fallback", () => {
    for (const read of [
      "border: var(--_tf-edge) solid var(--cui-text-field-border, var(--ec-border-strong));",
      "--_tf-edge: var(--cui-text-field-edge-width, var(--ec-border-width));",
      "padding-inline-start: var(--cui-text-field-inset);",
      "color: var(--cui-text-field-placeholder, var(--ec-ink-muted));",
      "letter-spacing: var(--cui-text-field-letter-spacing, normal);",
      "text-transform: var(--cui-text-field-text-transform, none);",
      "color: var(--cui-text-field-icon-color, var(--ec-ink-muted));",
      "color: var(--cui-text-field-label-color, var(--ec-ink));",
      "background: var(--cui-text-field-edge-image, none) border-box;",
    ])
      expect(sheet).toContain(read);
    expect(sheet).toMatch(/font: var\(--cui-weight-normal\) var\(--cui-text-field-font-size, max\(16px, var\(--ec-text-sm\)\)\) \/ var\(--cui-space-6\)\s*var\(--cui-text-field-font-family, var\(--ec-font-body\)\);/);
    expect(sheet.split("inline-size: var(--cui-text-field-icon-size);").length - 1).toBe(2);
  });
  it("keeps an input under 16px at 16px on iOS, so focus never zooms the page", () => {
    expect(sheet).toMatch(/@supports \(-webkit-touch-callout: none\) \{\s*font-size: max\(16px, var\(--cui-text-field-font-size, var\(--ec-text-sm\)\)\);/);
  });
  it("gives the inset and icon size today's 16px and 20px", () => {
    const tokens = css("primitives/text-field.tokens.ts");
    expect(tokens).toMatch(/"text-field-inset": \{\s*value: "var\(--cui-space-4\)"/);
    expect(tokens).toMatch(/"text-field-icon-size": \{ value: "var\(--cui-space-5\)"/);
  });
});

describe("type-steps-and-weights: CTA face, option titles on the control face, heading leadings", () => {
  it("the xl button takes the CTA height and face, else today's 1.5 button heights and the control face", () => {
    const sheet = css("primitives/button.css");
    expect(sheet).toContain("--_btn-h: var(--ec-cta-height, calc(var(--cui-button-height) * 1.5));");
    expect(sheet).toContain("font-family: var(--ec-font-cta, var(--ec-font-control, var(--ec-font-ui, var(--ec-font-display))));");
  });
  it("SelectorCardTitle and its price strut read --ec-font-control before the UI face", () => {
    const sheet = css("selectors/selector.css");
    expect(sheet.split("var(--ec-font-control, var(--ec-font-ui, var(--ec-font-display)));").length - 1).toBe(2);
  });
  it("the kit's own section headings read their step's leading, else the display leading", () => {
    for (const file of ["sections/faq/dr-faq-01/index.tsx", "sections/hero/offer-hero-01/index.tsx"]) {
      const source = css(file);
      expect(source).toMatch(/leading-\[var\(--ec-leading-h[12],var\(--ec-leading-display\)\)\]/);
      expect(source).not.toMatch(/text-\[length:var\(--ec-text-h[123]\)\][^"]*leading-\[var\(--ec-leading-display\)\]/);
    }
  });
  it("StickyBuyBar takes a face of its own for its words", () => {
    const sheet = css("widgets/sticky-buy-bar.css");
    expect(sheet).toContain("var(--cui-sticky-buy-bar-font-family, var(--ec-font-body));");
    expect(sheet).toContain("var(--cui-sticky-buy-bar-font-family, var(--ec-font-ui, var(--ec-font-display)));");
  });
});

describe("selector-tile-sizing", () => {
  const sheet = css("selectors/selector.css");
  it("reads title, price and note sizes, a group radius and inline padding, with today's values as fallbacks", () => {
    expect(sheet).toContain("--_sel-radius: var(--cui-selector-radius, var(--ec-radius-card));");
    expect(sheet).not.toContain("var(--ec-radius-card)) - var(--_card-border)");
    expect(sheet).toContain("--_card-px: var(--cui-selector-padding-x, var(--cui-card-padding-x));");
    expect(sheet).toContain("font-size: var(--cui-selector-price-size, var(--ec-text-body));");
    expect(sheet.split("font-size: var(--cui-selector-note-size, var(--ec-text-sm));").length - 1).toBe(2);
    expect(sheet).toContain("var(--cui-selector-title-size, var(--ec-text-body))");
  });
  it("contentAlign=center centres the parts and leaves the shared-row subgrid; unset, the markup is as before", () => {
    const group = (contentAlign?: "center") =>
      html(h(SelectorGroup, { "aria-label": "Pack", layout: "grid", contentAlign }, h(SelectorCard, { value: "a" }, "a")));
    expect(group("center")).toContain('data-content-align="center"');
    expect(group()).not.toContain("data-content-align");
    expect(sheet).toMatch(/\[data-slot="selector-group"\]\[data-content-align="center"\] > \[data-slot="selector-card"\] \{\s*align-content: center;/);
    expect(sheet).toContain('[data-align="end"], [data-content-align]):not(');
  });
});

describe("selector-card-state-looks", () => {
  const group = (selectedLook?: "tint" | "plain" | "ring") =>
    html(h(SelectorGroup, { "aria-label": "Plan", defaultValue: "a", selectedLook }, h(SelectorCard, { value: "a" }, "a")));
  it("plain keeps the resting fill and draws the edge at the card's border width", () => {
    const plain = group("plain");
    expect(plain).toContain('data-selected-look="plain"');
    expect(plain).toContain("--ec-selected-bg:var(--ec-option-bg, var(--ec-bg))");
    expect(plain).toContain("--ec-selected-width:var(--cui-selector-border-width)");
    expect(plain).toContain("--ec-selected-fg:initial");
  });
  it("ring keeps the resting fill and draws the chosen ring in the ink", () => {
    const ring = group("ring");
    expect(ring).toContain("--ec-selected-border:var(--ec-ink)");
    expect(ring).toContain("--ec-selected-border-fg:var(--ec-bg)");
  });
  it("tint, the default, sets no look", () => {
    expect(group()).not.toContain("data-selected-look");
    expect(group("tint")).not.toContain("--ec-selected-bg");
  });
  it("reads a resting edge style and an indicator ring width", () => {
    const sheet = css("selectors/selector.css");
    expect(sheet).toContain("border: var(--_card-border) var(--cui-selector-border-style, solid) var(--ec-border);");
    expect(sheet).toContain("border: var(--cui-selector-indicator-ring-width, var(--ec-border-width)) solid var(--cui-selector-indicator-ring, var(--ec-border-strong));");
  });
});

describe("countdown-clock-looks", () => {
  const clock = (props: Record<string, unknown>) => html(h(Countdown, { duration: 3600 }, h(CountdownClock, props)));
  it("separator=none drops the colons; colon, the default, keeps them", () => {
    expect(clock({ separator: "none" })).not.toContain('data-slot="countdown-separator"');
    expect(clock({ separator: "none" })).toContain('data-separator="none"');
    expect(clock({})).toContain('data-slot="countdown-separator"');
    expect(clock({})).not.toContain("data-separator");
  });
  it("tile=fit marks a boxed clock with captions below only", () => {
    expect(clock({ variant: "boxed", caption: "below", tile: "fit" })).toContain('data-tile="fit"');
    expect(clock({ variant: "boxed", tile: "fit" })).not.toContain("data-tile");
  });
  it("reads the panel edge, corners and value weight with today's values as fallbacks", () => {
    const sheet = css("primitives/countdown.css");
    expect(sheet).toContain("border: var(--cui-countdown-panel-border, none);");
    expect(sheet).toContain("border-radius: var(--cui-countdown-panel-radius, var(--ec-radius-input));");
    expect(sheet.split("font-weight: var(--cui-countdown-value-weight, var(--ec-weight-display));").length - 1).toBe(2);
    expect(sheet).toMatch(/&\[data-tile="fit"\] \[data-slot="countdown-value"\] \{\s*min-inline-size: 0;\s*min-block-size: 0;\s*padding: var\(--cui-countdown-tile-padding\);/);
  });
});

describe("button-cta-roles: the price pill's shape", () => {
  it("reads height, corners, gap and the struck price's weight with today's values as fallbacks", () => {
    const sheet = css("primitives/button.css");
    expect(sheet).toContain("min-block-size: var(--cui-button-price-height, calc(var(--ec-space-unit) * 7));");
    expect(sheet).toContain("border-radius: var(--cui-button-price-radius, var(--ec-radius-badge));");
    expect(sheet).toContain("gap: var(--cui-button-price-gap, var(--cui-space-1-5));");
    expect(sheet).toContain("font-weight: var(--cui-button-price-compare-weight, var(--cui-weight-normal));");
  });
});

describe("accordion-icon: plus-minus and rules below", () => {
  const accordion = (props: Record<string, unknown>, icon?: "plus-minus") =>
    html(h(Accordion, props, h(AccordionItem, { value: "a" }, h(AccordionTrigger, { icon }, "Q"), h(AccordionContent, null, "A"))));
  it("plus-minus draws a bar and an upright that turns down when open", () => {
    const markup = accordion({}, "plus-minus");
    expect(markup).toContain('data-icon="plus-minus"');
    expect(markup).toContain('data-slot="accordion-icon-upright"');
    const sheet = css("primitives/accordion.css");
    expect(sheet).toMatch(/\[data-slot="accordion-trigger"\]\[data-panel-open\] \[data-slot="accordion-icon-upright"\] \{\s*transform: rotate\(90deg\);/);
  });
  it("rules=below leaves out the rule above the first item; all, the default, keeps it", () => {
    expect(accordion({ rules: "below" })).toContain('data-rules="below"');
    expect(accordion({})).not.toContain("data-rules");
    expect(accordion({ variant: "cards", rules: "below" })).not.toContain("data-rules");
    expect(css("primitives/accordion.css")).toContain('&:not([data-rules="below"]) [data-slot="accordion-item"]:first-child {');
  });
});

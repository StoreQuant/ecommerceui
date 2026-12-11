// Kit wave 2 selectors: state looks, segmented group, banner colours, savings badge and gift surfaces.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { createClassCompiler } from "../scripts/compile-cui-classes.mjs";
import {
  Badge,
  Gift,
  GiftList,
  GiftMore,
  GiftTitle,
  SelectorCard,
  SelectorCardDivider,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const html = (node: ReturnType<typeof h>) => renderToStaticMarkup(node);

const segmented = (value: string) =>
  html(
    h(
      SelectorGroup,
      { layout: "segmented", "aria-label": "Purchase", defaultValue: value },
      h(SelectorCard, { value: "once" }, h(SelectorCardIndicator, { hidden: true }), h(SelectorCardTitle, null, "One-time")),
      h(SelectorCard, { value: "sub" }, h(SelectorCardIndicator, { hidden: true }), h(SelectorCardTitle, null, "Subscribe")),
    ),
  );

describe("SelectorGroup layout=segmented", () => {
  it("marks the group segmented and drops the column count", () => {
    const markup = segmented("sub");
    expect(markup).toContain('data-layout="segmented"');
    expect(markup).not.toContain("data-columns");
  });

  it("stays a radio group: one radio per lane, the chosen one checked and the roving focus item", () => {
    const markup = segmented("sub");
    expect(markup).toMatch(/role="radiogroup"[^>]*aria-label="Purchase"|aria-label="Purchase"[^>]*role="radiogroup"/);
    const radios = [...markup.matchAll(/<[^>]*role="radio"[^>]*>/g)].map((m) => m[0]);
    expect(radios).toHaveLength(2);
    expect(radios[0]).toContain('aria-checked="false"');
    expect(radios[0]).not.toContain("data-composite-item-active");
    expect(radios[1]).toContain('aria-checked="true"');
    expect(radios[1]).toContain("data-composite-item-active");
  });

  it("draws a pill track and thumb from --ec-* and gives each lane a 44px hit area", () => {
    const sheet = css("selectors/selector.css");
    const block = sheet.slice(sheet.indexOf('[data-layout="segmented"]'));
    expect(block).toContain("border-radius: var(--cui-selector-segment-radius)");
    expect(block).toContain("background: var(--ec-control-track, var(--ec-surface))");
    expect(block).toContain("background: var(--ec-control-thumb, var(--ec-selected-bg))");
    expect(block).toContain("color: var(--ec-control-thumb-fg, var(--ec-selected-fg, var(--ec-ink)))");
    expect(block).toContain("--_seg-target: max(44px, calc(var(--ec-space-unit) * 11))");
    expect(block).toMatch(/&::before \{[^}]*position: absolute;[^}]*inset-block: min\(0px, \(100% - var\(--_seg-target\)\) \/ 2\)/);
    expect(css("selectors/selector.tokens.ts")).toContain('"selector-segment-radius"');
  });
});

describe("SelectorCard state looks", () => {
  it("reads every look from an optional token with today's value as fallback", () => {
    const sheet = css("selectors/selector.css");
    expect(sheet).toContain("background: var(--ec-option-bg, var(--ec-bg))");
    expect(sheet).toContain("box-shadow: var(--ec-selected-shadow, none)");
    expect(sheet).toContain("var(--ec-selected-mark, var(--ec-selected-border))");
    expect(sheet).toContain("text-transform: var(--ec-option-case, none)");
    const add = css("primitives/checkbox-card.css");
    expect(add).toContain("var(--ec-option-bg, var(--ec-bg))");
    expect(add).toContain("box-shadow: var(--ec-selected-shadow, none)");
  });

  it("sets data-variant on a radio or checkbox indicator only when outline", () => {
    const card = (variant?: "outline" | "solid", type?: "checkbox") =>
      html(h(SelectorCard, { value: "a", type, name: "x" }, h(SelectorCardIndicator, { variant }), h(SelectorCardTitle, null, "A")));
    expect(card("outline")).toMatch(/role="radio"[^>]*data-variant="outline"|data-variant="outline"[^>]*role="radio"/);
    expect(card("outline", "checkbox")).toMatch(/role="checkbox"[^>]*data-variant="outline"|data-variant="outline"[^>]*role="checkbox"/);
    expect(card()).not.toContain("data-variant");
    expect(card("solid")).not.toContain("data-variant");
    expect(css("selectors/selector.css")).toMatch(/&\[data-variant="outline"\]:not\(\[data-appearance="switch"\]\) \{[^}]*color: var\(--ec-selected-mark/);
  });
});

describe("SelectorCardHeader banner colours", () => {
  it("reads banner tokens on both banners and the chosen banner tokens on the chosen card", () => {
    const sheet = css("selectors/selector.css");
    expect(sheet).toContain("var(--ec-banner-bg, ");
    expect(sheet).toContain("var(--ec-banner-fg, ");
    expect(sheet).toContain(
      '[data-slot="selector-card"][data-checked] :is([data-slot="selector-card-header"], [data-slot="selector-card-footer"])',
    );
    expect(sheet).toContain("var(--ec-banner-selected-bg, var(--ec-banner-bg, ");
    expect(sheet).toContain("var(--ec-banner-selected-fg, var(--ec-banner-fg, ");
  });
});

describe("SelectorCardDivider align and rules", () => {
  it("defaults to a centered label between rules", () => {
    const markup = html(h(SelectorCardDivider, null, "Free kit"));
    expect(markup).not.toContain("data-align");
    expect(markup).not.toContain("data-rules");
  });

  it("puts the label at the start or alone, and ignores both on a plain rule", () => {
    expect(html(h(SelectorCardDivider, { align: "start" }, "Free kit"))).toContain('data-align="start"');
    expect(html(h(SelectorCardDivider, { rules: false }, "Free kit"))).toContain('data-rules="none"');
    const plain = html(h(SelectorCardDivider, { align: "start", rules: false }));
    expect(plain).not.toContain("data-align");
    expect(plain).not.toContain("data-rules");
    const sheet = css("selectors/selector.css");
    expect(sheet).toMatch(/&\[data-rules="none"\] \{[^}]*justify-content: center;/);
    expect(sheet).toMatch(/&\[data-align="start"\] \{[^}]*justify-content: flex-start;/);
  });
});

describe("Badge variant=savings", () => {
  it("renders the variant and paints it with the savings pair", () => {
    expect(html(h(Badge, { variant: "savings" }, "You save $10"))).toContain('data-variant="savings"');
    expect(css("primitives/badge.css")).toMatch(
      /&\[data-variant="savings"\] \{\s*background: var\(--ec-savings-bg\);\s*color: var\(--ec-savings-fg\);/,
    );
  });
});

describe("Gift surfaces and the more tile", () => {
  it("marks a solid list and a separated list, and separated only on a list", () => {
    const list = (props: Record<string, unknown>) =>
      html(h(GiftList, { "aria-label": "Gifts", ...props }, h(Gift, { unlocked: true }, h(GiftTitle, null, "Cards"))));
    expect(list({ surface: "solid" })).toContain('data-surface="solid"');
    expect(list({})).not.toContain("data-surface");
    expect(list({ variant: "list", separated: true })).toContain("data-separated");
    expect(list({ variant: "tile", separated: true })).not.toContain("data-separated");
    const sheet = css("widgets/gift.css");
    expect(sheet).toContain('[data-surface="solid"]');
    expect(sheet).toContain("[data-separated]");
  });

  it("renders GiftMore as a button in its own item, with hidden art and the list's look", () => {
    const markup = html(h(GiftList, { "aria-label": "Gifts", variant: "card" }, h(GiftMore, { icon: h("svg") }, "4 more gifts")));
    expect(markup).toMatch(/<li[^>]*data-slot="gift-item"[^>]*><button[^>]*type="button"[^>]*data-slot="gift-more"[^>]*data-variant="card"/);
    expect(markup).toMatch(/data-slot="gift-more-media"[^>]*aria-hidden="true"/);
    expect(markup).toMatch(/data-slot="gift-more-label"[^>]*>4 more gifts<\/span>/);
  });
});

describe("HTML target compiles the new attributes to classes", () => {
  it("maps segmented, outline, divider, savings and gift attributes to modifier classes", () => {
    const inputs = ["selectors/selector.css", "primitives/badge.css", "widgets/gift.css"].map((filename) => ({
      filename,
      name: path.basename(filename, ".css"),
      isBase: false,
      css: css(filename),
    }));
    const compiler = createClassCompiler(inputs, { rolesCssPath: path.resolve(KIT, "../tokens/src/roles.css") });
    const out = (markup: string) => compiler.compileMarkup(markup).html;
    expect(out('<div data-slot="selector-group" data-layout="segmented"></div>')).toContain("cui-selector-group--segmented");
    expect(out('<span data-slot="selector-card-indicator" data-variant="outline"></span>')).toContain("cui-selector-card-indicator--outline");
    const divider = out('<div data-slot="selector-card-divider" data-align="start" data-rules="none"></div>');
    expect(divider).toMatch(/cui-selector-card-divider--(align-)?start/);
    expect(divider).toMatch(/cui-selector-card-divider--(rules-)?none/);
    expect(out('<span data-slot="badge" data-variant="savings"></span>')).toContain("cui-badge--savings");
    const gifts = out('<ul data-slot="gift-list" data-surface="solid" data-separated=""></ul>');
    expect(gifts).toMatch(/cui-gift-list--(surface-)?solid/);
    expect(gifts).toContain("cui-gift-list--separated");
    expect(out('<button data-slot="gift-more"></button>')).toContain("cui-gift-more");
  });
});

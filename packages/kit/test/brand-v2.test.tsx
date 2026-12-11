// Brand system v2: the kit reads the roles brand.json can pin, and lint:theme guards the optional tokens.
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MAX_OPTIONAL_TOKENS, OPTIONAL_TOKEN_NAMES, PRESETS } from "@ecommerceui/tokens";
import { checkOptionalCoverage, checkPresetPins, checkTokenReads, runThemeLint } from "../../../scripts/lint-theme.mjs";
import { Badge } from "../src/index";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const css = (file: string) => readFileSync(path.join(SRC, file), "utf8");
const componentCss = globSync("{primitives,selectors,widgets}/*.css", { cwd: SRC }).sort();

describe("lint:theme optional tokens", () => {
  it("passes on the repo", () => {
    const { errors, summary } = runThemeLint();
    expect(errors).toEqual([]);
    expect(summary).toContain(`${OPTIONAL_TOKEN_NAMES.length}/${MAX_OPTIONAL_TOKENS} optional`);
  });

  it("fails an optional read without a fallback", () => {
    const { errors, optionalReads } = checkTokenReads("x.css", ".a { color: var(--ec-heading-ink); }");
    expect(errors).toEqual([
      "x.css: reads optional token --ec-heading-ink without a fallback. Write var(--ec-heading-ink, <core token>).",
    ]);
    expect([...optionalReads]).toEqual(["heading-ink"]);
  });

  it("accepts an optional read with a fallback, in CSS and in a Tailwind arbitrary value", () => {
    expect(checkTokenReads("x.css", ".a { color: var( --ec-heading-ink , var(--ec-ink)); }").errors).toEqual([]);
    expect(checkTokenReads("x.tsx", '<h2 className="text-[var(--ec-heading-ink,var(--ec-ink))]" />').errors).toEqual([]);
  });

  it("still fails an unknown token, with or without a fallback", () => {
    expect(checkTokenReads("x.css", ".a { color: var(--ec-hero-bg, var(--ec-bg)); }").errors).toEqual([
      "x.css: reads unknown token --ec-hero-bg.",
    ]);
    expect(checkTokenReads("x.css", ".a { color: var(--ec-ink); }")).toEqual({ errors: [], optionalReads: new Set(), carriers: new Set() });
  });

  it("fails an optional token nothing reads", () => {
    const all = new Set<string>(OPTIONAL_TOKEN_NAMES);
    expect(checkOptionalCoverage(all)).toEqual([]);
    all.delete("band-tint");
    expect(checkOptionalCoverage(all)).toEqual([
      "Optional token --ec-band-tint has no reader. Add one with a core fallback or remove the token.",
    ]);
  });

  it("fails a preset that pins a colour", () => {
    expect(checkPresetPins("themes/clinical/brand.json", PRESETS.clinical)).toEqual([]);
    expect(
      checkPresetPins("themes/clinical/brand.json", { ...PRESETS.clinical, roles: { cta: { bg: "#22C55E", fg: "#FFFFFF" } } }),
    ).toEqual(["themes/clinical/brand.json: presets may not pin colours (roles.cta). Pins skip the contrast repair."]);
  });
});

describe("kit CSS reads the brand roles", () => {
  it("paints the chosen card from --ec-selected-bg in all five places", () => {
    for (const file of componentCss) expect(css(file), file).not.toMatch(/var\(--ec-brand\) 2\.5%/);
    for (const file of ["selectors/selector.css", "primitives/item.css", "primitives/variant-swatch.css", "selectors/volume-table.css", "widgets/prize-cards.css"]) {
      expect(css(file), file).toContain("background: var(--ec-selected-bg);");
    }
    expect(css("selectors/selector.css")).toContain("color: var(--ec-selected-fg, var(--ec-ink));");
  });

  it("reads the UI font everywhere component text read the display font", () => {
    let reads = 0;
    for (const file of componentCss) {
      const source = css(file);
      expect(source.replaceAll("var(--ec-font-ui, var(--ec-font-display))", ""), file).not.toContain("--ec-font-display");
      reads += source.split("var(--ec-font-ui, var(--ec-font-display))").length - 1;
    }
    expect(reads).toBe(41); // + TextField's label and action (wave 9), the CTA face and the sticky bar's face (wave 10)
  });

  it("gives the primary button its weight, edge and shadow roles, each with today's value as fallback", () => {
    const button = css("primitives/button.css");
    expect(button).toContain("font: var(--ec-cta-weight, var(--cui-weight-semibold)) ");
    expect(button).toMatch(/&\[data-variant="primary"\] \{[^}]*border-color: var\(--ec-cta-border, transparent\);[^}]*box-shadow: var\(--ec-cta-primary-shadow, var\(--ec-cta-shadow, none\)\);/);
    expect(button).toContain("--_btn-hover-border: var(--ec-cta-border, transparent);");
  });

  it("reads chip, countdown tile and promo roles with core fallbacks", () => {
    expect(css("primitives/badge.css")).toContain("background: var(--ec-chip-bg, var(--ec-surface));");
    expect(css("primitives/included-list.css")).toContain("background: var(--ec-chip-bg, var(--cui-included-list-chip, var(--ec-surface)));");
    expect(css("primitives/countdown.css")).toContain("background: var(--ec-countdown-tile-bg, var(--_cui-countdown-tile));");
    expect(css("primitives/countdown.css")).toContain("color: var(--ec-countdown-tile-fg, var(--_cui-countdown-figure));");
    const bar = css("widgets/promo-bar.css");
    expect(bar).toContain("--_bar-fill: var(--ec-promo-bg, var(--_bar-bg));");
    expect(bar).toContain("--_bar-fg: var(--ec-promo-fg, var(--ec-on-dark));");
    expect(bar).toContain("--_bar-title: var(--ec-promo-title, var(--_bar-fg));");
    // The fill may be a gradient, so nothing reads it as a text colour.
    expect(bar).not.toMatch(/(?<!background): var\(--_bar-fill\)/);
  });
});

describe('Badge variant="popular"', () => {
  it("renders the variant and reads the popular pair, not the selected colour", () => {
    expect(renderToStaticMarkup(h(Badge, { variant: "popular" }, "Most popular"))).toContain('data-variant="popular"');
    expect(css("primitives/badge.css")).toMatch(
      /&\[data-variant="popular"\] \{\s*background: var\(--ec-badge-popular-bg\);\s*color: var\(--ec-badge-popular-fg\);\s*\}/,
    );
  });
});

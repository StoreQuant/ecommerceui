// Kit wave 6, readability: every pinned text is checked against the fill it really sits on, a few text colours
// follow the fill they land on, and hairlines and raised surfaces stay visible on a near-black page.
// A file without the new inputs compiles as before.
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  BRAND_JSON_SCHEMA,
  CANONICAL_TOKEN_NAMES,
  MAX_OPTIONAL_TOKENS,
  OPTIONAL_TOKEN_NAMES,
  compileBrandTheme,
  mixOklab,
  oklchContrast,
  parseColor,
  shiftLightnessOklab,
  validateBrandConfig,
} from "../dist/index.js";

const BASE = {
  colors: { brand: "#0B4F9C", accent: "#0D9488", surface: "#FFFFFF", ink: "#0F172A" },
  typography: { fontDisplay: "Georgia, serif", fontBody: "system-ui, sans-serif" },
  geometry: { radius: 8 },
  density: "default",
};
const base = compileBrandTheme(BASE);
const NIGHT = { ...BASE, colors: { brand: "#22D3EE", accent: "#A78BFA", surface: "#050507", ink: "#F5F5F7" } };

function withInput(config, path, value) {
  const next = structuredClone(config);
  const keys = path.split(".");
  let node = next;
  for (const key of keys.slice(0, -1)) node = node[key] ??= {};
  node[keys.at(-1)] = value;
  return next;
}
const compileWith = (path, value, config = BASE) => compileBrandTheme(withInput(config, path, value));
const movedCore = (compiled) => CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== base.tokens[name]);
const allChecks = (compiled) => [...compiled.contrastReport.text, ...compiled.contrastReport.ui];
const findCheck = (compiled, fg, bg) => allChecks(compiled).find((c) => c.fg === fg && c.bg === bg);
const sameColor = (a, b) => {
  const [x, y] = [parseColor(a), parseColor(b)];
  return Math.abs(x.l - y.l) < 1 / 255 && Math.abs(x.c - y.c) < 1 / 255;
};

const W6_TOKENS = ["selected-border-fg", "brand-ink-on-dark", "cta-disabled-bg", "cta-disabled-fg"];

describe("wave 6: registry and schema", () => {
  it("adds 4 optional tokens after the 44 of wave 5; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(44, 48), W6_TOKENS);
  });

  it("the JSON schema lists roles.brandFg, roles.brandInkOnDark and roles.cta.disabled", () => {
    const { roles } = BRAND_JSON_SCHEMA.properties;
    assert.ok(roles.properties.brandFg);
    assert.ok(roles.properties.brandInkOnDark);
    assert.ok(roles.properties.cta.properties.disabled);
    assert.deepEqual(validateBrandConfig(withInput(BASE, "roles.cta.disabled", { bg: "#E4E4E7", fg: "#52525B" })).errors, []);
    assert.match(validateBrandConfig(withInput(BASE, "roles.brandFg", 4)).errors.join(), /roles\.brandFg/);
    assert.match(validateBrandConfig(withInput(BASE, "roles.cta.disabled", { bg: 7 })).errors.join(), /roles\.cta\.disabled/);
  });
});

describe("wave 6: the brand label is pinnable", () => {
  it("roles.brandFg pins --ec-brand-fg exactly and moves nothing else", () => {
    const compiled = compileWith("roles.brandFg", "#FFE9A8");
    assert.ok(sameColor(compiled.tokens["brand-fg"], "#FFE9A8"), compiled.tokens["brand-fg"]);
    assert.deepEqual(movedCore(compiled), ["brand-fg"]);
    assert.deepEqual(compiled.optionalTokens, {});
    assert.equal(findCheck(compiled, "brand-fg", "brand").pinned, true);
  });

  it("a brand label below AA is flagged, never repaired", () => {
    const compiled = compileWith("roles.brandFg", "#1A4F8F");
    assert.ok(sameColor(compiled.tokens["brand-fg"], "#1A4F8F"));
    assert.equal(compiled.tokens.brand, base.tokens.brand);
    const check = findCheck(compiled, "brand-fg", "brand");
    assert.equal(check.passed, false);
    assert.equal(check.pinned, true);
  });
});

describe("wave 6: text that follows its fill", () => {
  it("a pinned chosen fill without a text colour gets one that holds AA", () => {
    const compiled = compileWith("roles.selected", { fill: "#10202A" });
    const fg = compiled.optionalTokens["selected-fg"];
    assert.ok(fg, "selected-fg derived");
    const check = findCheck(compiled, "selected-fg", "selected-bg");
    assert.ok(check.passed, `${check.ratio}`);
  });

  it("a chosen fill the page inks already read on adds nothing", () => {
    const compiled = compileWith("roles.selected", { fill: "#F4F7FB" });
    assert.equal(compiled.optionalTokens["selected-fg"], undefined);
  });

  it("a pinned ring the brand label fails on gets --ec-selected-border-fg", () => {
    const compiled = compileWith("roles.selected", { ring: "#B6F000" });
    assert.ok(compiled.optionalTokens["selected-border-fg"]);
    assert.ok(findCheck(compiled, "selected-border-fg", "selected-border").passed);
    const dark = compileWith("roles.selected", { ring: "#0B2A4A" });
    assert.equal(dark.optionalTokens["selected-border-fg"], undefined);
  });

  it("a derived brand and accent ink hold AA on the page and on their own tint", () => {
    for (const colors of [
      { brand: "#E8590C", accent: "#0CA5B0", surface: "#FFFFFF", ink: "#111111" },
      { brand: "#B6F000", accent: "#FF5A1F", surface: "#FFFDF7", ink: "#141414" },
    ]) {
      const compiled = compileBrandTheme({ ...BASE, colors });
      for (const [fg, bg] of [["brand-ink", "bg"], ["brand-ink", "brand-subtle"], ["accent-ink", "bg"], ["accent-ink", "accent-subtle"]]) {
        const check = findCheck(compiled, fg, bg);
        assert.ok(check.passed, `${colors.brand}: ${fg} on ${bg} ${check.ratio}`);
      }
    }
  });
});

describe("wave 6: dark grounds", () => {
  const night = compileBrandTheme(NIGHT);
  const bg = parseColor(night.tokens.bg);
  const ink = parseColor(night.tokens.ink);

  it("hairlines hold 1.22:1 on a near-black page", () => {
    const pct = Number(/var\(--ec-ink\) (\d+)%/.exec(night.tokens.border)[1]);
    assert.ok(pct > 12, `${pct}%`);
    assert.ok(oklchContrast(mixOklab(ink, bg, pct / 100), bg) >= 1.22);
  });

  it("the raised surface holds 1.12:1 on a near-black page", () => {
    const delta = Number(/calc\(l \+ ([\d.]+)\)/.exec(night.tokens["surface-raised"])[1]);
    assert.ok(delta > 0.07, `${delta}`);
    assert.ok(oklchContrast(shiftLightnessOklab(bg, delta), bg) >= 1.12);
  });

  it("roles.brandInkOnDark sets --ec-brand-ink-on-dark and checks it on the dark band", () => {
    const compiled = compileWith("roles.brandInkOnDark", "#9CC8FF");
    assert.ok(sameColor(compiled.optionalTokens["brand-ink-on-dark"], "#9CC8FF"));
    assert.deepEqual(movedCore(compiled), []);
    const check = findCheck(compiled, "brand-ink-on-dark", "dark-surface");
    assert.ok(check.passed && check.pinned);
  });
});

describe("wave 6: a disabled CTA and new pinned checks", () => {
  it("roles.cta.disabled sets both disabled tokens and checks the pair", () => {
    const compiled = compileWith("roles.cta.disabled", { bg: "#E4E4E7", fg: "#52525B" });
    assert.ok(sameColor(compiled.optionalTokens["cta-disabled-bg"], "#E4E4E7"));
    assert.ok(sameColor(compiled.optionalTokens["cta-disabled-fg"], "#52525B"));
    assert.deepEqual(movedCore(compiled), []);
    assert.ok(findCheck(compiled, "cta-disabled-fg", "cta-disabled-bg").pinned);
  });

  it("a disabled fill alone gets a text colour that holds AA", () => {
    const compiled = compileWith("roles.cta.disabled", { bg: "#3F3F46" });
    assert.ok(findCheck(compiled, "cta-disabled-fg", "cta-disabled-bg").passed);
  });

  it("reports a pinned popular pair, savings text on the page and the CTA label on its hover", () => {
    const popular = compileWith("roles.popular", { bg: "#FFE9A8", fg: "#FFFFFF" });
    const pop = findCheck(popular, "badge-popular-fg", "badge-popular-bg");
    assert.ok(pop.pinned && !pop.passed);
    const savings = compileWith("roles.savings", { fg: "#FFE9A8" });
    const save = findCheck(savings, "savings-fg", "bg");
    assert.ok(save.pinned && !save.passed);
    const hover = compileWith("roles.cta.hover", "#F2F2F2");
    const label = findCheck(hover, "cta-fg", "cta-hover");
    assert.ok(label.pinned && !label.passed);
  });

  it("an unset file reports none of the wave 6 checks", () => {
    for (const [fg, bg] of [
      ["badge-popular-fg", "badge-popular-bg"],
      ["savings-fg", "bg"],
      ["cta-fg", "cta-hover"],
      ["cta-disabled-fg", "cta-disabled-bg"],
      ["brand-ink-on-dark", "dark-surface"],
    ]) {
      assert.equal(findCheck(base, fg, bg), undefined, `${fg}/${bg}`);
    }
  });
});

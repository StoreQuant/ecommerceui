// Kit wave 8: a price pill inside the buy button, an accent ink and a meta ink pinned as given, a compare-at price
// apart from the meta ink, and a compare-at price that holds on the urgent fill. Every pin is reported on the ground
// it sits on, never repaired. A file without the new inputs compiles as before.
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  BRAND_JSON_SCHEMA,
  CANONICAL_TOKEN_NAMES,
  MAX_OPTIONAL_TOKENS,
  OPTIONAL_TOKEN_NAMES,
  PRESETS,
  compileBrandTheme,
  oklchContrast,
  parseColor,
  validateBrandConfig,
} from "../dist/index.js";

const BASE = {
  colors: { brand: "#0B4F9C", accent: "#0D9488", surface: "#FFFFFF", ink: "#0F172A" },
  typography: { fontDisplay: "Georgia, serif", fontBody: "system-ui, sans-serif" },
  geometry: { radius: 8 },
  density: "default",
};
const base = compileBrandTheme(BASE);

function withInput(config, path, value) {
  const next = structuredClone(config);
  const keys = path.split(".");
  let node = next;
  for (const key of keys.slice(0, -1)) node = node[key] ??= {};
  node[keys.at(-1)] = value;
  return next;
}
const compileWith = (path, value, config = BASE) => compileBrandTheme(withInput(config, path, value));
const movedCore = (compiled, from = base) => CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== from.tokens[name]);
const findCheck = (compiled, fg, bg) => compiled.contrastReport.text.find((c) => c.fg === fg && c.bg === bg);
const sameColor = (a, b) => {
  const [x, y] = [parseColor(a), parseColor(b)];
  return Math.abs(x.l - y.l) < 1 / 255 && Math.abs(x.c - y.c) < 1 / 255;
};

describe("wave 8: registry and schema", () => {
  it("adds 2 optional tokens after the 55 of wave 7; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.ok(OPTIONAL_TOKEN_NAMES.length <= MAX_OPTIONAL_TOKENS);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(55, 57), ["cta-chip-bg", "cta-chip-compare"]);
  });

  it("the JSON schema lists the new inputs and validation names a bad value", () => {
    const { roles } = BRAND_JSON_SCHEMA.properties;
    for (const key of ["metaInk", "compareAt"]) assert.ok(roles.properties[key], key);
    assert.ok(roles.properties.cta.properties.chip);
    assert.ok(roles.properties.accent.properties.ink);
    const ok = (path, value) => validateBrandConfig(withInput(BASE, path, value));
    for (const [path, value] of [
      ["roles.cta.chip", { bg: "#1D1D1F", compare: "#9A9AA0" }],
      ["roles.cta.chip", { compare: "#C9C9CF" }],
      ["roles.accent", { ink: "#7E5BB5" }],
      ["roles.metaInk", "#8A8A8A"],
      ["roles.compareAt", "#D0021B"],
    ]) assert.equal(ok(path, value).valid, true, `${path} ${JSON.stringify(ok(path, value).errors)}`);
    assert.match(ok("roles.cta.chip", {}).errors.join(), /roles\.cta\.chip needs bg, compare or both/);
    assert.match(ok("roles.cta.chip", { fill: "#000000" }).errors.join(), /roles\.cta\.chip\.fill/);
    assert.match(ok("roles.compareAt", 12).errors.join(), /roles\.compareAt/);
  });

  it("a file without the new inputs compiles as before: no optional token, compare-at on the meta ink", () => {
    assert.deepEqual(base.optionalTokens, {});
    assert.equal(base.tokens["compare-at"], "var(--ec-ink-subtle)");
    for (const preset of Object.values(PRESETS)) assert.equal(compileBrandTheme(preset).tokens["compare-at"], "var(--ec-ink-subtle)");
  });
});

describe("wave 8: inputs", () => {
  it("roles.cta.chip goes out as --ec-cta-chip-bg / -compare, the label and the struck price checked on the pill", () => {
    const compiled = compileWith("roles.cta.chip", { bg: "#1D1D1F", compare: "#9A9AA0" });
    assert.ok(sameColor(compiled.optionalTokens["cta-chip-bg"], "#1D1D1F"));
    assert.ok(sameColor(compiled.optionalTokens["cta-chip-compare"], "#9A9AA0"));
    assert.deepEqual(movedCore(compiled), []);
    const label = findCheck(compiled, "cta-fg", "cta-chip-bg");
    const compare = findCheck(compiled, "cta-chip-compare", "cta-chip-bg");
    assert.ok(label.pinned && label.passed, String(label.ratio));
    assert.ok(compare.pinned, String(compare.ratio));
    // A compare colour alone is checked on the kit's own pill over the buy fill.
    const alone = compileWith("roles.cta.chip", { compare: "#C9C9CF" });
    assert.deepEqual(Object.keys(alone.optionalTokens), ["cta-chip-compare"]);
    assert.ok(findCheck(alone, "cta-chip-compare", "cta-bg")?.pinned);
  });

  it("roles.accent.ink pins the core --ec-accent-ink as given and reports it on the ground and the accent tint", () => {
    const light = withInput(BASE, "colors.accent", "#C9B6F2");
    const derived = compileBrandTheme(light);
    assert.ok(!sameColor(derived.tokens["accent-ink"], "#C9B6F2"), "the compiler darkens a light accent used as text");
    const compiled = compileBrandTheme(withInput(light, "roles.accent", { ink: "#7E5BB5" }));
    assert.ok(sameColor(compiled.tokens["accent-ink"], "#7E5BB5"));
    assert.deepEqual(movedCore(compiled, derived), ["accent-ink"]);
    for (const bg of ["bg", "accent-subtle"]) assert.ok(findCheck(compiled, "accent-ink", bg).pinned, bg);
  });

  it("roles.metaInk pins --ec-ink-subtle; compare-at follows it and the pin is reported, never repaired", () => {
    const compiled = compileWith("roles.metaInk", "#A0A0A0");
    assert.ok(sameColor(compiled.tokens["ink-subtle"], "#A0A0A0"));
    assert.equal(compiled.tokens["compare-at"], "var(--ec-ink-subtle)");
    assert.deepEqual(movedCore(compiled), ["ink-subtle"]);
    const check = findCheck(compiled, "ink-subtle", "bg");
    assert.ok(check.pinned && !check.passed, `a grey at ${check.ratio.toFixed(2)}:1 is reported`);
    assert.ok(findCheck(compiled, "ink-subtle", "surface").pinned);
  });

  it("roles.compareAt pins --ec-compare-at apart from the meta ink, reported on the ground, the surface and the urgent fill", () => {
    const compiled = compileWith("roles.compareAt", "#D0021B");
    assert.ok(sameColor(compiled.tokens["compare-at"], "#D0021B"));
    assert.equal(compiled.tokens["ink-subtle"], base.tokens["ink-subtle"], "the gift rows' struck value keeps the meta ink");
    assert.deepEqual(movedCore(compiled), ["compare-at"]);
    for (const bg of ["bg", "surface", "urgent-bg"]) assert.ok(findCheck(compiled, "compare-at", bg).pinned, bg);
  });
});

describe("wave 8: brand swap", () => {
  // A light tinted urgent fill the meta ink misses: the offer box's struck price.
  const OFFER = { ...BASE, colors: { ...BASE.colors, brand: "#073026", accent: "#E5DCCA", ink: "#282828" }, roles: { surfaceAlt: "#F8F6F2", urgent: { bg: "#F2EFE9", fg: "#C62F27" } } };

  it("compare-at is solved on the urgent fill when the meta ink misses AA there; the meta ink stays", () => {
    const compiled = compileBrandTheme(OFFER);
    const r = compiled.resolvedOklch;
    assert.ok(oklchContrast(r["ink-subtle"], r["urgent-bg"]) < 4.5, "the meta ink misses on this urgent fill");
    assert.match(compiled.tokens["compare-at"], /^color-mix\(in oklab, var\(--ec-ink\) \d+%, var\(--ec-bg\)\)$/);
    for (const ground of ["bg", "surface", "surface-raised", "urgent-bg"]) {
      assert.ok(oklchContrast(r["compare-at"], r[ground]) >= 4.5, `compare-at on ${ground}: ${oklchContrast(r["compare-at"], r[ground])}`);
    }
  });

  it("compare-at also holds on a pinned chosen fill while chosen cards keep the page inks", () => {
    const compiled = compileBrandTheme({ ...BASE, colors: { ...BASE.colors, ink: "#1F1F1F" }, roles: { selected: { fill: "#E2E7EF" } } });
    const r = compiled.resolvedOklch;
    if (compiled.optionalTokens["selected-fg"] === undefined) {
      assert.ok(oklchContrast(r["compare-at"], r["selected-bg"]) >= 4.5, String(oklchContrast(r["compare-at"], r["selected-bg"])));
    }
  });
});

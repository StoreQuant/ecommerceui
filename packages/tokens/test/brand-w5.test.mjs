// Kit wave 5: one type step at a time, heading tracking and leading, a radius scale, and the optional roles for label
// case, a price and title weight, a control face, an accent face, the chosen ring's width and a thumb ring.
// A file without them compiles as before.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import {
  BRAND_JSON_SCHEMA,
  CANONICAL_TOKEN_NAMES,
  MAX_OPTIONAL_TOKENS,
  OPTIONAL_TOKEN_NAMES,
  compileBrandTheme,
  oklchToSrgb,
  parseColor,
  validateBrandConfig,
} from "../dist/index.js";

const here = dirname(fileURLToPath(import.meta.url));

const BASE = {
  colors: { brand: "#0B4F9C", accent: "#0D9488", surface: "#FFFFFF", ink: "#0F172A" },
  typography: { fontDisplay: "Georgia, serif", fontBody: "system-ui, sans-serif" },
  geometry: { radius: 8 },
  density: "default",
};
const base = compileBrandTheme(BASE);

function withInput(path, value) {
  const config = structuredClone(BASE);
  const keys = path.split(".");
  let node = config;
  for (const key of keys.slice(0, -1)) node = node[key] ??= {};
  node[keys.at(-1)] = value;
  return config;
}
const compileWith = (path, value) => compileBrandTheme(withInput(path, value));
const movedCore = (compiled) => CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== base.tokens[name]);
const errorsOf = (path, value) => validateBrandConfig(withInput(path, value)).errors;

/** The px a `clamp(MINpx, Apx + Bvw, MAXpx)` gives at a viewport width. */
function clampAt(css, viewport) {
  const match = /^clamp\(([\d.]+)px, (-?[\d.]+)px \+ ([\d.]+)vw, ([\d.]+)px\)$/.exec(css);
  assert.ok(match, css);
  const [min, intercept, slope, max] = match.slice(1).map(Number);
  return Math.min(max, Math.max(min, intercept + (slope * viewport) / 100));
}

const W5_TOKENS = ["weight-ui", "font-control", "font-accent", "label-case", "selected-width", "control-thumb-border"];

describe("wave 5: one type step at a time (no new token)", () => {
  for (const key of ["hero", "h1", "h2", "h3", "lead", "body"]) {
    it(`typography.sizes.${key} sets --ec-text-${key} alone`, () => {
      const fixed = compileWith(`typography.sizes.${key}`, 40);
      assert.equal(fixed.tokens[`text-${key}`], "40px");
      assert.deepEqual(movedCore(fixed), [`text-${key}`]);
      assert.deepEqual(fixed.optionalTokens, {});
    });
  }

  it("{ min, max } runs from min at a 390px screen to max at 1440px", () => {
    const h2 = compileWith("typography.sizes.h2", { min: 34, max: 54 }).tokens["text-h2"];
    assert.equal(h2, "clamp(34px, 26.5714px + 1.9048vw, 54px)");
    assert.ok(Math.abs(clampAt(h2, 390) - 34) < 0.01);
    assert.ok(Math.abs(clampAt(h2, 1440) - 54) < 0.01);
    assert.ok(Math.abs(clampAt(h2, 915) - 44) < 0.01);
    assert.equal(clampAt(h2, 320), 34);
    assert.equal(clampAt(h2, 1920), 54);
    assert.equal(compileWith("typography.sizes.h2", { min: 28, max: 28 }).tokens["text-h2"], "28px");
    assert.equal(compileWith("typography.sizes.body", 16.5).tokens["text-body"], "16.5px");
  });

  it("several steps move together and the rest keep the type scale's values", () => {
    const compiled = compileWith("typography.sizes", { h2: { min: 28, max: 46 }, body: 16 });
    assert.deepEqual(movedCore(compiled), ["text-h2", "text-body"]);
  });

  it("displayTracking, displayLeading and bodyLeading pin their own token", () => {
    const tracking = compileWith("typography.displayTracking", 0.02);
    assert.equal(tracking.tokens["tracking-display"], "0.02em");
    assert.deepEqual(movedCore(tracking), ["tracking-display"]);
    assert.equal(compileWith("typography.displayTracking", 0).tokens["tracking-display"], "0em");
    assert.equal(compileWith("typography.displayTracking", -0.035).tokens["tracking-display"], "-0.035em");

    const leading = compileWith("typography.displayLeading", 0.95);
    assert.equal(leading.tokens["leading-display"], "0.95");
    assert.deepEqual(movedCore(leading), ["leading-display"]);

    const body = compileWith("typography.bodyLeading", 1.4);
    assert.equal(body.tokens["leading-body"], "1.4");
    assert.deepEqual(movedCore(body), ["leading-body"]);
  });

  it("rejects a size, tracking or leading out of range", () => {
    assert.match(errorsOf("typography.sizes.h2", 4).join(), /typography\.sizes\.h2 must be px between 10 and 160/);
    assert.match(errorsOf("typography.sizes.h2", { min: 40, max: 30 }).join(), /min no larger than max/);
    assert.match(errorsOf("typography.sizes.h2", { min: 20 }).join(), /typography\.sizes\.h2/);
    assert.match(errorsOf("typography.sizes.h2", { min: 20, max: 30, mid: 25 }).join(), /typography\.sizes\.h2\.mid/);
    assert.match(errorsOf("typography.sizes.h4", 20).join(), /typography\.sizes\.h4/);
    assert.match(errorsOf("typography.sizes", {}).join(), /typography\.sizes needs one of/);
    assert.match(errorsOf("typography.displayTracking", 0.5).join(), /displayTracking must be a finite number between -0\.1 and 0\.2/);
    assert.match(errorsOf("typography.displayLeading", 2).join(), /displayLeading must be a finite number between 0\.8 and 1\.6/);
    assert.match(errorsOf("typography.bodyLeading", "1.5").join(), /bodyLeading must be a finite number between 1 and 2/);
  });
});

describe("wave 5: a radius scale over geometry.radius (no new token)", () => {
  it("card, field and chip become multiples of --ec-radius; each moves its own token", () => {
    const card = compileWith("geometry.radiusScale", { card: 1 });
    assert.equal(card.tokens["radius-card"], "calc(var(--ec-radius) * 1)");
    assert.deepEqual(movedCore(card), ["radius-card"]);

    const field = compileWith("geometry.radiusScale", { field: 1.25 });
    assert.equal(field.tokens["radius-input"], "calc(var(--ec-radius) * 1.25)");
    assert.deepEqual(movedCore(field), ["radius-input"]);

    const chip = compileWith("geometry.radiusScale", { chip: 0.25 });
    assert.equal(chip.tokens["radius-badge"], "calc(var(--ec-radius) * 0.25)");
    assert.deepEqual(movedCore(chip), ["radius-badge"]);
    assert.equal(compileWith("geometry.radiusScale", { chip: "pill" }).tokens["radius-badge"], "9999px");
  });

  it("unset keeps today's 1.5, 0.75 and the badge rule", () => {
    assert.equal(base.tokens["radius-card"], "calc(var(--ec-radius) * 1.5)");
    assert.equal(base.tokens["radius-input"], "calc(var(--ec-radius) * 0.75)");
    assert.equal(base.tokens["radius-badge"], "calc(var(--ec-radius) * 0.5)");
    const round = compileBrandTheme({ ...BASE, geometry: { radius: 16 } });
    assert.equal(round.tokens["radius-badge"], "9999px");
    assert.equal(compileBrandTheme({ ...BASE, geometry: { radius: 16, radiusScale: { chip: 0.5 } } }).tokens["radius-badge"], "calc(var(--ec-radius) * 0.5)");
  });

  it("rejects a factor out of range, a pill card and an empty scale", () => {
    assert.match(errorsOf("geometry.radiusScale", { card: 4 }).join(), /radiusScale\.card must be a finite number between 0 and 3/);
    assert.match(errorsOf("geometry.radiusScale", { card: "pill" }).join(), /radiusScale\.card/);
    assert.match(errorsOf("geometry.radiusScale", { thumb: 1 }).join(), /radiusScale\.thumb/);
    assert.match(errorsOf("geometry.radiusScale", {}).join(), /radiusScale needs one of/);
  });
});

describe("wave 5: optional roles", () => {
  const INPUTS = [
    ["typography.uiWeight", 400, "weight-ui", "400"],
    ["typography.fontControl", " ui-monospace, monospace ", "font-control", "ui-monospace, monospace"],
    ["typography.fontAccent", "Georgia, serif", "font-accent", "Georgia, serif"],
    ["typography.labelCase", "none", "label-case", "none"],
    ["roles.selected.width", 1, "selected-width", "1px"],
  ];
  for (const [path, value, token, expected] of INPUTS) {
    it(`${path} declares --ec-${token} and moves no core token`, () => {
      const compiled = compileWith(path, value);
      assert.deepEqual(compiled.optionalTokens, { [token]: expected });
      assert.deepEqual(movedCore(compiled), []);
      assert.match(compiled.css, new RegExp(`--ec-${token}: ${expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")};`));
    });
  }

  it("roles.control.thumbBorder pins --ec-control-thumb-border within 1/255", () => {
    const compiled = compileWith("roles.control", { thumbBorder: "#E32875" });
    assert.deepEqual(Object.keys(compiled.optionalTokens), ["control-thumb-border"]);
    const actual = oklchToSrgb(parseColor(compiled.optionalTokens["control-thumb-border"]));
    const expected = oklchToSrgb(parseColor("#E32875"));
    for (let i = 0; i < 3; i++) assert.ok(Math.abs(actual[i] - expected[i]) <= 1 / 255);
    assert.deepEqual(movedCore(compiled), []);
  });

  it("unset, none of them is declared and the theme is the one before", () => {
    for (const name of W5_TOKENS) assert.equal(base.optionalTokens[name], undefined, name);
    assert.doesNotMatch(base.css, /--ec-(?:weight-ui|font-control|font-accent|label-case|selected-width|control-thumb-border)/);
    assert.match(base.css, /79 flat --ec-\* tokens/);
  });

  it("rejects bad values", () => {
    assert.match(errorsOf("typography.uiWeight", 1000).join(), /uiWeight must be an integer between 100 and 900/);
    assert.match(errorsOf("typography.labelCase", "lowercase").join(), /labelCase must be one of none, uppercase/);
    assert.match(errorsOf("typography.fontControl", "").join(), /fontControl must be a non-empty font stack string/);
    assert.match(errorsOf("typography.fontAccent", 3).join(), /fontAccent must be a non-empty font stack string/);
    assert.match(errorsOf("roles.selected.width", 9).join(), /roles\.selected\.width must be a finite number between 0 and 4/);
    assert.match(errorsOf("roles.control", { thumbBorder: "red" }).join(), /roles\.control\.thumbBorder must be a valid color string/);
  });
});

describe("wave 5: registry, schema and fixtures", () => {
  it("adds 6 optional tokens after the 38 of wave 4; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.ok(MAX_OPTIONAL_TOKENS >= 44);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(38, 44), W5_TOKENS);
  });

  it("the JSON schema lists every new input", () => {
    const { typography, geometry, roles } = BRAND_JSON_SCHEMA.properties;
    for (const key of ["labelCase", "uiWeight", "fontControl", "fontAccent", "sizes", "displayTracking", "displayLeading", "bodyLeading"]) {
      assert.ok(typography.properties[key], `typography.${key}`);
    }
    assert.deepEqual(Object.keys(typography.properties.sizes.properties).slice(0, 6), ["hero", "h1", "h2", "h3", "lead", "body"]);
    assert.deepEqual(Object.keys(geometry.properties.radiusScale.properties), ["card", "field", "chip"]);
    assert.ok(roles.properties.selected.properties.width);
    assert.ok(roles.properties.control.properties.thumbBorder);
  });

  it("the stress brands use every wave 5 input and stay clean bar their pins", () => {
    const dir = join(here, "fixtures/brands");
    const used = new Set();
    const walk = (value, path) => {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return used.add(path);
      for (const [key, child] of Object.entries(value)) walk(child, path ? `${path}.${key}` : key);
    };
    const declared = new Set();
    for (const file of readdirSync(dir).filter((name) => name.endsWith(".brand.json"))) {
      const config = JSON.parse(readFileSync(join(dir, file), "utf8"));
      for (const group of ["typography", "geometry", "roles"]) walk(config[group], group);
      const compiled = compileBrandTheme(config);
      for (const name of Object.keys(compiled.optionalTokens)) declared.add(name);
      for (const check of [...compiled.contrastReport.text, ...compiled.contrastReport.ui]) {
        assert.ok(check.passed || check.pinned, `${file}: ${check.fg}/${check.bg}`);
      }
    }
    const expected = [
      "typography.labelCase", "typography.uiWeight", "typography.fontControl", "typography.fontAccent",
      "typography.sizes.hero.min", "typography.sizes.hero.max", "typography.sizes.h1", "typography.sizes.h2.min",
      "typography.sizes.h3", "typography.sizes.lead", "typography.sizes.body", "typography.displayTracking",
      "typography.displayLeading", "typography.bodyLeading", "geometry.radiusScale.card", "geometry.radiusScale.field",
      "geometry.radiusScale.chip", "roles.selected.width", "roles.control.thumbBorder",
    ];
    assert.deepEqual(expected.filter((path) => !used.has(path)), []);
    assert.deepEqual(W5_TOKENS.filter((name) => !declared.has(name)), []);
  });
});

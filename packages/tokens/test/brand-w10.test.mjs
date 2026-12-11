// Kit wave 10: a font for the largest button's label, its height, gradient stop positions, and a hard offset shadow
// for the buy button alone. A file without the new inputs compiles as before.
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { BRAND_JSON_SCHEMA, CANONICAL_TOKEN_NAMES, MAX_OPTIONAL_TOKENS, OPTIONAL_TOKEN_NAMES, compileBrandTheme, validateBrandConfig } from "../dist/index.js";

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
const W10_TOKENS = ["font-cta", "cta-height"];

describe("wave 10: registry and schema", () => {
  it("adds 2 optional tokens after the 64 of wave 9, inside a cap of 66; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.equal(MAX_OPTIONAL_TOKENS, 66);
    assert.equal(OPTIONAL_TOKEN_NAMES.length, 66);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(64), W10_TOKENS);
  });

  it("the JSON schema lists the new inputs and validation names a bad value", () => {
    const { typography, geometry } = BRAND_JSON_SCHEMA.properties;
    assert.ok(typography.properties.fontCta);
    assert.ok(geometry.properties.ctaHeight);
    const ok = (path, value) => validateBrandConfig(withInput(BASE, path, value));
    for (const [path, value] of [
      ["typography.fontCta", "'League Gothic', sans-serif"],
      ["geometry.ctaHeight", 64],
      ["roles.ctaSecondary", { bg: { stops: ["#DFB142", "#E98044", "#AF8998"], positions: [10, 49.5, 100] } }],
      ["roles.cta", { shadow: { x: 2, y: 2 }, scope: "primary" }],
    ]) {
      assert.equal(ok(path, value).valid, true, path);
    }
    for (const [path, value, message] of [
      ["typography.fontCta", "", "typography.fontCta"],
      ["geometry.ctaHeight", 30, "geometry.ctaHeight"],
      ["roles.ctaSecondary", { bg: { stops: ["#DFB142", "#E98044"], positions: [10] } }, "roles.ctaSecondary.bg.positions"],
      ["roles.ctaSecondary", { bg: { stops: ["#DFB142", "#E98044"], positions: [60, 20] } }, "roles.ctaSecondary.bg.positions"],
      ["roles.cta", { shadow: { x: 2, y: 40 } }, "roles.cta.shadow.y"],
      ["roles.cta", { shadow: "xl" }, "roles.cta.shadow"],
    ]) {
      const result = ok(path, value);
      assert.equal(result.valid, false, path);
      assert.ok(result.errors.some((e) => e.includes(message)), result.errors.join("; "));
    }
  });

  it("unset, none of the new tokens is declared", () => {
    for (const name of W10_TOKENS) assert.ok(!base.css.includes(`--ec-${name}:`), name);
  });
});

describe("wave 10: CTA face and height", () => {
  it("typography.fontCta and geometry.ctaHeight go out as --ec-font-cta and --ec-cta-height", () => {
    const compiled = compileBrandTheme(withInput(withInput(BASE, "typography.fontCta", "'League Gothic', sans-serif"), "geometry.ctaHeight", 64));
    assert.equal(compiled.optionalTokens["font-cta"], "'League Gothic', sans-serif");
    assert.equal(compiled.optionalTokens["cta-height"], "64px");
    assert.ok(compiled.css.includes("--ec-cta-height: 64px;"));
  });
});

describe("wave 10: gradient stop positions", () => {
  it("places each stop at its percent on the secondary fill, the buy fill and the promo fill", () => {
    const secondary = compileWith("roles.ctaSecondary", { bg: { angle: 92, stops: ["#DFB142", "#E98044", "#AF8998"], positions: [10, 49.5, 100] } });
    assert.match(secondary.optionalTokens["cta-secondary-fill"], /^linear-gradient\(92deg, oklch\([^)]+\) 10%, oklch\([^)]+\) 49\.5%, oklch\([^)]+\) 100%\)$/);
    assert.match(secondary.optionalTokens["cta-secondary-fill-hover"], / 10%, .* 49\.5%, .* 100%\)$/);
    const cta = compileWith("roles.cta", { bg: { stops: ["#0B4F9C", "#0D3B75"], positions: [0, 80] } });
    assert.match(cta.optionalTokens["cta-fill"], / 0%, oklch\([^)]+\) 80%\)$/);
    const promo = compileWith("roles.promo", { bg: { stops: ["#111111", "#333333"], positions: [20, 90] } });
    assert.match(promo.optionalTokens["promo-bg"], / 20%, oklch\([^)]+\) 90%\)$/);
  });
  it("without positions the stops stay evenly spaced, as before", () => {
    const even = compileWith("roles.ctaSecondary", { bg: { stops: ["#DFB142", "#E98044"] } });
    assert.match(even.optionalTokens["cta-secondary-fill"], /^linear-gradient\(90deg, oklch\([^)]+\), oklch\([^)]+\)\)$/);
  });
});

describe("wave 10: a hard offset shadow for the buy button", () => {
  it("roles.cta.shadow { x, y } is a hard shadow in the shadowHard colour, scoped like a step", () => {
    const compiled = compileWith("roles", { shadowHard: "#0A1912", cta: { shadow: { x: 2, y: 2 }, scope: "primary" } });
    assert.match(compiled.optionalTokens["cta-primary-shadow"], /^2px 2px 0 oklch\(/);
    assert.match(compiled.optionalTokens["shadow-hard"], /^4px 4px 0 oklch\(/);
    assert.ok(!("cta-shadow" in compiled.optionalTokens));
  });
  it("without a shadowHard colour the offset is drawn in the ink; a step still reads the shadow scale", () => {
    assert.equal(compileWith("roles.cta", { shadow: { x: 3, y: -2 } }).optionalTokens["cta-shadow"], "3px -2px 0 var(--ec-ink)");
    assert.equal(compileWith("roles.cta", { shadow: "md" }).optionalTokens["cta-shadow"], "var(--ec-shadow-md)");
  });
});

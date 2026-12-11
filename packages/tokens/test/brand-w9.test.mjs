// Kit wave 9: savings text on no fill apart from the savings pair, a divider rule colour, a line height per heading
// step, a size for the largest button's label, brand and accent text solved on the panels they sit on, compare-at
// solved on the band tint, and a pinned brand ink that keeps its colour on a dark band where it holds AA. Every pin is
// reported on the ground it sits on, never repaired. A file without the new inputs compiles as before.
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  BRAND_JSON_SCHEMA,
  CANONICAL_TOKEN_NAMES,
  MAX_OPTIONAL_TOKENS,
  OPTIONAL_TOKEN_NAMES,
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
const findCheck = (compiled, fg, bg) => compiled.contrastReport.text.find((c) => c.fg === fg && c.bg === bg);
const contrast = (a, b) => oklchContrast(parseColor(a), parseColor(b));
const sameColor = (a, b) => {
  const [x, y] = [parseColor(a), parseColor(b)];
  return Math.abs(x.l - y.l) < 1 / 255 && Math.abs(x.c - y.c) < 1 / 255;
};
const W9_TOKENS = ["savings-ink", "rule", "leading-hero", "leading-h1", "leading-h2", "leading-h3", "text-cta"];

describe("wave 9: registry and schema", () => {
  it("adds 7 optional tokens after the 57 of wave 8, inside a cap of 64; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.ok(MAX_OPTIONAL_TOKENS >= 64);
    assert.ok(OPTIONAL_TOKEN_NAMES.length <= MAX_OPTIONAL_TOKENS);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(57, 64), W9_TOKENS);
  });

  it("the JSON schema lists the new inputs and validation names a bad value", () => {
    const { roles, typography } = BRAND_JSON_SCHEMA.properties;
    for (const key of ["savingsInk", "rule"]) assert.ok(roles.properties[key], key);
    assert.ok(typography.properties.sizes.properties.cta);
    assert.deepEqual(Object.keys(typography.properties.leadings.properties), ["hero", "h1", "h2", "h3"]);
    const ok = (path, value) => validateBrandConfig(withInput(BASE, path, value));
    for (const [path, value] of [
      ["roles.savingsInk", "#B4471B"],
      ["roles.rule", "#141414"],
      ["typography.sizes", { cta: 22 }],
      ["typography.sizes", { cta: { min: 18, max: 24 } }],
      ["typography.leadings", { h2: 0.95 }],
    ]) {
      assert.deepEqual(ok(path, value), { valid: true, errors: [] }, path);
    }
    for (const [path, value, message] of [
      ["roles.rule", "x", /roles\.rule/],
      ["typography.leadings", { h2: 3 }, /typography\.leadings\.h2/],
      ["typography.leadings", { lead: 1.2 }, /typography\.leadings\.lead/],
      ["typography.leadings", {}, /typography\.leadings/],
      ["typography.sizes", { cta: 4 }, /typography\.sizes\.cta/],
    ]) {
      assert.match(ok(path, value).errors.join("\n"), message, path);
    }
  });

  it("no new input, no new token: the base theme declares none of them", () => {
    for (const name of W9_TOKENS) assert.ok(!base.css.includes(`--ec-${name}:`), name);
  });
});

describe("wave 9: savings text on no fill", () => {
  const solid = { bg: "#EC612A", fg: "#FFFFFF" };

  it("a pinned solid savings pair with white text gets a savings ink in the fill's hue that holds AA on the grounds", () => {
    const compiled = compileWith("roles.savings", solid, withInput(BASE, "roles.surfaceAlt", "#F3F3F3"));
    const ink = compiled.optionalTokens["savings-ink"];
    assert.ok(ink, "savings-ink is declared");
    for (const ground of ["#FFFFFF", "#F3F3F3"]) assert.ok(contrast(ink, ground) >= 4.5, `${ink} on ${ground}`);
    assert.ok(Math.abs(parseColor(ink).h - parseColor(solid.bg).h) < 12, "keeps the fill's hue");
    // The pair itself is kept as given.
    assert.ok(sameColor(compiled.tokens["savings-fg"], "#FFFFFF"));
  });

  it("a pinned pair whose text holds on the ground, and an unpinned theme, keep the pair's text: no token", () => {
    assert.equal(compileWith("roles.savings", { bg: "#FDE7DC", fg: "#8A2A08" }).optionalTokens["savings-ink"], undefined);
    assert.equal(base.optionalTokens["savings-ink"], undefined);
  });

  it("roles.savingsInk pins the token exactly and reports it on the ground and the surface", () => {
    const compiled = compileWith("roles.savingsInk", "#EC612A");
    assert.ok(sameColor(compiled.optionalTokens["savings-ink"], "#EC612A"));
    for (const ground of ["bg", "surface"]) {
      const check = findCheck(compiled, "savings-ink", ground);
      assert.ok(check && check.pinned && !check.passed, ground);
    }
  });
});

describe("wave 9: rule, leadings and the CTA size", () => {
  it("roles.rule pins --ec-rule exactly and moves no core token", () => {
    const compiled = compileWith("roles.rule", "#141414");
    assert.ok(sameColor(compiled.optionalTokens.rule, "#141414"));
    assert.ok(compiled.css.includes(`--ec-rule: ${compiled.optionalTokens.rule};`));
    assert.deepEqual(CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== base.tokens[name]), []);
  });

  it("typography.leadings writes one line height per heading step it names", () => {
    const compiled = compileWith("typography.leadings", { h1: 0.95, h2: 0.98 });
    assert.equal(compiled.optionalTokens["leading-h1"], "0.95");
    assert.equal(compiled.optionalTokens["leading-h2"], "0.98");
    assert.equal(compiled.optionalTokens["leading-hero"], undefined);
    assert.equal(compiled.optionalTokens["leading-h3"], undefined);
    assert.equal(compiled.tokens["leading-display"], base.tokens["leading-display"]);
  });

  it("typography.sizes.cta writes --ec-text-cta, fixed or fluid, and leaves the core steps alone", () => {
    assert.equal(compileWith("typography.sizes", { cta: 22 }).optionalTokens["text-cta"], "22px");
    const fluid = compileWith("typography.sizes", { cta: { min: 18, max: 27 } });
    assert.match(fluid.optionalTokens["text-cta"], /^clamp\(18px, .+, 27px\)$/);
    assert.deepEqual(CANONICAL_TOKEN_NAMES.filter((name) => fluid.tokens[name] !== base.tokens[name]), []);
  });
});

describe("wave 9: brand swap", () => {
  // A warm grey accent that holds on white but not on a pinned light surface.
  const warm = withInput({ ...BASE, colors: { ...BASE.colors, accent: "#7B7363" } }, "roles.surfaceAlt", "#F8F6F2");

  it("the accent ink and brand ink hold AA on the alternate surface, not only on the ground", () => {
    const compiled = compileBrandTheme(warm);
    for (const name of ["accent-ink", "brand-ink"]) {
      const ink = compiled.resolvedOklch[name];
      assert.ok(oklchContrast(ink, parseColor("#F8F6F2")) >= 4.5, name);
      assert.ok(oklchContrast(ink, parseColor("#FFFFFF")) >= 4.5, name);
    }
  });

  it("a pinned accent or brand ink is reported on the surface, never repaired", () => {
    const compiled = compileBrandTheme(withInput(withInput(warm, "roles.accent", { ink: "#7B7363" }), "roles.brandInk", "#EC612A"));
    assert.ok(sameColor(compiled.tokens["accent-ink"], "#7B7363"));
    assert.ok(sameColor(compiled.tokens["brand-ink"], "#EC612A"));
    for (const fg of ["accent-ink", "brand-ink"]) {
      const check = findCheck(compiled, fg, "surface");
      assert.ok(check && check.pinned && !check.passed, fg);
    }
  });

  it("compare-at is solved on the band tint; a pinned one is reported there", () => {
    const tinted = compileWith("roles.bandTint", "#E5DCCA");
    assert.ok(oklchContrast(tinted.resolvedOklch["compare-at"], parseColor("#E5DCCA")) >= 4.5);
    assert.equal(base.tokens["compare-at"], "var(--ec-ink-subtle)");
    const pinned = compileWith("roles.compareAt", "#6C6C6C", withInput(BASE, "roles.bandTint", "#E5DCCA"));
    const check = findCheck(pinned, "compare-at", "band-tint");
    assert.ok(check && check.pinned && !check.passed);
    assert.ok(sameColor(pinned.tokens["compare-at"], "#6C6C6C"));
  });

  it("a pinned brand ink is reported on the band tint", () => {
    const compiled = compileWith("roles.brandInk", "#EC612A", withInput(BASE, "roles.bandTint", "#F5F3F0"));
    const check = findCheck(compiled, "brand-ink", "band-tint");
    assert.ok(check && check.pinned && !check.passed);
  });
});

describe("wave 9: brand ink on a dark band", () => {
  const dark = withInput(BASE, "colors.darkSurface", "#000000");

  it("a pinned brand ink that holds AA on the dark surface keeps its colour there", () => {
    const compiled = compileWith("roles.brandInk", "#EC612A", dark);
    assert.ok(sameColor(compiled.optionalTokens["brand-ink-on-dark"], "#EC612A"));
  });

  it("one that misses AA there leaves the band's ink; an explicit brandInkOnDark wins", () => {
    assert.equal(compileWith("roles.brandInk", "#0B4F9C", dark).optionalTokens["brand-ink-on-dark"], undefined);
    const both = compileWith("roles.brandInkOnDark", "#9CC8FF", withInput(dark, "roles.brandInk", "#EC612A"));
    assert.ok(sameColor(both.optionalTokens["brand-ink-on-dark"], "#9CC8FF"));
  });
});

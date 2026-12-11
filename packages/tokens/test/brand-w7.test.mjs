// Kit wave 7: a hover for the second CTA pair, the accent pair as a third tone, a secondary fill, a hard offset
// shadow, pinned edges, body, eyebrow and attention inks, a dark band kept as given, and a compare-at price that
// holds on a raised panel. Every pin is reported on the ground it sits on, never repaired. A file without the new
// inputs compiles as before.
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  BRAND_JSON_SCHEMA,
  CANONICAL_TOKEN_NAMES,
  GRADIENT_TOKEN_NAMES,
  MAX_OPTIONAL_TOKENS,
  OPTIONAL_TOKEN_NAMES,
  colorAlpha,
  compileBrandTheme,
  oklchContrast,
  overGround,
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
const NIGHT = { ...BASE, colors: { brand: "#FF5600", accent: "#FF5600", surface: "#000000", ink: "#FFFFFF", darkSurface: "#252525" } };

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
const allChecks = (compiled) => [...compiled.contrastReport.text, ...compiled.contrastReport.ui];
const findCheck = (compiled, fg, bg) => allChecks(compiled).find((c) => c.fg === fg && c.bg === bg);
const sameColor = (a, b) => {
  const [x, y] = [parseColor(a), parseColor(b)];
  return Math.abs(x.l - y.l) < 1 / 255 && Math.abs(x.c - y.c) < 1 / 255;
};

const W7_TOKENS = ["cta-alt-hover", "cta-secondary-fill", "cta-secondary-fill-hover", "shadow-hard", "body-ink", "eyebrow-ink", "alert-ink"];

describe("wave 7: registry and schema", () => {
  it("adds 7 optional tokens after the 48 of wave 6; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.ok(OPTIONAL_TOKEN_NAMES.length <= MAX_OPTIONAL_TOKENS);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(48, 55), W7_TOKENS);
    assert.ok(GRADIENT_TOKEN_NAMES.includes("cta-secondary-fill") && GRADIENT_TOKEN_NAMES.includes("cta-secondary-fill-hover"));
  });

  it("the JSON schema lists the new roles and validation names a bad value", () => {
    const { roles } = BRAND_JSON_SCHEMA.properties;
    for (const key of ["ctaSecondary", "shadowHard", "border", "darkSurface", "bodyInk", "eyebrowInk", "alertInk"]) assert.ok(roles.properties[key], key);
    const good = [
      ["roles.ctaAlt", { bg: "#FFCC2F", hover: "#F0B800" }],
      ["roles.accent", { hover: "#0A6B63" }],
      ["roles.ctaSecondary", { bg: { angle: 92, stops: ["rgba(223, 177, 66, 0.3)", "rgba(233, 128, 68, 0.3)"] } }],
      ["roles.shadowHard", "#002613"],
      ["roles.shadowHard", { x: 0, y: 3, color: "#2C6A1B" }],
      ["roles.border", { hairline: "#ECECEC", control: "#D4D4D4" }],
      ["roles.darkSurface", { bg: "#3D45A8", fg: "#FFFFFF" }],
      ["roles.darkSurface", "#3D45A8"],
    ];
    for (const [path, value] of good) assert.deepEqual(validateBrandConfig(withInput(BASE, path, value)).errors, [], path);
    const bad = [
      ["roles.ctaSecondary", { fg: "#111111" }],
      ["roles.shadowHard", { x: 40 }],
      ["roles.shadowHard", {}],
      ["roles.border", {}],
      ["roles.border", "#DDDDDD"],
      ["roles.darkSurface", { fg: "#FFFFFF" }],
      ["roles.bodyInk", 3],
    ];
    for (const [path, value] of bad) assert.match(validateBrandConfig(withInput(BASE, path, value)).errors.join(), new RegExp(path.replace(".", "\\.")), path);
  });

  it("a file without the new inputs compiles as before", () => {
    assert.deepEqual(base.optionalTokens, {});
    assert.ok(!base.css.includes("Optional roles"));
  });
});

describe("wave 7: CTA tones", () => {
  it("roles.ctaAlt.hover goes out as --ec-cta-alt-hover and its label is checked on it", () => {
    const compiled = compileWith("roles.ctaAlt", { bg: "#00A4FF", fg: "#FFFFFF", hover: "#0090E0" });
    assert.ok(sameColor(compiled.optionalTokens["cta-alt-hover"], "#0090E0"));
    const check = findCheck(compiled, "cta-alt-fg", "cta-alt-hover");
    assert.ok(check.pinned);
    assert.equal(check.passed, check.ratio >= 4.5);
    assert.deepEqual(movedCore(compiled), []);
    assert.equal(compileWith("roles.ctaAlt", "#00A4FF").optionalTokens["cta-alt-hover"], undefined);
  });

  it("roles.accent.hover pins the core --ec-accent-hover, the third tone's hover, and checks the accent label on it", () => {
    const compiled = compileWith("roles.accent", { hover: "#0A6B63" });
    assert.ok(sameColor(compiled.tokens["accent-hover"], "#0A6B63"));
    assert.deepEqual(movedCore(compiled), ["accent-hover"]);
    assert.deepEqual(compiled.optionalTokens, {});
    assert.ok(findCheck(compiled, "accent-fg", "accent-hover").pinned);
  });

  it("roles.ctaSecondary lays a translucent gradient over the ground and checks the ink on every stop", () => {
    const stops = ["rgba(223, 177, 66, 0.3)", "rgba(233, 128, 68, 0.3)", "rgba(175, 137, 152, 0.3)"];
    const compiled = compileWith("roles.ctaSecondary", { bg: { angle: 92, stops } });
    const fill = compiled.optionalTokens["cta-secondary-fill"];
    assert.match(fill, /^linear-gradient\(92deg, oklch\([^)]+\), oklch\([^)]+\), oklch\([^)]+\)\)$/);
    const first = fill.match(/oklch\([^)]+\)/)[0];
    assert.ok(sameColor(first, "#F5E8C6"), first); // #DFB142 at 30% over white
    const check = findCheck(compiled, "ink", "cta-secondary-fill");
    assert.ok(check.passed && check.pinned, String(check.ratio));
    // Unset, the hover shifts each stop darker, as the buy hover does; the ink is checked there too.
    const hover = compiled.optionalTokens["cta-secondary-fill-hover"];
    assert.ok(parseColor(hover.match(/oklch\([^)]+\)/)[0]).l < parseColor(first).l);
    assert.ok(findCheck(compiled, "ink", "cta-secondary-fill-hover").pinned);
    const given = compileWith("roles.ctaSecondary", { bg: "#E5DCCA", hover: "#D8CCB4" });
    assert.ok(sameColor(given.optionalTokens["cta-secondary-fill-hover"], "#D8CCB4"));
    assert.deepEqual(movedCore(compiled), []);
    assert.match(compileWith("roles.ctaSecondary", { bg: "#E5DCCA" }).optionalTokens["cta-secondary-fill"], /^oklch\(/);
  });

  it("colorAlpha and overGround read every alpha spelling and composite in sRGB", () => {
    assert.equal(colorAlpha("#11223380"), 0x80 / 255);
    assert.equal(colorAlpha("rgb(1 2 3 / 40%)"), 0.4);
    assert.equal(colorAlpha("rgba(1, 2, 3, 0.25)"), 0.25);
    assert.equal(colorAlpha("#112233"), 1);
    assert.ok(sameColor(`oklch(${Object.values(overGround("rgba(0, 0, 0, 0.5)", parseColor("#FFFFFF"))).join(" ")})`, "#808080"));
  });

  it("roles.shadowHard goes out as --ec-shadow-hard, a 4px ink offset by default", () => {
    assert.match(compileWith("roles.shadowHard", "#002613").optionalTokens["shadow-hard"], /^4px 4px 0 oklch\(/);
    assert.match(compileWith("roles.shadowHard", { x: 0, y: 3, color: "#2C6A1B" }).optionalTokens["shadow-hard"], /^0px 3px 0 oklch\(/);
    assert.equal(compileWith("roles.shadowHard", { y: 2 }).optionalTokens["shadow-hard"], "4px 2px 0 var(--ec-ink)");
    assert.deepEqual(movedCore(compileWith("roles.shadowHard", "#002613")), []);
  });
});

describe("wave 7: ink and edge pins", () => {
  it("roles.border pins the hairline and the control edge as given and reports both on the ground", () => {
    const compiled = compileWith("roles.border", { hairline: "#ECECEC", control: "#D4D4D4" });
    assert.ok(sameColor(compiled.tokens.border, "#ECECEC"));
    assert.ok(sameColor(compiled.tokens["border-strong"], "#D4D4D4"));
    assert.deepEqual(movedCore(compiled).sort(), ["border", "border-strong"]);
    const control = findCheck(compiled, "border-strong", "bg");
    assert.ok(control.pinned && !control.passed, "a control edge under 3:1 is reported, not repaired");
    const hairline = findCheck(compiled, "border", "bg");
    assert.ok(hairline.pinned && hairline.minRatio === 1.22);
    // One edge alone moves only its token; an ink-framed brand keeps the pinned control edge.
    assert.deepEqual(movedCore(compileWith("roles.border", { control: "#244317" })), ["border-strong"]);
    const framed = compileBrandTheme(withInput(withInput(BASE, "geometry.borderTone", "ink"), "roles.border", { control: "#D4D4D4" }));
    assert.ok(sameColor(framed.tokens["border-strong"], "#D4D4D4"));
  });

  it("roles.bodyInk, eyebrowInk and alertInk go out as optional inks, each checked on its grounds", () => {
    const compiled = compileBrandTheme({ ...BASE, roles: { bodyInk: "#333333", eyebrowInk: "#E98044", alertInk: "#E3321D" } });
    assert.ok(sameColor(compiled.optionalTokens["body-ink"], "#333333"));
    assert.ok(sameColor(compiled.optionalTokens["eyebrow-ink"], "#E98044"));
    assert.ok(sameColor(compiled.optionalTokens["alert-ink"], "#E3321D"));
    for (const [fg, bg] of [["body-ink", "bg"], ["body-ink", "surface"], ["eyebrow-ink", "bg"], ["alert-ink", "bg"], ["alert-ink", "surface"]]) {
      assert.ok(findCheck(compiled, fg, bg)?.pinned, `${fg} on ${bg}`);
    }
    assert.equal(findCheck(compiled, "eyebrow-ink", "bg").passed, false, "orange at 2.6:1 is reported");
    assert.deepEqual(movedCore(compiled), []);
  });

  it("roles.darkSurface keeps the brand's band and its white text, where colors.darkSurface is darkened", () => {
    const given = { ...BASE, colors: { ...BASE.colors, darkSurface: "#3D45A8" } };
    const derived = compileBrandTheme(given);
    assert.ok(!sameColor(derived.tokens["dark-surface"], "#3D45A8"), "the colour input is moved for 7:1");
    const pinned = compileBrandTheme(withInput(given, "roles.darkSurface", { bg: "#3D45A8", fg: "#FFFFFF" }));
    assert.ok(sameColor(pinned.tokens["dark-surface"], "#3D45A8"));
    assert.ok(sameColor(pinned.tokens["on-dark"], "#FFFFFF"));
    const check = findCheck(pinned, "on-dark", "dark-surface");
    assert.ok(check.pinned && check.passed, String(check.ratio));
    // A bare fill keeps the derived text while it holds AA there.
    const bare = compileBrandTheme(withInput(given, "roles.darkSurface", "#3D45A8"));
    assert.ok(sameColor(bare.tokens["dark-surface"], "#3D45A8"));
    assert.ok(oklchContrast(bare.resolvedOklch["on-dark"], bare.resolvedOklch["dark-surface"]) >= 4.5);
  });
});

describe("wave 7: brand swap", () => {
  it("the subtle ink (compare-at) holds AA on a raised panel and, on a dark theme, on the dark panel", () => {
    const night = compileBrandTheme(NIGHT);
    const r = night.resolvedOklch;
    for (const ground of ["bg", "surface", "surface-raised", "dark-surface"]) {
      assert.ok(oklchContrast(r["compare-at"], r[ground]) >= 4.5, `compare-at on ${ground}: ${oklchContrast(r["compare-at"], r[ground])}`);
    }
  });

  it("a pinned chosen fill where the muted ink fails gives every chosen text one colour that holds", () => {
    const compiled = compileBrandTheme({ ...BASE, colors: { ...BASE.colors, ink: "#282828" }, roles: { inkMuted: "#5C5C5C", selected: { fill: "#A7B6B2" } } });
    const r = compiled.resolvedOklch;
    assert.ok(oklchContrast(r.ink, r["selected-bg"]) >= 4.5 && oklchContrast(r["ink-muted"], r["selected-bg"]) < 4.5);
    const fg = compiled.optionalTokens["selected-fg"];
    assert.ok(fg, "--ec-selected-fg is derived");
    assert.ok(oklchContrast(parseColor(fg), r["selected-bg"]) >= 4.5);
  });

  it("a pinned sale label is reported on the sale fill the promo bar paints when roles.promo is unset", () => {
    const compiled = compileWith("roles.sale", { fg: "#FF5600" }, NIGHT);
    const check = findCheck(compiled, "sale-fg", "sale-bg");
    assert.ok(check.pinned && !check.passed, String(check.ratio));
  });

  it("a pinned brand ink or CTA pair below AA is reported as the brand's call, never repaired", () => {
    const compiled = compileBrandTheme({ ...BASE, roles: { brandInk: "#EC612A", cta: { bg: "#EB612A", fg: "#FFFFFF" } } });
    assert.ok(sameColor(compiled.tokens["brand-ink"], "#EC612A"));
    assert.ok(sameColor(compiled.tokens["cta-bg"], "#EB612A"));
    for (const [fg, bg] of [["brand-ink", "bg"], ["brand-ink", "brand-subtle"], ["cta-fg", "cta-bg"]]) {
      const check = findCheck(compiled, fg, bg);
      assert.ok(check.pinned && !check.passed, `${fg} on ${bg} ${check.ratio}`);
    }
  });

  it("the derived savings ink, also the kit's savings text on no fill (a plain gift tag), holds AA on the page grounds", () => {
    for (const config of [BASE, NIGHT, { ...BASE, roles: { surfaceAlt: "#F2E6E6" } }]) {
      const r = compileBrandTheme(config).resolvedOklch;
      for (const ground of ["savings-bg", "bg", "surface"]) assert.ok(oklchContrast(r["savings-fg"], r[ground]) >= 4.5, `${ground} ${oklchContrast(r["savings-fg"], r[ground])}`);
    }
  });

  it("a pinned savings pair is reported on the page grounds its text also sits on, never repaired", () => {
    const compiled = compileWith("roles.savings", { bg: "#000000", fg: "#FFFFFF" });
    assert.ok(sameColor(compiled.tokens["savings-fg"], "#FFFFFF"));
    for (const ground of ["bg", "surface"]) {
      const check = findCheck(compiled, "savings-fg", ground);
      assert.ok(check.pinned && !check.passed, `${ground} ${check.ratio}`);
    }
  });
});

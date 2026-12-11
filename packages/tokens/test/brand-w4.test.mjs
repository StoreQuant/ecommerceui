// Kit wave 4: pins for existing core inks, a gradient CTA fill with a scoped shadow, and the optional roles for a second
// CTA pair, track controls and two badge pairs. A file without them compiles as before.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import {
  CANONICAL_TOKEN_NAMES,
  GRADIENT_TOKEN_NAMES,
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

function assertSameColor(actualCss, expectedInput, label) {
  const actual = oklchToSrgb(parseColor(actualCss));
  const expected = oklchToSrgb(parseColor(expectedInput));
  for (let i = 0; i < 3; i++) {
    assert.ok(Math.abs(actual[i] - expected[i]) <= 1 / 255, `${label}: ${actualCss} is not ${expectedInput} within 1/255 per channel`);
  }
}
const allChecks = (compiled) => [...compiled.contrastReport.text, ...compiled.contrastReport.ui];
const findCheck = (compiled, fg, bg) => allChecks(compiled).find((c) => c.fg === fg && c.bg === bg);
const movedCore = (compiled) => CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== base.tokens[name]);
const stopsOf = (gradient) => [...gradient.matchAll(/oklch\([^)]+\)/g)].map((match) => match[0]);

describe("wave 4: pins for existing core tokens (no new token)", () => {
  const PINS = [
    ["roles.cta.hover", "#0A4F4F", "cta-hover"],
    ["roles.brandInk", "#E32875", "brand-ink"],
    ["roles.accent.fg", "#0A1A1F", "accent-fg"],
    ["roles.accent.subtle", "#FEE4EE", "accent-subtle"],
    ["roles.inkMuted", "#1F1A24", "ink-muted"],
  ];
  for (const [path, value, token] of PINS) {
    it(`${path} pins --ec-${token} exactly and moves nothing else; unset keeps the derivation`, () => {
      const compiled = compileWith(path, value);
      assertSameColor(compiled.tokens[token], value, `--ec-${token}`);
      assert.notEqual(base.tokens[token], compiled.tokens[token]);
      // A pinned tint carries its derived ink along so the ink still reads on it.
      const carried = token === "accent-subtle" ? ["accent-ink"] : [];
      assert.deepEqual(movedCore(compiled).sort(), [token, ...carried].sort());
      if (carried.length) assert.ok(findCheck(compiled, "accent-ink", "accent-subtle").passed);
      assert.deepEqual(compiled.optionalTokens, {});
      assert.match(compiled.css, /79 flat --ec-\* tokens\. Do not hand-edit\./);
    });
  }

  it("keeps the derived values when unset", () => {
    assert.equal(base.tokens["cta-hover"], "var(--ec-brand-hover)");
    assert.equal(base.tokens["ink-muted"], "color-mix(in oklab, var(--ec-ink) 72%, var(--ec-bg))");
    assert.equal(base.tokens["accent-subtle"], "color-mix(in oklab, var(--ec-accent) 11%, var(--ec-bg))");
  });

  it("reports a pinned ink with pinned: true and never repairs it", () => {
    const pale = compileWith("roles.brandInk", "#FF8AB8");
    const check = findCheck(pale, "brand-ink", "bg");
    assert.deepEqual({ pinned: check.pinned, passed: check.passed }, { pinned: true, passed: false });
    assert.deepEqual(pale.repairs, base.repairs);
    assert.equal(findCheck(compileWith("roles.inkMuted", "#1F1A24"), "ink-muted", "bg").pinned, true);
    assert.equal(findCheck(compileWith("roles.accent.fg", "#0A1A1F"), "accent-fg", "accent").pinned, true);
  });

  it("checks band and option text with the pinned muted ink", () => {
    const compiled = compileBrandTheme({ ...BASE, roles: { inkMuted: "#B8BCC4", bandTint: "#FFE9A8" } });
    assert.equal(findCheck(compiled, "ink-muted", "band-tint").passed, false);
    assert.equal(findCheck(compileWith("roles.bandTint", "#FFE9A8"), "ink-muted", "band-tint").passed, true);
  });
});

describe("wave 4: a gradient buy button", () => {
  const STOPS = ["#FA500A", "#FDC229"];
  const gradient = compileWith("roles.cta.bg", { angle: 90, stops: STOPS });

  const SOLID = /^oklch\([^()]+\)$/;
  const HOVER_EXPR = /^oklab\(from var\(--ec-cta-bg\) calc\(l [-+] [\d.]+\) a b\)$/;

  it("roles.cta.bg as a gradient keeps every stop in the optional --ec-cta-fill", () => {
    const fill = gradient.optionalTokens["cta-fill"];
    assert.match(fill, /^linear-gradient\(90deg, oklch\([^)]+\), oklch\([^)]+\)\)$/);
    stopsOf(fill).forEach((stop, i) => assertSameColor(stop, STOPS[i], `stop ${i}`));
    assert.match(compileWith("roles.cta.bg", { stops: STOPS }).optionalTokens["cta-fill"], /^linear-gradient\(90deg, /);
    assert.match(compileWith("roles.cta.bg", { angle: 135, stops: STOPS }).optionalTokens["cta-fill"], /^linear-gradient\(135deg, /);
    assert.deepEqual(movedCore(gradient), ["cta-bg", "cta-fg", "cta-hover"]);
    assert.deepEqual(Object.keys(gradient.optionalTokens), ["cta-fill", "cta-fill-hover"]);
  });

  it("keeps --ec-cta-bg and --ec-cta-hover solid: the stop the text reads worst on, and its hover", () => {
    assert.match(gradient.tokens["cta-bg"], SOLID);
    assert.match(gradient.tokens["cta-hover"], HOVER_EXPR);
    // Dark text reads worst on the darker stop, white text on the lighter one.
    assertSameColor(gradient.tokens["cta-bg"], STOPS[0], "cta-bg under derived dark text");
    const white = compileBrandTheme(withInput("roles.cta", { bg: { stops: STOPS }, fg: "#FFFFFF" }));
    assertSameColor(white.tokens["cta-bg"], STOPS[1], "cta-bg under white text");
    assert.match(white.tokens["cta-hover"], HOVER_EXPR);
    // Every token a colour property may read is a colour, whatever the brand's gradients.
    const both = compileBrandTheme(withInput("roles.cta", { bg: { stops: STOPS }, hover: { stops: ["#E84808", "#F5B520"] } }));
    for (const compiled of [gradient, white, both]) {
      for (const [name, value] of [...Object.entries(compiled.tokens), ...Object.entries(compiled.optionalTokens)]) {
        assert.equal(value.includes("gradient("), GRADIENT_TOKEN_NAMES.includes(name), `--ec-${name}: ${value}`);
      }
    }
  });

  it("derives a hover fill with each stop shifted, at the same angle", () => {
    const hover = compileWith("roles.cta.bg", { angle: 135, stops: STOPS }).optionalTokens["cta-fill-hover"];
    assert.match(hover, /^linear-gradient\(135deg, oklch\([^)]+\), oklch\([^)]+\)\)$/);
    stopsOf(hover).forEach((stop, i) => {
      const shift = parseColor(stop).l - parseColor(STOPS[i]).l;
      assert.ok(Math.abs(shift + 0.07) < 0.005, `stop ${i} moved ${shift}`);
    });
  });

  it("roles.cta.hover may be a gradient too: the hover fill keeps it, --ec-cta-hover takes its worst stop", () => {
    const HOVER = ["#E84808", "#F5B520"];
    const compiled = compileBrandTheme(withInput("roles.cta", { bg: { stops: STOPS }, hover: { angle: 45, stops: HOVER } }));
    assert.match(compiled.optionalTokens["cta-fill-hover"], /^linear-gradient\(45deg, /);
    stopsOf(compiled.optionalTokens["cta-fill-hover"]).forEach((stop, i) => assertSameColor(stop, HOVER[i], `hover stop ${i}`));
    assertSameColor(compiled.tokens["cta-hover"], HOVER[0], "cta-hover");
    // A solid fill with a gradient hover, and a gradient fill with a solid hover.
    const hoverOnly = compileWith("roles.cta.hover", { stops: HOVER });
    assert.deepEqual(Object.keys(hoverOnly.optionalTokens), ["cta-fill-hover"]);
    assert.equal(hoverOnly.tokens["cta-bg"], base.tokens["cta-bg"]);
    const solidHover = compileBrandTheme(withInput("roles.cta", { bg: { stops: STOPS }, hover: "#C2410C" }));
    assert.deepEqual(Object.keys(solidHover.optionalTokens), ["cta-fill"]);
    assertSameColor(solidHover.tokens["cta-hover"], "#C2410C", "cta-hover");
  });

  it("chooses text that holds AA on every stop and reports the worst one, pinned", () => {
    const check = findCheck(gradient, "cta-fg", "cta-bg");
    assert.ok(check.pinned && check.passed, String(check.ratio));
    const dark = compileWith("roles.cta.bg", { stops: ["#0B2A4A", "#FDC229"] });
    const worst = findCheck(dark, "cta-fg", "cta-bg");
    assert.deepEqual({ pinned: worst.pinned, passed: worst.passed }, { pinned: true, passed: false });
    const given = compileBrandTheme(withInput("roles.cta", { bg: { stops: STOPS }, fg: "#FFFFFF" }));
    assertSameColor(given.tokens["cta-fg"], "#FFFFFF", "cta-fg");
    assert.equal(findCheck(given, "cta-fg", "cta-bg").passed, false);
  });
});

describe("wave 4: roles.cta.scope", () => {
  it("defaults to every boxed button: --ec-cta-shadow, as before", () => {
    for (const cta of [{ shadow: "md" }, { shadow: "md", scope: "all" }]) {
      assert.deepEqual(compileBrandTheme(withInput("roles.cta", cta)).optionalTokens, { "cta-shadow": "var(--ec-shadow-md)" });
    }
  });

  it('"primary" sends the shadow out as --ec-cta-primary-shadow and leaves --ec-cta-shadow unset', () => {
    const compiled = compileBrandTheme(withInput("roles.cta", { shadow: "md", scope: "primary", border: "#141414" }));
    assert.deepEqual(Object.keys(compiled.optionalTokens), ["cta-border", "cta-primary-shadow"]);
    assert.equal(compiled.optionalTokens["cta-primary-shadow"], "var(--ec-shadow-md)");
    assert.ok(!compiled.css.includes("--ec-cta-shadow:"));
  });

  it("declares nothing without a shadow", () => {
    assert.deepEqual(compileWith("roles.cta.scope", "primary").optionalTokens, {});
    assert.deepEqual(compileWith("roles.cta.scope", "primary").tokens, base.tokens);
  });
});

describe("wave 4: optional roles", () => {
  const PAIR = { bg: "#FFD60A", fg: "#3B0764" };
  const PAIRS = [
    ["roles.ctaAlt", "cta-alt"],
    ["roles.accentBadge", "badge-accent"],
    ["roles.info", "info"],
  ];
  for (const [path, token] of PAIRS) {
    it(`${path} declares --ec-${token}-bg/-fg only when set; a bare colour gets text that holds AA`, () => {
      assert.equal(base.optionalTokens[`${token}-bg`], undefined);
      assert.ok(!base.css.includes(`--ec-${token}-`));

      const colour = compileWith(path, "#7A1FA2");
      assert.deepEqual(Object.keys(colour.optionalTokens), [`${token}-bg`, `${token}-fg`]);
      assertSameColor(colour.optionalTokens[`${token}-bg`], "#7A1FA2", `--ec-${token}-bg`);
      const check = findCheck(colour, `${token}-fg`, `${token}-bg`);
      assert.ok(check.pinned && check.passed && check.ratio >= 4.5, String(check.ratio));
      assert.deepEqual(colour.tokens, base.tokens);

      const pair = compileWith(path, PAIR);
      assertSameColor(pair.optionalTokens[`${token}-bg`], PAIR.bg, `--ec-${token}-bg`);
      assertSameColor(pair.optionalTokens[`${token}-fg`], PAIR.fg, `--ec-${token}-fg`);
      for (const name of [`${token}-bg`, `${token}-fg`]) {
        assert.ok(pair.css.includes(`  --ec-${name}: ${pair.optionalTokens[name]};`), name);
      }
    });
  }

  it("a badge pair may pin only its text, checked on the fill the kit falls back to", () => {
    for (const [path, token, fallback] of [["roles.accentBadge", "badge-accent", "selected-border"], ["roles.info", "info", "brand-subtle"]]) {
      const compiled = compileWith(path, { fg: "#FFFFFF" });
      assert.deepEqual(Object.keys(compiled.optionalTokens), [`${token}-fg`]);
      assert.equal(findCheck(compiled, `${token}-fg`, fallback).pinned, true);
    }
  });

  it("roles.control declares each part only when set", () => {
    const CASES = [
      [{ track: "#E7E6DD" }, { "control-track": "#E7E6DD" }],
      [{ fg: "#3F424D" }, { "control-fg": "#3F424D" }],
      [{ thumb: "#FF8E2C", thumbFg: "#FFFFFF" }, { "control-thumb": "#FF8E2C", "control-thumb-fg": "#FFFFFF" }],
    ];
    for (const [control, expected] of CASES) {
      const compiled = compileWith("roles.control", control);
      assert.deepEqual(Object.keys(compiled.optionalTokens), Object.keys(expected));
      for (const [token, colour] of Object.entries(expected)) assertSameColor(compiled.optionalTokens[token], colour, token);
      assert.deepEqual(compiled.tokens, base.tokens);
    }
    assert.deepEqual(base.optionalTokens, {});
  });

  it("a thumb without its text gets one that holds AA", () => {
    for (const thumb of ["#FFFFFF", "#141414", "#FF8E2C", "#31DCFD"]) {
      const compiled = compileWith("roles.control", { thumb });
      const check = findCheck(compiled, "control-thumb-fg", "control-thumb");
      assert.ok(check.pinned && check.passed, `${thumb}: ${check.ratio}`);
      assert.deepEqual(Object.keys(compiled.optionalTokens), ["control-thumb", "control-thumb-fg"]);
    }
  });

  it("the thumb shadow is a shadow step or none", () => {
    assert.deepEqual(compileWith("roles.control", { thumbShadow: "none" }).optionalTokens, { "control-thumb-shadow": "none" });
    assert.deepEqual(compileWith("roles.control", { thumbShadow: "md" }).optionalTokens, { "control-thumb-shadow": "var(--ec-shadow-md)" });
  });

  it("checks resting labels on the track: the given ones, or the muted ink on a pinned track", () => {
    const given = compileWith("roles.control", { track: "#141414", fg: "#3F424D" });
    assert.deepEqual({ ...findCheck(given, "control-fg", "control-track"), ratio: 0 }, { fg: "control-fg", bg: "control-track", ratio: 0, minRatio: 4.5, passed: false, pinned: true });
    assert.equal(findCheck(compileWith("roles.control", { fg: "#3F424D" }), "control-fg", "surface").passed, true);
    assert.equal(findCheck(compileWith("roles.control", { track: "#141414" }), "ink-muted", "control-track").passed, false);
  });
});

describe("wave 4: validation", () => {
  const accepted = [
    ["roles.cta.bg", { stops: ["#111111", "#222222"] }],
    ["roles.cta.hover", "#111111"],
    ["roles.cta.scope", "all"],
    ["roles.ctaAlt", { bg: "#111111" }],
    ["roles.accent", { subtle: "#FEE4EE" }],
    ["roles.control", { thumbShadow: "none" }],
    ["roles.info", { fg: "#111111" }],
  ];
  for (const [path, value] of accepted) {
    it(`accepts ${path} = ${JSON.stringify(value)}`, () => {
      assert.deepEqual(validateBrandConfig(withInput(path, value)), { valid: true, errors: [] });
    });
  }

  const rejected = [
    ["roles.cta.bg", { angle: 90, stops: ["#111111", "#222222"], type: "radial" }],
    ["roles.cta.hover", { stops: ["#111111"] }],
    ["roles.cta.scope", "outline"],
    ["roles.ctaAlt", { fg: "#FFFFFF" }],
    ["roles.ctaAlt", { bg: "#111111", border: "#222222" }],
    ["roles.ctaAlt", { bg: { stops: ["#111111", "#222222"] } }],
    ["roles.brandInk", 7],
    ["roles.inkMuted", { fg: "#111111" }],
    ["roles.accent", {}],
    ["roles.accent", "#111111"],
    ["roles.accent", { bg: "#111111" }],
    ["roles.accentBadge", {}],
    ["roles.info", { bg: "#111111", border: "#222222" }],
    ["roles.control", {}],
    ["roles.control", { thumbFg: "#FFFFFF" }],
    ["roles.control", { thumbShadow: "xl" }],
    ["roles.control", { indicator: "#111111" }],
    ["roles.segment", { track: "#111111" }],
    ["roles.tabs", { track: "#111111" }],
  ];
  for (const [path, value] of rejected) {
    it(`rejects ${path} = ${JSON.stringify(value)}`, () => {
      assert.equal(validateBrandConfig(withInput(path, value)).valid, false);
    });
  }
});

describe("wave 4: registry and fixtures", () => {
  const W4_TOKENS = [
    "cta-primary-shadow", "cta-fill", "cta-fill-hover", "cta-alt-bg", "cta-alt-fg",
    "control-track", "control-fg", "control-thumb", "control-thumb-fg", "control-thumb-shadow",
    "badge-accent-bg", "badge-accent-fg", "info-bg", "info-fg",
  ];

  it("adds 14 optional tokens after the 24 of brand system v2; the core stays at 79", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.deepEqual(OPTIONAL_TOKEN_NAMES.slice(24, 38), W4_TOKENS);
  });

  it("the stress brands use every wave 4 input and stay clean bar their pins", () => {
    const dir = join(here, "fixtures/brands");
    const used = new Set();
    const walk = (value, path) => {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return used.add(path);
      for (const [key, child] of Object.entries(value)) walk(child, path ? `${path}.${key}` : key);
    };
    const declared = new Set();
    for (const file of readdirSync(dir).filter((name) => name.endsWith(".brand.json"))) {
      const config = JSON.parse(readFileSync(join(dir, file), "utf8"));
      walk(config.roles, "roles");
      const compiled = compileBrandTheme(config);
      for (const name of Object.keys(compiled.optionalTokens)) declared.add(name);
      for (const check of allChecks(compiled)) assert.ok(check.passed || check.pinned, `${file}: ${check.fg}/${check.bg}`);
    }
    const expected = [
      "roles.cta.bg.angle", "roles.cta.bg.stops", "roles.cta.hover", "roles.cta.hover.stops", "roles.cta.scope",
      "roles.ctaAlt", "roles.ctaAlt.bg", "roles.ctaAlt.fg", "roles.brandInk", "roles.accent.fg", "roles.accent.subtle", "roles.inkMuted",
      "roles.control.track", "roles.control.fg", "roles.control.thumb", "roles.control.thumbFg", "roles.control.thumbShadow",
      "roles.accentBadge", "roles.accentBadge.bg", "roles.accentBadge.fg", "roles.info", "roles.info.bg", "roles.info.fg",
    ];
    assert.deepEqual(expected.filter((path) => !used.has(path)), []);
    assert.deepEqual(W4_TOKENS.filter((name) => !declared.has(name)), []);
  });
});

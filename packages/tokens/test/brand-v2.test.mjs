// Brand system v2: optional brand.json inputs. Each one pins its token, and a file without them compiles as before.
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
  PRESET_IDS,
  PRESETS,
  compileBrandTheme,
  compileShadowCss,
  oklchToSrgb,
  parseColor,
  validateBrandConfig,
} from "../dist/index.js";

const here = dirname(fileURLToPath(import.meta.url));
const readJson = (rel) => JSON.parse(readFileSync(join(here, rel), "utf8"));

const BASE = {
  colors: { brand: "#0B4F9C", accent: "#0D9488", surface: "#FFFFFF", ink: "#0F172A" },
  typography: { fontDisplay: "Georgia, serif", fontBody: "system-ui, sans-serif" },
  geometry: { radius: 8 },
  density: "default",
};
const base = compileBrandTheme(BASE);

/** BASE with one nested input set, e.g. withInput("roles.cta.bg", "#22C55E"). */
function withInput(path, value) {
  const config = structuredClone(BASE);
  const keys = path.split(".");
  let node = config;
  for (const key of keys.slice(0, -1)) node = node[key] ??= {};
  node[keys.at(-1)] = value;
  return config;
}

const tokenValue = (compiled, token) => compiled.tokens[token] ?? compiled.optionalTokens[token];

function assertSameColor(actualCss, expectedInput, label) {
  const actual = oklchToSrgb(parseColor(actualCss));
  const expected = oklchToSrgb(parseColor(expectedInput));
  for (let i = 0; i < 3; i++) {
    assert.ok(
      Math.abs(actual[i] - expected[i]) <= 1 / 255,
      `${label}: ${actualCss} is not ${expectedInput} within 1/255 per channel`,
    );
  }
}

const allChecks = (compiled) => [...compiled.contrastReport.text, ...compiled.contrastReport.ui];
const findCheck = (compiled, fg, bg) => allChecks(compiled).find((c) => c.fg === fg && c.bg === bg);

// [input path, value to set, token it pins]. A pair's `fg` needs its `bg`, so those rows set the whole pair.
const PAIR = { bg: "#FFD60A", fg: "#3B0764" };
const COLOR_PINS = [
  ["roles.cta.bg", "#22C55E", "cta-bg"],
  ["roles.cta.fg", "#FDE68A", "cta-fg"],
  ["roles.cta.border", "#141414", "cta-border"],
  ["roles.surfaceAlt", "#F4EFE1", "surface"],
  ["roles.bandTint", "#FFE9A8", "band-tint"],
  ["roles.selected.ring", "#B6F000", "selected-border"],
  ["roles.selected.fill", "#F8FFE0", "selected-bg"],
  ["roles.selected.fg", "#3B0764", "selected-fg"],
  ["roles.selected.mark", "#0E7C3A", "selected-mark"],
  ["roles.option", "#FAF7F1", "option-bg"],
  ["roles.star", "#141414", "star-fill"],
  ["roles.headingInk", "#1F3D2B", "heading-ink"],
  ["roles.highlight", "#D6336C", "highlight-ink"],
  ["roles.mark", "#FFE9A8", "mark-bg"],
  ["roles.promo.bg", "#0B2A4A", "promo-bg"],
  ["roles.promo.fg", "#FDE68A", "promo-fg"],
  ["roles.promo.title", "#C8FF2E", "promo-title"],
  ...[
    ["sale", "sale"],
    ["savings", "savings"],
    ["urgent", "urgent"],
    ["positive", "positive"],
    ["popular", "badge-popular"],
    ["chip", "chip"],
    ["countdown", "countdown-tile"],
    ["banner", "banner"],
  ].flatMap(([role, token]) => [
    [`roles.${role}`, "#7A1FA2", `${token}-bg`],
    [`roles.${role}`, PAIR, `${token}-bg`],
    [`roles.${role}`, PAIR, `${token}-fg`],
  ]),
];

describe("brand.json v2: colour pins", () => {
  for (const [path, value, token] of COLOR_PINS) {
    const shape = typeof value === "string" ? "colour" : "pair";
    it(`${path} (${shape}) pins --ec-${token} exactly; unset keeps the old value`, () => {
      const compiled = compileBrandTheme(withInput(path, value));
      const expected = typeof value === "string" ? value : token.endsWith("-fg") ? value.fg : value.bg;
      assertSameColor(tokenValue(compiled, token), expected, `--ec-${token}`);

      if (OPTIONAL_TOKEN_NAMES.includes(token)) {
        assert.equal(base.optionalTokens[token], undefined, `--ec-${token} must not exist when unset`);
        assert.ok(!base.css.includes(`--ec-${token}:`));
        assert.ok(compiled.css.includes(`--ec-${token}: ${compiled.optionalTokens[token]};`));
      } else {
        assert.notEqual(compiled.tokens[token], base.tokens[token]);
      }
      // Nothing else in the core map moves, except what derives from the pinned colour.
      const allowed = {
        "cta-bg": ["cta-hover", "cta-fg"],
        surface: ["ink-muted", "ink-subtle", "brand-ink", "accent-ink"],
        "band-tint": ["compare-at"],
        "sale-bg": ["sale-fg", "savings-fg"],
        "savings-bg": ["savings-fg"],
        "urgent-bg": ["urgent-fg", "compare-at"],
        "positive-bg": ["positive-fg"],
        "badge-popular-bg": ["badge-popular-fg"],
      };
      const moved = CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== base.tokens[name]);
      const pinnedHere = typeof value === "string" ? [token] : [token.replace(/-fg$/, "-bg"), token.replace(/-bg$/, "-fg")];
      for (const name of moved) {
        assert.ok(
          pinnedHere.includes(name) || pinnedHere.some((pin) => (allowed[pin] ?? []).includes(name)),
          `${path} moved --ec-${name}`,
        );
      }
    });
  }

  it("a pinned fill with no text given keeps the derived text while it holds AA, else picks white or dark ink", () => {
    const dark = compileBrandTheme(withInput("roles.sale", "#7A1FA2"));
    assert.equal(dark.tokens["sale-fg"], base.tokens["sale-fg"]);
    for (const fill of ["#FFD60A", "#F59E0B", "#22C55E", "#808080"]) {
      const compiled = compileBrandTheme(withInput("roles.sale", fill));
      const check = findCheck(compiled, "sale-fg", "sale-bg");
      assert.ok(check.passed && check.ratio >= 4.5, `${fill}: ${check.ratio}`);
      assert.equal(check.pinned, true);
      assertSameColor(compiled.tokens["sale-bg"], fill, "sale-bg");
    }
  });

  it("a pinned promo gradient keeps every stop and checks text on the worst one", () => {
    const stops = ["#4C1D95", "#7C3AED", "#0E7490"];
    const compiled = compileBrandTheme(withInput("roles.promo", { bg: { angle: 135, stops }, title: "#C8FF2E" }));
    const match = /^linear-gradient\(135deg, (oklch\([^)]+\)), (oklch\([^)]+\)), (oklch\([^)]+\))\)$/.exec(
      compiled.optionalTokens["promo-bg"],
    );
    assert.ok(match, compiled.optionalTokens["promo-bg"]);
    stops.forEach((stop, i) => assertSameColor(match[i + 1], stop, `stop ${i}`));
    assert.match(compileBrandTheme(withInput("roles.promo", { bg: { stops: stops.slice(0, 2) } })).optionalTokens["promo-bg"], /^linear-gradient\(90deg, /);

    const fg = findCheck(compiled, "promo-fg", "promo-bg");
    const worst = Math.min(
      ...stops.map((stop) => {
        const [a, b] = [parseColor(compiled.optionalTokens["promo-fg"]), parseColor(stop)].map(oklchToSrgb);
        const lum = ([r, g, bl]) =>
          [r, g, bl].map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
        const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
        return (hi + 0.05) / (lo + 0.05);
      }),
    );
    assert.ok(Math.abs(fg.ratio - worst) < 0.05, `${fg.ratio} vs ${worst}`);
    assert.ok(fg.passed);
    assert.equal(findCheck(compiled, "promo-title", "promo-bg").pinned, true);
  });

  it("promo text without a pinned fill is checked on every variant's fill", () => {
    const compiled = compileBrandTheme(withInput("roles.promo", { title: "#C8FF2E" }));
    for (const bg of ["dark-surface", "sale-bg", "savings-bg"]) {
      assert.equal(findCheck(compiled, "promo-title", bg)?.pinned, true, bg);
    }
    assert.equal(findCheck(compiled, "promo-title", "savings-bg").passed, false);
    const filled = compileBrandTheme(withInput("roles.promo", { bg: "#0B2A4A", title: "#C8FF2E" }));
    assert.deepEqual(
      allChecks(filled).filter((c) => c.fg === "promo-title").map((c) => c.bg),
      ["promo-bg"],
    );
  });
});

describe("brand.json v2: a pair that pins only its text", () => {
  const TEXT = "#5B0A2E";
  const CORE = [
    ["sale", "sale"],
    ["savings", "savings"],
    ["urgent", "urgent"],
    ["positive", "positive"],
    ["popular", "badge-popular"],
  ];
  for (const [role, token] of CORE) {
    it(`roles.${role} { fg } pins --ec-${token}-fg over the derived fill, reported pinned`, () => {
      const compiled = compileBrandTheme(withInput(`roles.${role}`, { fg: TEXT }));
      assertSameColor(compiled.tokens[`${token}-fg`], TEXT, `--ec-${token}-fg`);
      assert.equal(compiled.tokens[`${token}-bg`], base.tokens[`${token}-bg`], "the fill stays derived");
      const check = findCheck(compiled, `${token}-fg`, `${token}-bg`);
      if (check) assert.equal(check.pinned, true);
      const moved = CANONICAL_TOKEN_NAMES.filter((name) => compiled.tokens[name] !== base.tokens[name]);
      assert.deepEqual(moved, [`${token}-fg`]);
    });
  }

  it("a text-only pin: red savings text on the derived tint, below AA, is kept and flagged", () => {
    const compiled = compileBrandTheme(withInput("roles.savings", { fg: "#FF4D4D" }));
    assert.equal(compiled.tokens["savings-bg"], base.tokens["savings-bg"]);
    const check = findCheck(compiled, "savings-fg", "savings-bg");
    assert.deepEqual({ pinned: check.pinned, passed: check.passed }, { pinned: true, passed: false });
  });

  const OPTIONAL = [
    ["chip", "chip", "surface"],
    ["countdown", "countdown-tile", "bg"],
    ["banner", "banner", "ink"],
    ["selected.banner", "banner-selected", "ink"],
  ];
  for (const [role, token, fallback] of OPTIONAL) {
    it(`roles.${role} { fg } declares only --ec-${token}-fg, checked on the fill the kit falls back to`, () => {
      const compiled = compileBrandTheme(withInput(`roles.${role}`, { fg: "#FFFFFF" }));
      assert.deepEqual(Object.keys(compiled.optionalTokens), [`${token}-fg`]);
      assertSameColor(compiled.optionalTokens[`${token}-fg`], "#FFFFFF", `--ec-${token}-fg`);
      assert.ok(!compiled.css.includes(`--ec-${token}-bg:`));
      assert.deepEqual(Object.keys(compiled.tokens).filter((name) => compiled.tokens[name] !== base.tokens[name]), []);
      const check = findCheck(compiled, `${token}-fg`, fallback);
      assert.equal(check.pinned, true);
    });
  }

  it("validates: { fg } is accepted, {} and a bad fg are not", () => {
    assert.equal(validateBrandConfig(withInput("roles.sale", { fg: "#FFFFFF" })).valid, true);
    assert.equal(validateBrandConfig(withInput("roles.chip", { fg: "#FFFFFF" })).valid, true);
    assert.equal(validateBrandConfig(withInput("roles.sale", {})).valid, false);
    assert.equal(validateBrandConfig(withInput("roles.sale", { fg: 7 })).valid, false);
  });
});

describe("brand.json v2: pinned pairs below AA", () => {
  it("a pinned CTA pair below AA is used as given and reported with pinned: true", () => {
    const compiled = compileBrandTheme(withInput("roles.cta", { bg: "#22C55E", fg: "#FFFFFF" }));
    assertSameColor(compiled.tokens["cta-bg"], "#22C55E", "cta-bg");
    assertSameColor(compiled.tokens["cta-fg"], "#FFFFFF", "cta-fg");
    const check = findCheck(compiled, "cta-fg", "cta-bg");
    assert.equal(check.pinned, true);
    assert.equal(check.passed, false);
    assert.ok(check.ratio < 4.5 && check.ratio > 2.2 && check.ratio < 2.4, String(check.ratio));
    assert.equal(compiled.contrastReport.allPassed, false);
    assert.deepEqual(compiled.repairs, base.repairs, "a pin is never repaired");
  });

  it("a pinned ring below 3:1 is not mapped to the brand ink", () => {
    const compiled = compileBrandTheme(withInput("roles.selected.ring", "#B6F000"));
    const check = findCheck(compiled, "selected-border", "bg");
    assert.deepEqual({ pinned: check.pinned, passed: check.passed }, { pinned: true, passed: false });
    assertSameColor(compiled.tokens["selected-border"], "#B6F000", "selected-border");
  });

  it("the CTA fill is not moved off the brand when its text is pinned", () => {
    const moved = compileBrandTheme({ ...BASE, colors: { ...BASE.colors, brand: "#008900" } });
    assert.notEqual(moved.tokens["cta-bg"], "var(--ec-brand)", "this brand needs the v1 chip repair");
    const pinned = compileBrandTheme({
      ...BASE,
      colors: { ...BASE.colors, brand: "#008900" },
      roles: { cta: { bg: "#008900" } },
    });
    assertSameColor(pinned.tokens["cta-bg"], "#008900", "cta-bg");
  });

  it("no check carries a pinned key without pins", () => {
    for (const check of allChecks(base)) assert.equal("pinned" in check, false);
  });
});

describe("brand.json v2: button, type and frame inputs", () => {
  const cases = [
    ["geometry.buttonRadius", "pill", "radius-button", "9999px", "var(--ec-radius)"],
    ["geometry.buttonRadius", 3, "radius-button", "3px", "var(--ec-radius)"],
    ["typography.buttonCase", "uppercase", "case-button", "uppercase", "none"],
    ["typography.displayWeight", 400, "weight-display", "400", "700"],
    ["geometry.pageMax", 1280, "page-max", "1280px", "1140px"],
    ["geometry.borderTone", "ink", "border-strong", "var(--ec-ink)", "color-mix(in oklab, var(--ec-ink) 44%, var(--ec-bg))"],
    ["typography.typeScale", "display", "text-h2", "clamp(28px, 16px + 2.1vw, 46px)", "clamp(24px, 19px + 1.4vw, 34px)"],
    ["geometry.shadowStyle", "hard", "shadow-md", "4px 4px 0 var(--ec-ink)", base.tokens["shadow-md"]],
    ["typography.buttonWeight", 800, "cta-weight", "800", undefined],
    ["typography.fontUi", '"Trebuchet MS", sans-serif', "font-ui", '"Trebuchet MS", sans-serif', undefined],
    ["roles.cta.shadow", "md", "cta-shadow", "var(--ec-shadow-md)", undefined],
  ];
  for (const [path, value, token, expected, unset] of cases) {
    it(`${path}: ${JSON.stringify(value)} sets --ec-${token}; unset keeps the old value`, () => {
      assert.equal(tokenValue(base, token), unset);
      assert.equal(tokenValue(compileBrandTheme(withInput(path, value)), token), expected);
    });
  }

  it("pill buttons leave an 8px radius scale alone", () => {
    const compiled = compileBrandTheme(withInput("geometry.buttonRadius", "pill"));
    assert.equal(compiled.tokens.radius, "8px");
    assert.equal(compiled.tokens["radius-badge"], base.tokens["radius-badge"]);
    assert.equal(compiled.tokens["radius-card"], base.tokens["radius-card"]);
  });

  it("hard shadows are three solid ink offsets; ink frames keep empty stars soft", () => {
    const hard = compileBrandTheme(withInput("geometry.shadowStyle", "hard"));
    assert.deepEqual(
      [hard.tokens["shadow-sm"], hard.tokens["shadow-md"], hard.tokens["shadow-lg"]],
      ["2px 2px 0 var(--ec-ink)", "4px 4px 0 var(--ec-ink)", "6px 6px 0 var(--ec-ink)"],
    );
    const ink = compileBrandTheme(withInput("geometry.borderTone", "ink"));
    assert.equal(ink.tokens["star-empty"], base.tokens["border-strong"]);
    assert.equal(findCheck(ink, "border-strong", "bg").passed, true);
  });
});

describe("brand.json v2: old files compile the same", () => {
  const frozen = readJson("fixtures/v1-token-maps.json");
  const inputs = readJson("fixtures/v1-inputs.json");
  const configs = {
    ...Object.fromEntries(PRESET_IDS.map((id) => [`preset: ${id}`, PRESETS[id]])),
    ...inputs,
  };
  const SELECTED_FILL = "color-mix(in oklab, var(--ec-brand) 2.5%, var(--ec-bg))";

  it("covers the 6 presets, 3 blueprint examples and 5 adversarial brands", () => {
    assert.deepEqual(Object.keys(configs).sort(), Object.keys(frozen).sort());
    assert.equal(Object.keys(frozen).length, 14);
  });

  // Wave 6 readability floors: a derived brand or accent ink also holds AA on its own tint,
  // and a hairline holds 1.22:1 on the page. Presets already met both, so only other brands move.
  // Wave 8: the compare-at price also holds AA on the urgent fill; the presets meet it already.
  const FLOOR_TOKENS = ["brand-ink", "accent-ink", "border", "compare-at"];

  for (const [id, config] of Object.entries(configs)) {
    it(`${id}: same token map as v1, bar the chosen-card fill default and the readability floors`, () => {
      const compiled = compileBrandTheme(config);
      assert.equal(frozen[id]["selected-bg"], "var(--ec-brand-subtle)");
      const floorFree = (tokens) => Object.fromEntries(Object.entries(tokens).filter(([name]) => !FLOOR_TOKENS.includes(name)));
      assert.deepEqual(floorFree(compiled.tokens), floorFree({ ...frozen[id], "selected-bg": SELECTED_FILL }));
      if (id.startsWith("preset: ")) for (const name of FLOOR_TOKENS) assert.equal(compiled.tokens[name], frozen[id][name]);
      for (const [fg, bg] of [["brand-ink", "brand-subtle"], ["accent-ink", "accent-subtle"]]) {
        assert.ok(findCheck(compiled, fg, bg).passed, `${fg} on ${bg}`);
      }
      assert.deepEqual(compiled.optionalTokens, {});
      assert.ok(!compiled.css.includes("Optional roles"));
      assert.match(compiled.css, /79 flat --ec-\* tokens\. Do not hand-edit\./);
      for (const check of allChecks(compiled)) assert.equal("pinned" in check, false);
    });
  }
});

describe("brand.json v2: validation", () => {
  const rejected = [
    ["roles.unknown", "#111111"],
    ["roles.cta.glow", "#111111"],
    ["roles.selected.border", "#111111"],
    ["roles.promo.gradient", "#111111"],
    ["roles.promo.bg", { angle: 90, stops: ["#111111", "#222222"], type: "radial" }],
    ["roles.promo.bg", { stops: ["#111111"] }],
    ["roles.promo.bg", { angle: 400, stops: ["#111111", "#222222"] }],
    ["roles.cta.bg", { stops: ["#111111"] }],
    ["roles.sale", {}],
    ["roles.sale", { bg: "#111111", hover: "#222222" }],
    ["roles.cta.shadow", "xl"],
    ["roles.selected.shadow", "xl"],
    ["roles.selected.banner", { bg: 7, fg: "#FFFFFF" }],
    ["typography.optionCase", "capitalize"],
    ["roles.star", 7],
    ["typography.fontHeading", "Georgia, serif"],
    ["typography.buttonWeight", 650.5],
    ["typography.displayWeight", 1000],
    ["typography.buttonCase", "capitalize"],
    ["geometry.buttonShape", "pill"],
    ["geometry.buttonRadius", "round"],
    ["geometry.buttonRadius", 40],
    ["geometry.borderTone", "brand"],
    ["geometry.pageMax", 1600],
    ["geometry.shadowStyle", "brutal"],
  ];
  for (const [path, value] of rejected) {
    it(`rejects ${path} = ${JSON.stringify(value)}`, () => {
      const config = withInput(path, value);
      assert.equal(validateBrandConfig(config).valid, false);
      assert.throws(() => compileBrandTheme(config), /Invalid BrandConfig/);
    });
  }

  it("still rejects an unknown top-level key", () => {
    const result = validateBrandConfig({ ...BASE, themeOverrides: { "--ec-brand": "#000" } });
    assert.equal(result.valid, false);
    assert.deepEqual(result.errors, ['Unknown property "themeOverrides"']);
  });
});

describe("brand.json v2: optional token registry", () => {
  it("is capped, flat, and apart from the 79 core names", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.ok(OPTIONAL_TOKEN_NAMES.length <= MAX_OPTIONAL_TOKENS);
    assert.equal(new Set(OPTIONAL_TOKEN_NAMES).size, OPTIONAL_TOKEN_NAMES.length);
    for (const name of OPTIONAL_TOKEN_NAMES) assert.ok(!CANONICAL_TOKEN_NAMES.includes(name), name);
    const known = readJson("../dist/known-tokens.json");
    assert.equal(known.count, 79);
    assert.deepEqual(known.optional, OPTIONAL_TOKEN_NAMES.map((name) => `--ec-${name}`));
  });

  it("declares an optional token only when its input is set, after the 79, in registry order", () => {
    const one = compileBrandTheme(withInput("roles.headingInk", "#1F3D2B"));
    assert.deepEqual(Object.keys(one.optionalTokens), ["heading-ink"]);
    assert.equal(Object.keys(one.tokens).length, 79);
    assert.match(one.css, /79 flat --ec-\* tokens \+ 1 optional\./);
    assert.ok(one.css.indexOf("/* 9. Optional roles (1) */") > one.css.indexOf("--ec-ease-spring:"));
    assert.equal(one.css.replace(/\n\n {2}\/\* 9\. Optional roles \(1\) \*\/\n {2}--ec-heading-ink: [^\n]+/, "").replace(" + 1 optional", ""), base.css);

    const every = compileBrandTheme({
      ...BASE,
      typography: {
        ...BASE.typography,
        fontUi: "system-ui, sans-serif",
        buttonWeight: 700,
        optionCase: "uppercase",
        labelCase: "none",
        uiWeight: 400,
        fontControl: "ui-monospace, monospace",
        fontAccent: "Georgia, serif",
        fontCta: "Impact, sans-serif",
        sizes: { cta: { min: 18, max: 22 } },
        leadings: { hero: 0.9, h1: 0.95, h2: 0.98, h3: 1 },
      },
      geometry: { ...BASE.geometry, ctaHeight: 64 },
      roles: {
        cta: { bg: { stops: ["#FA500A", "#FDC229"] }, border: "#141414", shadow: "lg", disabled: { bg: "#E4E4E7", fg: "#52525B" }, chip: { bg: "#7A2A00", compare: "#FFD9C2" } },
        bandTint: "#FFE9A8",
        option: "#FAF7F1",
        banner: { bg: "#163F35" },
        selected: { fg: "#141414", mark: "#0E7C3A", shadow: "sm", banner: "#0EA5E9", width: 1, ring: "#B6F000" },
        headingInk: "#1F3D2B",
        highlight: "#D6336C",
        mark: "#FFE9A8",
        chip: "#EAF0F7",
        countdown: "#141414",
        promo: { bg: "#0B2A4A", title: "#C8FF2E" },
        ctaAlt: { bg: "#FFCC2F", hover: "#F0B800" },
        control: { track: "#E7E6DD", fg: "#3F424D", thumb: "#FFFFFF", thumbShadow: "none", thumbBorder: "#141414" },
        accentBadge: "#297851",
        info: "#33498E",
        brandInkOnDark: "#9CC8FF",
        ctaSecondary: { bg: "#F4E3C9" },
        shadowHard: "#0A1912",
        bodyInk: "#333333",
        eyebrowInk: "#B4471B",
        alertInk: "#C2261A",
        savingsInk: "#B4471B",
        rule: "#141414",
      },
    });
    // A scoped shadow goes out under one name or the other, never both.
    assert.deepEqual(Object.keys(every.optionalTokens), OPTIONAL_TOKEN_NAMES.filter((name) => name !== "cta-primary-shadow"));
  });

  it("gives a pinned chip, tile or promo fill a text colour that holds AA", () => {
    const compiled = compileBrandTheme({ ...BASE, roles: { chip: "#141414", countdown: "#FFD60A", promo: { bg: "#FFE9A8" } } });
    for (const [fg, bg] of [["chip-fg", "chip-bg"], ["countdown-tile-fg", "countdown-tile-bg"], ["promo-fg", "promo-bg"]]) {
      const check = findCheck(compiled, fg, bg);
      assert.ok(check.passed && check.pinned, `${fg}/${bg} ${check.ratio}`);
    }
  });

  it("compileShadowCss keeps an optional read's fallback and expands the core token inside it", () => {
    const shadow = compileShadowCss(".ec-root h2 { color: var(--ec-heading-ink, var(--ec-ink)); }", base.tokens);
    assert.match(shadow, /color: var\(--ec-heading-ink, var\(--ec-ink, oklch\([^)]+\)\)\);/);
    assert.throws(() => compileShadowCss(".ec-root h2 { color: var(--ec-heading-ink); }", base.tokens), /unknown token/);
  });
});

describe("brand.json v2: JSON schema and public stress brands", () => {
  const dir = join(here, "fixtures/brands");
  const fixtures = Object.fromEntries(
    readdirSync(dir)
      .filter((file) => file.endsWith(".brand.json"))
      .map((file) => [file, JSON.parse(readFileSync(join(dir, file), "utf8"))]),
  );
  const schema = readJson("../dist/brand.schema.json");

  /** Every key a brand.json uses must be a property the JSON schema lists (objects reached through anyOf included). */
  function assertKeysInSchema(value, node, path) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return;
    const shape = node.properties ? node : (node.anyOf ?? []).find((option) => option.properties);
    assert.ok(shape, `${path}: schema has no object shape`);
    for (const [key, child] of Object.entries(value)) {
      assert.ok(shape.properties[key], `${path}.${key} is not in brand.schema.json`);
      assertKeysInSchema(child, shape.properties[key], `${path}.${key}`);
    }
  }

  it("the emitted schema equals BRAND_JSON_SCHEMA and lists every v2 field", () => {
    assert.deepEqual(schema, JSON.parse(JSON.stringify(BRAND_JSON_SCHEMA)));
    assert.deepEqual(Object.keys(schema.properties.roles.properties).sort(), [
      "accent", "accentBadge", "alertInk", "bandTint", "banner", "bodyInk", "border", "brandFg", "brandInk", "brandInkOnDark", "chip", "compareAt", "control",
      "countdown", "cta", "ctaAlt", "ctaSecondary", "darkSurface", "eyebrowInk", "headingInk", "highlight", "info", "inkMuted", "mark", "metaInk", "option",
      "popular", "positive", "promo", "rule", "sale", "savings", "savingsInk", "selected", "shadowHard", "star", "surfaceAlt", "urgent",
    ]);
    for (const key of ["fontUi", "displayWeight", "buttonWeight", "buttonCase", "optionCase"]) assert.ok(schema.properties.typography.properties[key], key);
    for (const key of ["buttonRadius", "borderTone", "pageMax"]) assert.ok(schema.properties.geometry.properties[key], key);
    assert.ok(schema.properties.typography.properties.typeScale.enum.includes("display"));
    assert.ok(schema.properties.geometry.properties.shadowStyle.enum.includes("hard"));
    assert.equal(schema.additionalProperties, false);
    assert.equal(schema.properties.roles.additionalProperties, false);
  });

  it("there are 3 fixtures and none is a preset", () => {
    assert.deepEqual(Object.keys(fixtures).sort(), ["stress-calm.brand.json", "stress-night.brand.json", "stress-pop.brand.json"]);
  });

  for (const [file, config] of Object.entries(fixtures)) {
    it(`${file} validates, fits the JSON schema and compiles`, () => {
      assert.deepEqual(validateBrandConfig(config), { valid: true, errors: [] });
      assertKeysInSchema(config, schema, file);
      const compiled = compileBrandTheme(config);
      assert.equal(Object.keys(compiled.tokens).length, 79);
      assert.ok(Object.keys(compiled.optionalTokens).length >= 9);
      for (const check of allChecks(compiled)) {
        assert.ok(check.passed || check.pinned, `${file}: ${check.fg}/${check.bg} fails without a pin (${check.ratio})`);
      }
      for (const [name, value] of Object.entries({ ...compiled.tokens, ...compiled.optionalTokens })) {
        assert.ok(compiled.css.includes(`  --ec-${name}: ${value};`), name);
      }
    });
  }

  it("together the fixtures use every v2 input", () => {
    const used = new Set();
    const walk = (value, path) => {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return used.add(path);
      for (const [key, child] of Object.entries(value)) walk(child, path ? `${path}.${key}` : key);
    };
    for (const config of Object.values(fixtures)) {
      walk(config.roles, "roles");
      walk(config.typography, "typography");
      walk(config.geometry, "geometry");
    }
    const expected = [
      "roles.cta.bg", "roles.cta.fg", "roles.cta.border", "roles.cta.shadow",
      "roles.surfaceAlt", "roles.bandTint",
      "roles.selected.ring", "roles.selected.fill", "roles.selected.fg", "roles.selected.mark", "roles.selected.shadow",
      "roles.selected.banner.bg", "roles.selected.banner.fg", "roles.option", "roles.banner.bg",
      "roles.sale", "roles.sale.bg", "roles.sale.fg", "roles.savings.bg", "roles.savings.fg",
      "roles.urgent", "roles.urgent.bg", "roles.urgent.fg", "roles.positive", "roles.positive.bg", "roles.positive.fg",
      "roles.popular", "roles.popular.bg", "roles.popular.fg",
      "roles.star", "roles.headingInk", "roles.highlight", "roles.mark",
      "roles.chip", "roles.chip.bg", "roles.chip.fg", "roles.countdown", "roles.countdown.bg", "roles.countdown.fg",
      "roles.promo.bg", "roles.promo.bg.angle", "roles.promo.bg.stops", "roles.promo.fg", "roles.promo.title",
      "typography.fontUi", "typography.displayWeight", "typography.buttonWeight", "typography.buttonCase",
      "typography.optionCase", "geometry.buttonRadius", "geometry.borderTone", "geometry.pageMax",
    ];
    assert.deepEqual(expected.filter((path) => !used.has(path)), []);
    const values = Object.values(fixtures);
    assert.ok(values.some((c) => c.typography.typeScale === "display"));
    assert.ok(values.some((c) => c.geometry.shadowStyle === "hard"));
    assert.ok(values.some((c) => c.geometry.buttonRadius === "pill" && c.geometry.radius === 8), "pill buttons on radius 8");
    assert.ok(values.some((c) => typeof c.geometry.buttonRadius === "number"));
  });

  it("stress-pop shows the five headline cases", () => {
    const compiled = compileBrandTheme(fixtures["stress-pop.brand.json"]);
    assert.equal(compiled.tokens["radius-button"], "9999px");
    assert.equal(compiled.tokens.radius, "8px");
    assert.equal(compiled.tokens["shadow-sm"], "2px 2px 0 var(--ec-ink)");
    const cta = findCheck(compiled, "cta-fg", "cta-bg");
    assert.deepEqual({ pinned: cta.pinned, passed: cta.passed }, { pinned: true, passed: false });
    assertSameColor(compiled.optionalTokens["band-tint"], "#FFE9A8", "band-tint");
    assert.notEqual(compiled.optionalTokens["band-tint"], compiled.tokens.surface);
    assert.match(compiled.optionalTokens["promo-bg"], /^linear-gradient\(90deg, oklch\(/);
  });
});

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import {
  CANONICAL_TOKEN_NAMES,
  COLOR_TOKEN_NAMES,
  MAX_TOKENS,
  PRESET_IDS,
  PRESETS,
  compileBrandTheme,
  compileShadowCss,
  generateTailwindThemeCss,
  oklchContrast,
  oklchToHex,
  oklchToSrgb,
  parseColor,
  srgbToOklch,
  validateBrandConfig,
  wcagContrast,
} from "../dist/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgDir = resolve(__dirname, "..");
const repoRoot = resolve(pkgDir, "..", "..");

describe("Schema validation", () => {
  it("accepts minimal 8-input BrandConfig with defaults", () => {
    const minimal = {
      colors: {
        brand: "#0B4F9C",
        accent: "#0D9488",
        surface: "#FFFFFF",
        ink: "#0F172A",
      },
      typography: {
        fontDisplay: "system-ui, sans-serif",
        fontBody: "system-ui, sans-serif",
      },
      geometry: { radius: 8 },
      density: "default",
    };
    const res = validateBrandConfig(minimal);
    assert.equal(res.valid, true);
    const compiled = compileBrandTheme(minimal);
    assert.equal(compiled.config.geometry.borderWidth, 1);
    assert.equal(compiled.config.geometry.shadowStyle, "subtle");
    assert.equal(compiled.config.motion, "snappy");
    assert.equal(compiled.contrastReport.allPassed, true);
  });

  it("rejects out-of-range radius, missing required keys, and unknown fields", () => {
    const invalid = {
      colors: { brand: "#000", accent: "#fff", surface: "#fff", ink: "#000", extra: "#111" },
      typography: { fontDisplay: "sans-serif", fontBody: "sans-serif" },
      geometry: { radius: 40, borderWidth: 3 },
      density: "huge",
    };
    const res = validateBrandConfig(invalid);
    assert.equal(res.valid, false);
    assert.ok(res.errors.length >= 4);
  });
});

describe("Color math & WCAG 2.1 contrast", () => {
  it("parses #hex, rgb(), hsl(), oklch(), and oklab() consistently", () => {
    const fromHex = parseColor("#0B4F9C");
    const fromRgb = parseColor("rgb(11, 79, 156)");
    const fromRgbSpace = parseColor("rgb(11 79 156 / 100%)");
    const fromHsl = parseColor("hsl(212, 87%, 33%)");
    const fromOklch = parseColor(`oklch(${(fromHex.l * 100).toFixed(2)}% ${fromHex.c.toFixed(4)} ${fromHex.h.toFixed(1)})`);

    assert.equal(oklchToHex(fromHex), "#0b4f9c");
    assert.equal(oklchToHex(fromRgb), "#0b4f9c");
    assert.equal(oklchToHex(fromRgbSpace), "#0b4f9c");
    assert.ok(Math.abs(fromHex.l - fromHsl.l) < 0.02);
    assert.ok(Math.abs(fromHex.l - fromOklch.l) < 0.002);
    assert.ok(Math.abs(fromHex.h - fromOklch.h) < 0.5);
  });

  it("computes exact WCAG 2.1 contrast ratios", () => {
    assert.equal(Number(wcagContrast([0, 0, 0], [1, 1, 1]).toFixed(2)), 21);
    assert.equal(Number(wcagContrast([1, 1, 1], [1, 1, 1]).toFixed(2)), 1);
    const srgb = oklchToSrgb(srgbToOklch([0.2, 0.5, 0.8]));
    assert.ok(Math.abs(srgb[0] - 0.2) < 0.005);
    assert.ok(Math.abs(srgb[1] - 0.5) < 0.005);
    assert.ok(Math.abs(srgb[2] - 0.8) < 0.005);
  });
});

describe("Token ceiling & 6 DTC presets", () => {
  it("enforces exactly 79 canonical tokens (<= 80 ceiling)", () => {
    assert.equal(CANONICAL_TOKEN_NAMES.length, 79);
    assert.ok(CANONICAL_TOKEN_NAMES.length <= MAX_TOKENS);
    assert.equal(new Set(CANONICAL_TOKEN_NAMES).size, 79);
  });

  for (const id of PRESET_IDS) {
    it(`preset "${id}" passes WCAG AA (>=4.5:1 text, >=3.0:1 UI) and matches themes/${id}/brand.json`, () => {
      const diskJson = JSON.parse(
        readFileSync(join(repoRoot, "themes", id, "brand.json"), "utf8"),
      );
      assert.deepEqual(diskJson, PRESETS[id]);

      const compiled = compileBrandTheme(diskJson);
      assert.equal(Object.keys(compiled.tokens).length, 79);
      assert.equal(
        compiled.contrastReport.allPassed,
        true,
        `Contrast failures in ${id}: ${JSON.stringify(
          [...compiled.contrastReport.text, ...compiled.contrastReport.ui].filter((c) => !c.passed),
        )}`,
      );

      for (const check of compiled.contrastReport.text) {
        assert.ok(check.ratio >= 4.5, `${id} text ${check.fg}/${check.bg} = ${check.ratio}`);
      }
      for (const check of compiled.contrastReport.ui) {
        assert.ok(check.ratio >= 3.0, `${id} ui ${check.fg}/${check.bg} = ${check.ratio}`);
      }
    });
  }

  it("wireframe preset is pure grayscale (chroma 0), zero shadows, zero motion", () => {
    const wf = compileBrandTheme(PRESETS.wireframe);
    assert.equal(wf.isWireframe, true);
    for (const token of COLOR_TOKEN_NAMES) {
      assert.equal(
        wf.resolvedOklch[token].c,
        0,
        `Wireframe --ec-${token} must have chroma 0`,
      );
    }
    assert.equal(wf.tokens["shadow-sm"], "none");
    assert.equal(wf.tokens["shadow-md"], "none");
    assert.equal(wf.tokens["shadow-lg"], "none");
    assert.equal(wf.tokens["duration-fast"], "0ms");
    assert.equal(wf.tokens["duration-base"], "0ms");
  });

  it("dark-tech preset compiles dark color-scheme and passes all contrast gates", () => {
    const dt = compileBrandTheme(PRESETS["dark-tech"]);
    assert.equal(dt.isDark, true);
    assert.match(dt.css, /color-scheme:\s*dark;/);
    assert.equal(dt.contrastReport.allPassed, true);
    assert.ok(oklchContrast(dt.resolvedOklch["brand-fg"], dt.resolvedOklch.brand) >= 12);
  });

  it("editorial preset reverses hover direction for near-black brand and squares all radii", () => {
    const ed = compileBrandTheme(PRESETS.editorial);
    assert.match(ed.tokens["brand-hover"], /\+ 0\.09/);
    assert.equal(ed.tokens.radius, "0px");
    assert.equal(ed.tokens["case-button"], "uppercase");
  });
});

describe("Adversarial contrast auto-repair", () => {
  const stressCases = [
    { name: "neon yellow CTA", brand: "#FFFF00", accent: "#00FFCC", surface: "#FFFFFF", ink: "#111111" },
    { name: "pastel mint CTA", brand: "#A7F3D0", accent: "#FDE68A", surface: "#FFFFFF", ink: "#111827" },
    { name: "mid-tone orange trap", brand: "#F59E0B", accent: "#2EA8A8", surface: "#FFFFFF", ink: "#1E293B" },
    { name: "weak gray ink", brand: "#3B82F6", accent: "#EC4899", surface: "#FFFFFF", ink: "#9CA3AF" },
    { name: "dark ground mid-tone", brand: "#3B82F6", accent: "#10B981", surface: "#090B10", ink: "#888888" },
  ];

  for (const tc of stressCases) {
    it(`auto-repairs ${tc.name} to 100% WCAG AA pass`, () => {
      const compiled = compileBrandTheme({
        colors: { brand: tc.brand, accent: tc.accent, surface: tc.surface, ink: tc.ink },
        typography: { fontDisplay: "system-ui, sans-serif", fontBody: "system-ui, sans-serif" },
        geometry: { radius: 22 },
        density: "default",
      });
      assert.equal(compiled.contrastReport.allPassed, true);
      assert.equal(compiled.tokens["radius-button"], "9999px");
      assert.equal(compiled.tokens["radius-badge"], "9999px");
    });
  }
});

describe("Three-target bridges & dist artifacts", () => {
  it("generates Tailwind v4 @theme inline bridge", () => {
    const tw = generateTailwindThemeCss();
    assert.match(tw, /@theme inline \{/);
    for (const expected of [
      "--color-brand: var(--ec-brand);",
      "--color-brand-fg: var(--ec-brand-fg);",
      "--color-surface-alt: var(--ec-surface);",
      "--color-dark: var(--ec-dark-surface);",
      "--color-line: var(--ec-border);",
      "--radius-card: var(--ec-radius-card);",
      "--radius-btn: var(--ec-radius-button);",
      "--radius-pill: var(--ec-radius-badge);",
    ]) {
      assert.ok(tw.includes(expected), `Missing Tailwind mapping: ${expected}`);
    }
  });

  it("compiles theme css with --ec-cta-bg", () => {
    assert.match(compileBrandTheme(PRESETS["warm-organic"]).css, /--ec-cta-bg:/);
  });

  it("compiles Shadow DOM :host CSS with recursive var() fallbacks and zero --ec-* declarations", () => {
    const wf = compileBrandTheme(PRESETS.wireframe);
    const input = `.ec-root { color: var(--ec-ink); } .ec-root[data-checked] { border: var(--ec-border-width) solid var(--ec-selected-border); }`;
    const shadow = compileShadowCss(input, wf.tokens);
    assert.match(shadow, /:host\s*\{/);
    assert.match(shadow, /:host\(:where\(\[data-checked\], :checked, :has\(> input:checked\)\)\)/);
    assert.match(shadow, /var\(--ec-selected-border,\s*var\(--ec-brand,/);
    assert.equal(/[{;\s]--ec-[a-z0-9-]+\s*:/.test(shadow), false);

    assert.throws(
      () => compileShadowCss(".ec-root { --ec-brand: #000; }", wf.tokens),
      /INVARIANT VIOLATION/,
    );
    assert.throws(
      () => compileShadowCss(".ec-root { color: var(--ec-does-not-exist); }", wf.tokens),
      /unknown token/,
    );
  });

  it("emits all required dist files", () => {
    const required = [
      "dist/tokens.css",
      "dist/roles.css",
      "dist/tailwind-theme.css",
      "dist/shadow.css",
      "dist/themes.json",
      "dist/known-tokens.json",
      "dist/brand.schema.json",
      ...PRESET_IDS.map((id) => `dist/themes/${id}.css`),
    ];
    for (const rel of required) {
      assert.equal(existsSync(join(pkgDir, rel)), true, `Missing dist artifact: ${rel}`);
    }
    const known = JSON.parse(readFileSync(join(pkgDir, "dist/known-tokens.json"), "utf8"));
    assert.equal(known.count, 79);
    assert.equal(known.tokens.length, 79);
  });
});

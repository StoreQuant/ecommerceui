#!/usr/bin/env node
/**
 * Build script for @ecommerceui/tokens (zero external npm dependencies, pure Node 22+ ESM).
 *
 * Emits into packages/tokens/dist/:
 *   - schema.js, color-math.js, compiler.js, presets.js, index.js (type-stripped ESM)
 *   - tokens.css (wireframe default fallback)
 *   - roles.css (validated Baseline Widely Available .ec-* role classes)
 *   - tailwind-theme.css (Tailwind v4 @theme inline bridge)
 *   - shadow.css (zero-declaration Shadow DOM :host build of roles.css)
 *   - themes/<id>.css (all 6 DTC brand presets)
 *   - themes.json (runtime preset map + compiled CSS + metadata for apps/web)
 *   - known-tokens.json (canonical 79 --ec-* token names, asserts <= 80, plus the optional token names)
 *   - brand.schema.json (JSON Schema 2020-12 for brand.json)
 */

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgDir = resolve(__dirname, "..");
const repoRoot = resolve(pkgDir, "..", "..");
const srcDir = join(pkgDir, "src");
const distDir = join(pkgDir, "dist");
const distThemesDir = join(distDir, "themes");
const themesDir = join(repoRoot, "themes");

const TS_MODULES = ["schema", "color-math", "compiler", "presets", "index"];

// Clean & recreate dist/
rmSync(distDir, { recursive: true, force: true });
mkdirSync(distThemesDir, { recursive: true });

// 1. Transpile src/*.ts -> dist/*.js via built-in Node stripTypeScriptTypes
for (const mod of TS_MODULES) {
  const tsPath = join(srcDir, `${mod}.ts`);
  const source = readFileSync(tsPath, "utf8");
  const js = stripTypeScriptTypes(source, { mode: "strip" });
  writeFileSync(join(distDir, `${mod}.js`), js, "utf8");
}

// 2. Dynamically import the compiled ESM package
const tokensPkg = await import(pathToFileURL(join(distDir, "index.js")).href);
const {
  BRAND_JSON_SCHEMA,
  CANONICAL_TOKEN_NAMES,
  MAX_OPTIONAL_TOKENS,
  MAX_TOKENS,
  OPTIONAL_TOKEN_NAMES,
  PRESET_IDS,
  PRESET_METADATA,
  PRESETS,
  compileBrandTheme,
  compileShadowCss,
  generateTailwindThemeCss,
} = tokensPkg;

// Hard ceiling assertion
if (CANONICAL_TOKEN_NAMES.length > MAX_TOKENS) {
  throw new Error(
    `Token ceiling exceeded: ${CANONICAL_TOKEN_NAMES.length} > ${MAX_TOKENS}. Remove a token before adding one.`,
  );
}

if (OPTIONAL_TOKEN_NAMES.length > MAX_OPTIONAL_TOKENS) {
  throw new Error(
    `Optional token cap exceeded: ${OPTIONAL_TOKEN_NAMES.length} > ${MAX_OPTIONAL_TOKENS}. Remove one before adding one.`,
  );
}
const clash = OPTIONAL_TOKEN_NAMES.filter((name) => CANONICAL_TOKEN_NAMES.includes(name));
if (clash.length > 0) {
  throw new Error(`Optional tokens repeat core names: ${clash.join(", ")}`);
}

// 3. Compile all 6 presets from themes/<id>/brand.json and verify lockstep with PRESETS
const themesMap = {};
let wireframeCompiled = null;

for (const id of PRESET_IDS) {
  const jsonPath = join(themesDir, id, "brand.json");
  const diskConfig = JSON.parse(readFileSync(jsonPath, "utf8"));
  const inlineConfig = PRESETS[id];

  if (JSON.stringify(diskConfig) !== JSON.stringify(inlineConfig)) {
    throw new Error(
      `Preset drift detected for "${id}": themes/${id}/brand.json differs from packages/tokens/src/presets.ts`,
    );
  }

  const compiled = compileBrandTheme(diskConfig);
  if (!compiled.contrastReport.allPassed) {
    const failed = [
      ...compiled.contrastReport.text.filter((c) => !c.passed),
      ...compiled.contrastReport.ui.filter((c) => !c.passed),
    ];
    throw new Error(
      `WCAG contrast failure in preset "${id}": ${failed.map((f) => `${f.fg}/${f.bg}=${f.ratio.toFixed(2)}:1`).join(", ")}`,
    );
  }

  if (id === "wireframe") {
    wireframeCompiled = compiled;
  }

  writeFileSync(join(distThemesDir, `${id}.css`), compiled.css, "utf8");

  themesMap[id] = {
    ...PRESET_METADATA[id],
    isDark: compiled.isDark,
    isWireframe: compiled.isWireframe,
    config: diskConfig,
    css: compiled.css,
    tokens: compiled.tokens,
    repairs: compiled.repairs,
    minTextContrast: Number(
      Math.min(...compiled.contrastReport.text.map((c) => c.ratio)).toFixed(2),
    ),
    minUiContrast: Number(Math.min(...compiled.contrastReport.ui.map((c) => c.ratio)).toFixed(2)),
  };
}

// 4. Emit default tokens.css (Wireframe-first safety net), roles.css, tailwind-theme.css, shadow.css
writeFileSync(join(distDir, "tokens.css"), wireframeCompiled.css, "utf8");

const rolesCss = readFileSync(join(srcDir, "roles.css"), "utf8");
writeFileSync(join(distDir, "roles.css"), rolesCss, "utf8");

const tailwindThemeCss = generateTailwindThemeCss();
writeFileSync(join(distDir, "tailwind-theme.css"), tailwindThemeCss, "utf8");

const shadowCss = compileShadowCss(rolesCss, wireframeCompiled.tokens);
writeFileSync(join(distDir, "shadow.css"), shadowCss, "utf8");

// 5. Emit themes.json, known-tokens.json, brand.schema.json
writeFileSync(
  join(distDir, "themes.json"),
  `${JSON.stringify(
    {
      defaultPreset: "wireframe",
      presetOrder: [...PRESET_IDS],
      tokenCount: CANONICAL_TOKEN_NAMES.length,
      themes: themesMap,
    },
    null,
    2,
  )}\n`,
  "utf8",
);

writeFileSync(
  join(distDir, "known-tokens.json"),
  `${JSON.stringify(
    {
      count: CANONICAL_TOKEN_NAMES.length,
      maxTokens: MAX_TOKENS,
      tokens: CANONICAL_TOKEN_NAMES.map((name) => `--ec-${name}`),
      maxOptional: MAX_OPTIONAL_TOKENS,
      optional: OPTIONAL_TOKEN_NAMES.map((name) => `--ec-${name}`),
    },
    null,
    2,
  )}\n`,
  "utf8",
);

writeFileSync(
  join(distDir, "brand.schema.json"),
  `${JSON.stringify(BRAND_JSON_SCHEMA, null, 2)}\n`,
  "utf8",
);

console.log(
  `@ecommerceui/tokens built: ${CANONICAL_TOKEN_NAMES.length}/${MAX_TOKENS} tokens, ${PRESET_IDS.length} presets compiled to packages/tokens/dist/`,
);

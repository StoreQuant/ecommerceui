#!/usr/bin/env node
/**
 * Anti-bloat Theme & Contrast Linter (`pnpm lint:theme` / `node scripts/lint-theme.mjs`).
 *
 * Enforces all 6 non-negotiable rules:
 *   1. Token ceiling <= 80 core `--ec-*` tokens, and the optional registry within its own cap.
 *   2. Flat semantic layer only (no primitive/ref/sys/comp/section tier prefixes).
 *   3. Zero forbidden raw hex/rgb/hsl literals in roles.css & packages/kit/src/**
 *      (outside allowed token-definition files, demo/fixture/test files, and Shadow DOM var() fallbacks).
 *   4. Zero `--ec-*` declarations outside theme token sheets (incl. shadow.css).
 *   5. Zero unknown `--ec-*` token reads across roles.css, tailwind-theme.css, and packages/kit/src/**.
 *      A read of an optional token must carry a fallback (`var(--ec-x, <core token>)`), and every
 *      optional token must have at least one reader. A token that may hold a gradient is read by
 *      backgrounds only, and a background that paints the buy fill reads it through `--ec-cta-fill`.
 *   6. Automated WCAG 2.1 AA contrast gate across every themes/<id>/brand.json preset
 *      (>= 4.5:1 text pairs, >= 3.0:1 UI pairs) + pure grayscale check on wireframe.
 *      A preset may not pin colours (`roles`): pins skip the contrast repair.
 *   7. Paired fills: a kit rule that paints its background from a role with its own text colour (a CTA fill, a chosen
 *      fill, a badge pair, a pinned ring used as a fill) sets `color` from that pair too, in the same rule or a rule
 *      it nests in, so the text on it follows whatever the brand pins.
 */

import { existsSync, globSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");
const distIndex = join(repoRoot, "packages/tokens/dist/index.js");

if (!existsSync(distIndex)) {
  console.error(
    "lint:theme error: packages/tokens/dist/index.js not found. Run `node packages/tokens/scripts/build.mjs` first.",
  );
  process.exit(1);
}

const {
  CANONICAL_TOKEN_NAMES,
  COLOR_TOKEN_NAMES,
  GRADIENT_TOKEN_NAMES,
  MANDATORY_TEXT_PAIRS,
  MANDATORY_UI_PAIRS,
  MAX_OPTIONAL_TOKENS,
  MAX_TOKENS,
  OPTIONAL_TOKEN_NAMES,
  PRESET_IDS,
  compileBrandTheme,
  oklchToSrgb,
  wcagContrast,
} = await import(pathToFileURL(distIndex).href);

const knownSet = new Set(CANONICAL_TOKEN_NAMES);
const optionalSet = new Set(OPTIONAL_TOKEN_NAMES);
const gradientSet = new Set(GRADIENT_TOKEN_NAMES);
/** The solid buy colours, and the fill token a background reads them through. */
const CTA_FILL_OF = { "cta-bg": "cta-fill", "cta-hover": "cta-fill-hover" };
const IMAGE_PROPERTIES = new Set(["background", "background-image"]);

// Hex (excluding HTML entities like &#9733;) and rgb/rgba/hsl/hsla
const RAW_HEX_RGB_HSL_RE =
  /(?<!&)#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-fA-F_-])|\b(?:rgb|rgba|hsl|hsla)\s*\(/g;
// In roles.css we also ban raw oklch()/oklab() literals
const RAW_OKLCH_LITERAL_RE = /\b(?:oklch|oklab)\s*\(\s*(?!from\b)/g;
const EC_DECLARE_RE = /[{;\s]--ec-([a-z0-9-]+)\s*:/g;
const EC_READ_RE = /var\(\s*--ec-([a-z0-9-]+)\s*(,?)/g;

/**
 * Roles that come with their own text colour: a background painted from one sets `color` from its pair. The brand
 * and accent tints are left out: they sit under the page ink by design, and their inks hold on them as well.
 */
export const PAIRED_FILLS = {
  brand: ["brand-fg"],
  accent: ["accent-fg"],
  "cta-bg": ["cta-fg"],
  "cta-fill": ["cta-fg"],
  "cta-hover": ["cta-fg"],
  "cta-fill-hover": ["cta-fg"],
  "cta-alt-bg": ["cta-alt-fg"],
  "cta-disabled-bg": ["cta-disabled-fg"],
  "selected-bg": ["selected-fg"],
  "selected-border": ["selected-border-fg"],
  "banner-bg": ["banner-fg"],
  "banner-selected-bg": ["banner-selected-fg"],
  "promo-bg": ["promo-fg", "promo-title"],
  "sale-bg": ["sale-fg"],
  "savings-bg": ["savings-fg"],
  "urgent-bg": ["urgent-fg"],
  "positive-bg": ["positive-fg"],
  "badge-popular-bg": ["badge-popular-fg"],
  "badge-accent-bg": ["badge-accent-fg"],
  "chip-bg": ["chip-fg"],
  "info-bg": ["info-fg"],
  "countdown-tile-bg": ["countdown-tile-fg"],
  "control-track": ["control-fg"],
  "control-thumb": ["control-thumb-fg"],
  "dark-surface": ["on-dark", "dark-muted"],
};
const PAIRED_FILL_SOURCES = "packages/kit/src/{primitives,selectors,widgets}/**/*.css";
const SCOPED_PAIR_SOURCES = "{packages/kit/src,apps/web/src}/**/*.{ts,tsx}";

/** Every `--cui-*` the token bridge declares, to its value. */
export function cuiDefinitions(tokensCss) {
  const defs = {};
  for (const m of tokensCss.matchAll(/(--cui-[\w-]+)\s*:\s*([^;]+);/g)) defs[m[1]] ??= m[2];
  return defs;
}

/** A nested stylesheet as a tree of rules, each with its declarations and their lines. Comments must be blanked. */
function cssTree(css) {
  const root = { sel: "", decls: [], kids: [], parent: null };
  let cur = root;
  let buf = "";
  let depth = 0;
  let line = 1;
  for (const ch of css) {
    if (ch === "\n") line++;
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (depth > 0) {
      buf += ch;
      continue;
    }
    if (ch === "{") {
      const node = { sel: buf.trim(), decls: [], kids: [], parent: cur };
      cur.kids.push(node);
      cur = node;
      buf = "";
      continue;
    }
    if (ch === ";" || ch === "}") {
      const m = /^(--[\w-]+|[a-z-]+)\s*:\s*([\s\S]+)$/.exec(buf.trim());
      if (m) cur.decls.push({ prop: m[1], value: m[2].trim(), line });
      buf = "";
      if (ch === "}") cur = cur.parent ?? root;
      continue;
    }
    buf += ch;
  }
  return root;
}

/** The custom property a value is, when it is a plain `var()` chain (no colour maths); else null. */
function plainVar(value) {
  const m = /^var\(\s*(--[\w-]+)/.exec(value);
  if (!m) return null;
  if (/(?<![\w-])[a-z-]+\(/.test(value.replace(/var\(/g, ""))) return null;
  return m[1];
}

/**
 * Rule 7 for one stylesheet: every rule whose background is a paired role also sets `color` from the pair, in the
 * rule or one it nests in. A private carrier (`--_x: var(--ec-cta-fill-hover)`) is held to the rule that sets it.
 */
export function checkPairedFills(rel, raw, cuiDefs = {}) {
  const css = raw.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  const tree = cssTree(css);
  const local = new Map();
  const collect = (node) => {
    for (const d of node.decls) if (d.prop.startsWith("--")) (local.get(d.prop) ?? local.set(d.prop, []).get(d.prop)).push({ node, value: d.value });
    node.kids.forEach(collect);
  };
  collect(tree);
  const role = (name, seen = new Set()) => {
    if (seen.has(name)) return null;
    seen.add(name);
    if (name.startsWith("--ec-")) return name.slice(5);
    const defs = local.has(name) ? local.get(name).map((d) => d.value) : cuiDefs[name] ? [cuiDefs[name]] : [];
    for (const value of defs) {
      const next = plainVar(value);
      const found = next && role(next, seen);
      if (found) return found;
    }
    return null;
  };
  // A carrier's rule may hand the text colour on through a sibling carrier (`--_figure: var(--ec-urgent-fg)`).
  const setsColor = (node, fgs, carrier = false) => {
    for (let at = node; at; at = at.parent) {
      for (const d of at.decls) {
        if (d.prop !== "color" && !(carrier && d.prop.startsWith("--"))) continue;
        if ([...d.value.matchAll(/var\(\s*(--[\w-]+)/g)].some((m) => fgs.includes(m[1].slice(5)) || fgs.includes(role(m[1])))) return true;
      }
    }
    return false;
  };
  const errors = [];
  const report = (node, line, token) =>
    errors.push(`${rel}:${line}: background --ec-${token} without color from --ec-${PAIRED_FILLS[token].join(" / --ec-")} [${node.sel.replace(/\s+/g, " ").slice(0, 80)}]`);
  const walk = (node) => {
    for (const d of node.decls) {
      const isFill = /^background(-color)?$/.test(d.prop);
      const isCarrier = /^--_[\w-]+$/.test(d.prop);
      if (!isFill && !isCarrier) continue;
      const ref = plainVar(d.value);
      if (!ref) continue;
      // A background read through a carrier set in this file is checked where the carrier is set.
      if (isFill && /^--_/.test(ref) && local.has(ref)) continue;
      const token = role(ref);
      if (!token || !PAIRED_FILLS[token]) continue;
      if (isCarrier && !fillCarriers.has(d.prop)) continue;
      if (!setsColor(node, PAIRED_FILLS[token], isCarrier)) report(node, d.line, token);
    }
    node.kids.forEach(walk);
  };
  // Carriers a background reads.
  const fillCarriers = new Set();
  const findFills = (node) => {
    for (const d of node.decls) if (/^background(-color)?$/.test(d.prop)) for (const m of d.value.matchAll(/var\(\s*(--_[\w-]+)/g)) fillCarriers.add(m[1]);
    node.kids.forEach(findFills);
  };
  findFills(tree);
  walk(tree);
  return errors;
}

/**
 * Rule 7b, scoped fills: a style object or CSS rule that sets a paired fill whose text is optional (`"--ec-selected-bg":
 * …` on a group) sets that text in the same block, or clears it with `initial`. An optional text exists only in a
 * brand that pins it (or needs one derived) for its own fill, so in the page's own brand nothing shows; in another, the
 * text lands on the moved fill through `--_on-fill` and the other carriers. A core text (`--ec-cta-fg`) is always
 * there and shows in the page's own brand. Comments must be blanked.
 */
export function checkScopedPairs(rel, stripped) {
  const errors = [];
  const isCss = rel.endsWith(".css");
  const keyRe = isCss ? /(?<![\w-])--ec-([a-z0-9-]+)\s*:/g : /["']--ec-([a-z0-9-]+)["']\s*:/g;
  // The innermost {…} around an index (CSS: the rule; script: the object literal).
  const blockAround = (index) => {
    let depth = 0;
    let start = 0;
    for (let i = index; i >= 0; i--) {
      if (stripped[i] === "}") depth++;
      else if (stripped[i] === "{" && depth-- === 0) {
        start = i;
        break;
      }
    }
    depth = 0;
    for (let i = index; i < stripped.length; i++) {
      if (stripped[i] === "{") depth++;
      else if (stripped[i] === "}" && depth-- === 0) return stripped.slice(start, i + 1);
    }
    return stripped.slice(start);
  };
  for (const m of stripped.matchAll(keyRe)) {
    const fgs = PAIRED_FILLS[m[1]];
    if (!fgs || !fgs.some((fg) => optionalSet.has(fg))) continue;
    const block = blockAround(m.index);
    const setsFg = fgs.some((fg) => (isCss ? new RegExp(`(?<![\\w-])--ec-${fg}\\s*:`) : new RegExp(`["']--ec-${fg}["']\\s*:`)).test(block));
    if (!setsFg) {
      const line = stripped.slice(0, m.index).split("\n").length;
      errors.push(`${rel}:${line}: sets --ec-${m[1]} without --ec-${fgs.join(" / --ec-")} in the same scope (set the text, or \`initial\` to clear the brand's)`);
    }
  }
  return errors;
}

function stripComments(code, filePath) {
  let cleaned = code.replace(/\/\*[\s\S]*?\*\//g, "");
  if (/\.(ts|tsx|js|jsx|mjs)$/.test(filePath)) {
    cleaned = cleaned.replace(/(^|[^:])\/\/.*$/gm, "$1");
  }
  return cleaned;
}

/**
 * Returns true if the match index sits inside a Shadow DOM `var(--ec-..., <fallback>)`
 * or `var(--cui-..., <fallback>)` fallback argument.
 */
function isInsideTokenVarFallback(text, index) {
  const lookback = text.slice(Math.max(0, index - 96), index);
  const lastVar = lookback.lastIndexOf("var(--");
  if (lastVar === -1) return false;
  const afterVar = lookback.slice(lastVar);
  if (!/^var\(\s*--(?:ec|cui)-[a-z0-9-]+\s*,/.test(afterVar)) return false;
  // Ensure the var( hasn't already been closed before `index`
  let depth = 0;
  for (const ch of afterVar) {
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
  }
  return depth > 0;
}

function isAllowedKitFile(normalizedRelPath) {
  return (
    /(?:^|\/)(?:__tests__|tests?)\//.test(normalizedRelPath) ||
    /\.(?:test|spec)\.[a-z]+$/.test(normalizedRelPath) ||
    /(?:^|\/)(?:tokens|[^/]+\.tokens)\.[a-z]+$/.test(normalizedRelPath) ||
    /(?:^|\/)(?:demo|fixtures?)\.[a-z]+$/.test(normalizedRelPath)
  );
}

/**
 * Rule 5 for one comment-stripped source: unknown reads, and optional reads without a fallback.
 * Returns the optional tokens the source reads.
 */
export function checkTokenReads(rel, stripped) {
  const errors = [];
  const optionalReads = new Set();
  const carriers = new Set();
  for (const m of stripped.matchAll(EC_READ_RE)) {
    const [, token, comma] = m;
    if (optionalSet.has(token)) {
      optionalReads.add(token);
      // A private carrier set to the bare optional (`--_on-fill: var(--ec-selected-fg)`, or the last of a chain of
      // optionals) passes "unset" on to its readers, and each of them must carry the core fallback instead.
      const context = !comma && rel.endsWith(".css") ? readContext(stripped, m.index, true) : null;
      if (context?.property?.startsWith("--_") && /^\s*--_[\w-]+\s*:\s*(?:var\(\s*--ec-[\w-]+\s*,\s*)*$/.test(context.before)) {
        carriers.add(context.property);
        continue;
      }
      if (!comma) {
        errors.push(
          `${rel}: reads optional token --ec-${token} without a fallback. Write var(--ec-${token}, <core token>).`,
        );
      }
    } else if (!knownSet.has(token)) {
      errors.push(`${rel}: reads unknown token --ec-${token}.`);
    }
  }
  return { errors, optionalReads, carriers };
}

/** Every read of a carrier that holds a bare optional token needs a fallback. */
export function checkCarrierReads(rel, stripped, carriers) {
  const errors = [];
  for (const name of carriers) {
    for (const m of stripped.matchAll(new RegExp(`var\\(\\s*${name}\\s*(,?)`, "g"))) {
      if (!m[1]) errors.push(`${rel}: reads ${name}, which holds an optional token, without a fallback. Write var(${name}, <core token>).`);
    }
  }
  return errors;
}

/** The declaration around a read: its property, and whether the read is a plain value (inside nothing but `var()`). */
function readContext(text, index, isCss) {
  const stops = isCss ? ";{}" : "[{;\n";
  let start = index;
  while (start > 0 && !stops.includes(text[start - 1])) start--;
  const before = text.slice(start, index);
  let property = /^\s*["']?([a-zA-Z_-][\w-]*)["']?\s*:/.exec(before)?.[1];
  if (property === undefined && !isCss && text.slice(start - 4, start) === "bg-[") property = "background-color";
  const open = [];
  for (const [paren, name] of before.matchAll(/([a-zA-Z-]*)\(|\)/g)) {
    if (paren === ")") open.pop();
    else open.push(name);
  }
  return { property, plain: open.every((name) => name === "var"), before };
}

/**
 * Rule 5, gradients. A gradient is an image: `color`, a border, `background-color` and `color-mix()` drop it.
 * So a token that may hold one is read as a plain `background` value, directly or through a private `--_x` that
 * only backgrounds read. And a background that paints `--ec-cta-bg` or `--ec-cta-hover` reads it as the fallback of
 * its fill token, so a gradient brand keeps its fill there.
 */
export function checkGradientReads(rel, stripped) {
  const errors = [];
  const isCss = rel.endsWith(".css");
  const contextsOf = (name) =>
    [...stripped.matchAll(new RegExp(`var\\(\\s*${name}(?![\\w-])`, "g"))].map((m) => readContext(stripped, m.index, isCss));
  /** How a private property is used: "image" when only backgrounds read it, "paint" when some do, else "color". */
  const carrierUse = (name, seen = new Set()) => {
    if (seen.has(name)) return "image";
    seen.add(name);
    const uses = contextsOf(name).map((ctx) => useOf(ctx, seen));
    if (uses.length > 0 && uses.every((use) => use === "image")) return "image";
    return uses.some((use) => use !== "color") ? "paint" : "color";
  };
  const useOf = (ctx, seen) => {
    if (ctx.property?.startsWith("--_")) return ctx.plain ? carrierUse(ctx.property, seen) : "color";
    if (IMAGE_PROPERTIES.has(ctx.property)) return ctx.plain ? "image" : "color";
    return ctx.property === "background-color" && ctx.plain ? "paint" : "color";
  };
  for (const match of stripped.matchAll(EC_READ_RE)) {
    const token = match[1];
    const ctx = readContext(stripped, match.index, isCss);
    const use = useOf(ctx);
    if (gradientSet.has(token) && use !== "image") {
      errors.push(
        `${rel}: --ec-${token} may hold a gradient, so only a background may read it (read as "${ctx.property ?? "a colour"}"). Read the solid colour token there.`,
      );
    }
    const fill = CTA_FILL_OF[token];
    if (fill !== undefined && use !== "color" && !new RegExp(`var\\(\\s*--ec-${fill}\\s*,\\s*$`).test(ctx.before)) {
      errors.push(
        `${rel}: a background reads --ec-${token} directly. Write var(--ec-${fill}, var(--ec-${token})) so a gradient brand keeps its fill.`,
      );
    }
  }
  return errors;
}

/** Rule 5: every optional token needs a reader. */
export function checkOptionalCoverage(optionalReads) {
  return OPTIONAL_TOKEN_NAMES.filter((name) => !optionalReads.has(name)).map(
    (name) => `Optional token --ec-${name} has no reader. Add one with a core fallback or remove the token.`,
  );
}

/** Rule 6: a preset may not pin colours. */
export function checkPresetPins(relPath, config) {
  const pins = Object.keys(config.roles ?? {});
  return pins.length > 0
    ? [`${relPath}: presets may not pin colours (roles.${pins.join(", roles.")}). Pins skip the contrast repair.`]
    : [];
}

export function runThemeLint() {
  const errors = [];

  // Rule 1: Hard token ceiling (<= 80)
  if (CANONICAL_TOKEN_NAMES.length > MAX_TOKENS) {
    errors.push(
      `Token ceiling exceeded: ${CANONICAL_TOKEN_NAMES.length} > ${MAX_TOKENS}. Remove a token before adding one.`,
    );
  }

  if (OPTIONAL_TOKEN_NAMES.length > MAX_OPTIONAL_TOKENS) {
    errors.push(
      `Optional token cap exceeded: ${OPTIONAL_TOKEN_NAMES.length} > ${MAX_OPTIONAL_TOKENS}. Remove one before adding one.`,
    );
  }
  for (const name of OPTIONAL_TOKEN_NAMES) {
    if (knownSet.has(name)) errors.push(`Optional token --ec-${name} repeats a core token name.`);
  }

  const knownTokensPath = join(repoRoot, "packages/tokens/dist/known-tokens.json");
  if (existsSync(knownTokensPath)) {
    const knownJson = JSON.parse(readFileSync(knownTokensPath, "utf8"));
    if (knownJson.count > MAX_TOKENS || knownJson.tokens.length > MAX_TOKENS) {
      errors.push(`dist/known-tokens.json exceeds ceiling: ${knownJson.count} > ${MAX_TOKENS}.`);
    }
    if (JSON.stringify(knownJson.optional) !== JSON.stringify(OPTIONAL_TOKEN_NAMES.map((name) => `--ec-${name}`))) {
      errors.push("dist/known-tokens.json: `optional` does not match OPTIONAL_TOKEN_NAMES. Rebuild @ecommerceui/tokens.");
    }
  }

  // Rule 2: Flat layer check (ban multi-tier prefixes)
  for (const name of [...CANONICAL_TOKEN_NAMES, ...OPTIONAL_TOKEN_NAMES]) {
    if (/^(primitive|ref|sys|comp|section)-/.test(name)) {
      errors.push(`Multi-tier token banned: --ec-${name}. Keep one flat semantic layer.`);
    }
  }

  // Rules 3, 4, 5: Scan roles.css and packages/kit/src/** (when present)
  const scanPatterns = [
    "packages/tokens/src/roles.css",
    "packages/kit/src/**/*.{css,tsx,ts,astro,html}",
  ];

  const consumerFiles = [];
  const optionalReads = new Set();
  const carriers = new Set();
  const cssSources = [];
  for (const pattern of scanPatterns) {
    for (const match of globSync(pattern, { cwd: repoRoot })) {
      const normalized = match.replace(/\\/g, "/");
      if (isAllowedKitFile(normalized)) continue;
      consumerFiles.push(join(repoRoot, normalized));
    }
  }

  for (const absFile of consumerFiles) {
    const rel = relative(repoRoot, absFile).replace(/\\/g, "/");
    const raw = readFileSync(absFile, "utf8");
    const stripped = stripComments(raw, rel);

    const checkRawColor = (re) => {
      for (const m of stripped.matchAll(re)) {
        const idx = m.index ?? 0;
        const before = stripped.slice(Math.max(0, idx - 16), idx);
        // Ignore URL hash fragments (href="#offer")
        if (m[0].startsWith("#") && /(?:href|src|url|to|action)\s*=\s*["']?$/i.test(before)) {
          continue;
        }
        // Ignore HTML numeric entities (&#9733;)
        if (m[0].startsWith("#") && before.endsWith("&")) {
          continue;
        }
        // Allow Shadow DOM SSR fallback colors strictly inside var(--ec-..., #fallback)
        if (rel.startsWith("packages/kit/src/html/") && isInsideTokenVarFallback(stripped, idx)) {
          continue;
        }
        errors.push(`${rel}: raw color "${m[0]}" forbidden outside packages/tokens.`);
      }
    };

    checkRawColor(RAW_HEX_RGB_HSL_RE);
    if (rel === "packages/tokens/src/roles.css") {
      checkRawColor(RAW_OKLCH_LITERAL_RE);
    }

    for (const m of stripped.matchAll(EC_DECLARE_RE)) {
      errors.push(
        `${rel}: illegal --ec-${m[1]} declaration. Only theme token sheets may declare --ec-* tokens.`,
      );
    }

    const reads = checkTokenReads(rel, stripped);
    errors.push(...reads.errors, ...checkGradientReads(rel, stripped));
    for (const token of reads.optionalReads) optionalReads.add(token);
    for (const name of reads.carriers) carriers.add(name);
    if (rel.endsWith(".css")) cssSources.push([rel, stripped]);
  }
  for (const [rel, stripped] of cssSources) errors.push(...checkCarrierReads(rel, stripped, carriers));

  // Validate tailwind-theme.css only reads known --ec-* tokens
  const tailwindThemePath = join(repoRoot, "packages/tokens/dist/tailwind-theme.css");
  if (existsSync(tailwindThemePath)) {
    const twCss = readFileSync(tailwindThemePath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const reads = checkTokenReads("packages/tokens/dist/tailwind-theme.css", twCss);
    errors.push(...reads.errors);
    for (const token of reads.optionalReads) optionalReads.add(token);
  }
  errors.push(...checkOptionalCoverage(optionalReads));

  // Rule 7: a paired fill brings its text colour
  const tokenBridge = join(repoRoot, "packages/kit/src/styles/tokens.css");
  const cuiDefs = existsSync(tokenBridge) ? cuiDefinitions(readFileSync(tokenBridge, "utf8")) : {};
  for (const match of [...globSync(PAIRED_FILL_SOURCES, { cwd: repoRoot }), "packages/tokens/src/roles.css"].sort()) {
    const rel = match.replace(/\\/g, "/");
    errors.push(...checkPairedFills(rel, readFileSync(join(repoRoot, rel), "utf8"), cuiDefs));
  }

  // Rule 7b: a scoped paired fill brings (or clears) its text colour
  for (const match of globSync(SCOPED_PAIR_SOURCES, { cwd: repoRoot }).sort()) {
    const rel = match.replace(/\\/g, "/");
    if (isAllowedKitFile(rel)) continue;
    const blanked = readFileSync(join(repoRoot, rel), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
      .replace(/(^|[^:])\/\/.*$/gm, "$1");
    errors.push(...checkScopedPairs(rel, blanked));
  }

  // Rule 4b: Shadow CSS zero-declaration check
  const shadowCssPath = join(repoRoot, "packages/tokens/dist/shadow.css");
  if (existsSync(shadowCssPath)) {
    const shadowCss = readFileSync(shadowCssPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    if (/[{;\s]--ec-[a-z0-9-]+\s*:/.test(shadowCss)) {
      errors.push(
        "packages/tokens/dist/shadow.css declares --ec-* tokens; shadow sheets must only read via var() fallbacks.",
      );
    }
  }

  // Rule 6: WCAG AA contrast check across every themes/*/brand.json preset
  const presetFiles = globSync("themes/*/brand.json", { cwd: repoRoot }).sort();
  if (presetFiles.length < PRESET_IDS.length) {
    errors.push(
      `Expected at least ${PRESET_IDS.length} themes/*/brand.json presets, found ${presetFiles.length}.`,
    );
  }

  const presetSummaries = [];

  for (const relPath of presetFiles) {
    const absPath = join(repoRoot, relPath);
    const config = JSON.parse(readFileSync(absPath, "utf8"));
    const compiled = compileBrandTheme(config);
    errors.push(...checkPresetPins(relPath, config));

    let minText = Infinity;
    let minUi = Infinity;

    for (const [fg, bg] of MANDATORY_TEXT_PAIRS) {
      const ratio = wcagContrast(
        oklchToSrgb(compiled.resolvedOklch[fg]),
        oklchToSrgb(compiled.resolvedOklch[bg]),
      );
      if (ratio < minText) minText = ratio;
      if (ratio < 4.5) {
        errors.push(
          `${relPath}: WCAG AA fail (${ratio.toFixed(2)}:1 < 4.5:1) for --ec-${fg} on --ec-${bg}`,
        );
      }
    }

    for (const [fg, bg] of MANDATORY_UI_PAIRS) {
      const ratio = wcagContrast(
        oklchToSrgb(compiled.resolvedOklch[fg]),
        oklchToSrgb(compiled.resolvedOklch[bg]),
      );
      if (ratio < minUi) minUi = ratio;
      if (ratio < 3.0) {
        errors.push(
          `${relPath}: WCAG UI fail (${ratio.toFixed(2)}:1 < 3.0:1) for --ec-${fg} on --ec-${bg}`,
        );
      }
    }

    // Verify wireframe is pure grayscale (chroma === 0)
    if (relPath.includes("/wireframe/")) {
      for (const colorTok of COLOR_TOKEN_NAMES) {
        const c = compiled.resolvedOklch[colorTok].c;
        if (c > 0.0005) {
          errors.push(
            `${relPath}: wireframe token --ec-${colorTok} has non-zero chroma (${c.toFixed(4)}).`,
          );
        }
      }
    }

    presetSummaries.push(
      `${relPath.split("/")[1]} (min text ${minText.toFixed(2)}:1, min UI ${minUi.toFixed(2)}:1)`,
    );
  }

  return {
    errors,
    summary: `${CANONICAL_TOKEN_NAMES.length}/${MAX_TOKENS} tokens + ${OPTIONAL_TOKEN_NAMES.length}/${MAX_OPTIONAL_TOKENS} optional, ${consumerFiles.length} consumer file(s) clean, ${presetFiles.length} presets WCAG AA [${presetSummaries.join(" | ")}].`,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { errors, summary } = runThemeLint();
  if (errors.length > 0) {
    console.error(
      `lint:theme failed with ${errors.length} error(s):\n${errors.map((e) => `  - ${e}`).join("\n")}`,
    );
    process.exit(1);
  }

  console.log(`lint:theme passed: ${summary}`);
}

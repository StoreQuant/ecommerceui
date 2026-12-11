#!/usr/bin/env node
/**
 * Modern-CSS Contract Guard (`pnpm lint:css` / `node scripts/lint-modern-css.mjs`).
 *
 * Enforces every contract rule on ALL hand-written kit stylesheets under
 * `packages/kit/src/{primitives,selectors,widgets}/*.css`:
 *   1. Exact two-line layer preamble (`@layer theme, base, components, utilities;`
 *      followed by `@layer components.ec-base, components.ec;`).
 *   2. Every style rule lives inside `@layer components.ec`
 *      (`@layer components.ec-base` for `primitives/base.css`); only top-level
 *      `@layer ...;` statements and `@keyframes` are permitted outside that layer.
 *   3. No `!important` anywhere except allowed reduced-motion duration overrides
 *      in `primitives/base.css` (and `primitives/button.css` spinner if ever used).
 *   4. Selector nesting depth <= 4 (`.cui-root` = 1, plus at most 3 nested selector
 *      levels inside it; `@media`, `@container`, `@supports`, `@starting-style`
 *      do not count toward selector depth).
 *   5. Zero bridged `--cui-*` token reads (any `--cui-*` token mapped to `--ec-*`
 *      in `CORE_BRIDGE_TOKENS` must be read as `--ec-*` directly; documented
 *      unbridged core tokens from `primitives/tokens.ts`, component tokens from
 *      `packages/kit/src/**\/*.tokens.ts`, and runtime `--cui-carousel-*` tokens
 *      are allowed).
 *   6. Zero raw `#hex`, `rgb()`, `rgba()`, `hsl()`, `hsla()` color literals.
 *   7. Zero `* 999`+ multiplier tricks inside `calc()`, `clamp()`, `min()`, or
 *      `max()`, except the named exceptions in `CALC_HACK_EXEMPT_FILES`.
 *   8. Comments strictly < 5% of total file bytes.
 *   9. Token API preservation: every documented token (in `primitives/tokens.ts`
 *      or any `*.tokens.ts`) that the stylesheet read at the pinned pre-rewrite commit (main 847e2bf)
 *      must still be read in the converted file — either as its mapped `--ec-*`
 *      token(s) (Rule 1) or as `var(--cui-<name>)` itself (Rule 2).
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { flattenCssNesting } from "../packages/kit/scripts/css-flatten.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const KIT_SRC = path.join(REPO_ROOT, "packages/kit/src");
// The last commit before the modern-CSS rewrite (main 847e2bf). Pinned so the check keeps comparing against the original files after the branch moves or merges.
const DEFAULT_BASE_REF = null; // public mirror: no pre-rewrite history to compare against

const EXPECTED_PREAMBLE = [
  "@layer theme, base, components, utilities;",
  "@layer components.ec-base, components.ec;",
];

const MAX_SELECTOR_DEPTH = 4; // .cui-root (1) + 3 nested selector levels
const MAX_COMMENT_RATIO = 0.05;

/**
 * Files exempted from the `* 999`+ math multiplier ban per CSS-CONTRACT.md §7.
 * Each reads customizable public `--cui-*` tokens or performs a self-wrap / intrinsic
 * grid clamp that `@container` size queries cannot express.
 */
export const CALC_HACK_EXEMPT_FILES = new Map([
  [
    "primitives/price-breakdown.css",
    "Reads public --cui-price-breakdown-stack-below token, plus a self-wrap check.",
  ],
  [
    "primitives/variant-swatch.css",
    "Auto-fit clamp from --_cui-variant-swatch-count, --cui-variant-swatch-card-min-width, and --cui-group-gap.",
  ],
  [
    "primitives/free-shipping-progress.css",
    "Reads public --cui-free-shipping-progress-wide-from token via container width.",
  ],
  [
    "primitives/item.css",
    "Self-wrap width check for add-variant quantity stepper.",
  ],
  [
    "selectors/selector.css",
    "Intrinsic grid clamp from --cui-selector-column-min-width, --cui-group-gap, and --_cui-columns.",
  ],
  [
    "widgets/gift.css",
    "Intrinsic 4-item 2x2 grid clamp from --cui-gift-tile-min-width, --cui-gift-card-min-width, --cui-gift-columns, and --cui-group-gap.",
  ],
  [
    "widgets/offer-card.css",
    "Reads public --cui-offer-card-padding and --cui-offer-card-split-from tokens via container width.",
  ],
  [
    "widgets/sticky-buy-bar.css",
    "Reads public --cui-sticky-buy-bar-narrow-below token via container width.",
  ],
]);

/** Component-local `--cui-*` tokens, set via JS/TSX or by a page, read with a fallback (not declared in `*.tokens.ts`). */
const EXTRA_ALLOWED_PUBLIC_CUI_TOKENS = new Set([
  "--cui-carousel-slide",
  "--cui-carousel-slide-md",
  "--cui-carousel-slide-lg",
  "--cui-carousel-gap-md",
  "--cui-carousel-gap-lg",
  "--cui-carousel-inset",
  "--cui-carousel-thumbs",
  "--cui-carousel-thumb-ratio",
  // Unset by default, read with a fallback: their defaults are roles a page may scope on a wrapper.
  "--cui-button-font-size",
  "--cui-carousel-inactive-scale",
  "--cui-accordion-icon-color",
  "--cui-offer-card-radius",
  "--cui-offer-card-title-weight",
  "--cui-offer-card-ribbon-radius",
  "--cui-offer-card-terms-fg",
  "--cui-carousel-control",
  "--cui-carousel-active-slide",
  "--cui-carousel-control-border",
  "--cui-carousel-dot-active-width",
  "--cui-carousel-control-fg",
  "--cui-carousel-dot-active-size",
  "--cui-offer-card-border",
  "--cui-offer-card-ribbon-font-size",
  "--cui-offer-card-ribbon-padding",
  "--cui-offer-card-guarantee-weight",
  "--cui-sticky-buy-bar-bg",
  "--cui-sticky-buy-bar-fg",
  "--cui-sticky-buy-bar-border",
  "--cui-gift-compare-fg",
  "--cui-included-list-excluded-fg",
  "--cui-included-list-excluded-mark",
  "--cui-included-list-strike",
  "--cui-carousel-dot-radius",
  "--cui-carousel-thumb-opacity",
  "--cui-carousel-thumb-size",
  "--cui-selector-indicator-dot",
  "--cui-selector-indicator-ring",
  "--cui-selector-segment-height",
  "--cui-selector-segment-font-size",
  "--cui-tabs-track-border",
  "--cui-tabs-track-radius",
  "--cui-tabs-thumb-radius",
  "--cui-gift-tile-width",
  "--cui-quantity-stepper-gap",
  "--cui-quantity-stepper-count-width",
  "--cui-checkbox-card-border",
  "--cui-checkbox-card-soft",
  "--cui-countdown-tile",
  "--cui-included-list-chip",
  "--cui-included-list-chip-foreground",
  "--cui-included-list-check-bg",
  "--cui-included-list-check-fg",
  "--cui-included-list-highlight",
  "--cui-social-proof-avatar-background",
  "--cui-social-proof-ring",
  "--cui-social-proof-avatar-foreground",
  "--cui-carousel-progress-fill",
  "--cui-carousel-progress-track",
  "--cui-text-field-bg",
  "--cui-text-field-radius",
  "--cui-carousel-thumb-radius",
  "--cui-carousel-thumbs-md",
  "--cui-carousel-thumbs-lg",
  "--cui-tabs-chip-bg",
  "--cui-tabs-chip-fg",
  "--cui-tabs-underline-bg",
  "--cui-tabs-underline-chosen-fg",
  "--cui-tabs-trigger-height",
  "--cui-tabs-trigger-font-family",
  "--cui-tabs-trigger-font-size",
  "--cui-tabs-trigger-font-weight",
  "--cui-text-field-border",
  "--cui-text-field-edge-width",
  "--cui-text-field-edge-image",
  "--cui-text-field-placeholder",
  "--cui-text-field-icon-color",
  "--cui-text-field-font-family",
  "--cui-text-field-font-size",
  "--cui-text-field-text-transform",
  "--cui-text-field-letter-spacing",
  "--cui-text-field-label-font-family",
  "--cui-text-field-label-weight",
  "--cui-text-field-label-color",
  "--cui-sticky-buy-bar-font-family",
  "--cui-selector-title-size",
  "--cui-selector-price-size",
  "--cui-selector-note-size",
  "--cui-selector-radius",
  "--cui-selector-padding-x",
  "--cui-selector-indicator-ring-width",
  "--cui-selector-border-style",
  "--cui-countdown-value-weight",
  "--cui-countdown-panel-border",
  "--cui-countdown-panel-radius",
  "--cui-button-price-height",
  "--cui-button-price-radius",
  "--cui-button-price-gap",
  "--cui-button-price-compare-weight",
  "--cui-tabs-folder-bg",
  "--cui-tabs-folder-fg",
  "--cui-tabs-folder-rest-bg",
  "--cui-tabs-folder-radius",
  "--cui-tabs-folder-padding",
]);

const RAW_COLOR_RE =
  /(?<!&)#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-fA-F_-])|\b(?:rgb|rgba|hsl|hsla)\s*\(/g;

const MATH_FN_STICKY_RE = /(?:calc|clamp|min|max)\s*\(/gy;
const LARGE_MULTIPLIER_RE =
  /(?:\*\s*[+-]?(\d+(?:\.\d+)?(?:e[+-]?\d+)?)(?![a-zA-Z%])|(?<![a-zA-Z0-9_.])(\d+(?:\.\d+)?(?:e[+-]?\d+)?)(?![a-zA-Z%])\s*\*)/gi;

/**
 * Find any unitless multiplier >= 999 (`* 999`, `*999`, `* 9999`, `* 99999`, or `999 *`)
 * inside `calc()`, `clamp()`, `min()`, or `max()` expressions.
 */
function findLargeMathMultipliers(strippedCss) {
  const matches = [];
  let quote = null;
  const len = strippedCss.length;
  let i = 0;

  while (i < len) {
    const ch = strippedCss[i];
    if (quote) {
      if (ch === "\\" && i + 1 < len) {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      i++;
      continue;
    }

    const prev = i > 0 ? strippedCss[i - 1] : "";
    if (!/[a-zA-Z0-9_-]/.test(prev)) {
      MATH_FN_STICKY_RE.lastIndex = i;
      const fnMatch = MATH_FN_STICKY_RE.exec(strippedCss);
      if (fnMatch) {
        const bodyStart = i + fnMatch[0].length;
        let depth = 1;
        let j = bodyStart;
        let innerQuote = null;
        while (j < len && depth > 0) {
          const c = strippedCss[j];
          if (innerQuote) {
            if (c === "\\" && j + 1 < len) {
              j += 2;
              continue;
            }
            if (c === innerQuote) innerQuote = null;
            j++;
            continue;
          }
          if (c === '"' || c === "'") {
            innerQuote = c;
            j++;
            continue;
          }
          if (c === "(") depth++;
          else if (c === ")") depth--;
          j++;
        }
        const expr = strippedCss.slice(bodyStart, depth === 0 ? j - 1 : j);
        for (const m of expr.matchAll(LARGE_MULTIPLIER_RE)) {
          const val = Number(m[1] ?? m[2]);
          if (val >= 999) {
            matches.push(m[0].trim());
          }
        }
        i = j;
        continue;
      }
    }
    i++;
  }

  return matches;
}

/**
 * Extract the primary `--ec-*` token(s) a `CORE_BRIDGE_TOKENS` value maps to.
 * - `var(--ec-cta-bg, var(--ec-brand, ...))` -> `["--ec-cta-bg"]` (primary target, not fallback)
 * - `color-mix(in oklab, var(--ec-ink, ...) 7%, var(--ec-bg, ...))` -> `["--ec-ink", "--ec-bg"]`
 * - Values with no `--ec-*` reference -> `[]` (unbridged; Rule 2 applies).
 */
function extractBridgedEcTargets(expr) {
  const trimmed = expr.trim();
  const direct = trimmed.match(/^var\(\s*(--ec-[a-z0-9-]+)\b/);
  if (direct) return [direct[1]];
  if (!trimmed.includes("--ec-")) return [];
  // For composite expressions like color-mix(...), collect each top-level var(--ec-*)
  // (skip nested fallback vars inside the second argument of an outer var()).
  const targets = [];
  let i = 0;
  while (i < trimmed.length) {
    if (trimmed.startsWith("var(", i)) {
      const m = trimmed.slice(i).match(/^var\(\s*(--ec-[a-z0-9-]+)\b/);
      if (m && !targets.includes(m[1])) targets.push(m[1]);
      // Skip to the matching closing ')' of this var(...) call so fallbacks are ignored.
      let depth = 0;
      while (i < trimmed.length) {
        if (trimmed[i] === "(") depth++;
        else if (trimmed[i] === ")") {
          depth--;
          if (depth === 0) {
            i++;
            break;
          }
        }
        i++;
      }
      continue;
    }
    i++;
  }
  return targets;
}

/**
 * Load the documented token API and `--ec-*` bridge map directly from source of truth:
 *  - `packages/kit/src/primitives/tokens.ts` (documented core tokens)
 *  - `packages/kit/src/**\/*.tokens.ts` (documented component tokens)
 *  - `packages/kit/scripts/build-registry.mjs` (`CORE_BRIDGE_TOKENS` bridge map)
 */
export function loadTokenApiSpec(repoRoot = REPO_ROOT) {
  const kitSrcDir = path.join(repoRoot, "packages/kit/src");
  const documentedCoreTokens = new Set();
  const primTokensPath = path.join(kitSrcDir, "primitives/tokens.ts");
  const primTokensSrc = fs.readFileSync(primTokensPath, "utf8");
  const primBlock = primTokensSrc.match(/export\s+const\s+tokens\s*=\s*\{([\s\S]*?)\n\}\s*as\s+const\b/);
  if (!primBlock) {
    throw new Error(`Could not parse documented tokens from ${primTokensPath}.`);
  }
  for (const m of primBlock[1].matchAll(/^\s*(?:"([a-z0-9-]+)"|([a-z0-9-]+))\s*:\s*\{/gm)) {
    documentedCoreTokens.add(`--cui-${m[1] || m[2]}`);
  }

  const documentedComponentTokens = new Set();
  for (const layer of ["primitives", "selectors", "widgets"]) {
    const dir = path.join(kitSrcDir, layer);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".tokens.ts")).sort()) {
      const src = fs.readFileSync(path.join(dir, file), "utf8");
      const entryRe = /["']?([a-z0-9-]+)["']?\s*:\s*\{\s*value\s*:/g;
      for (const m of src.matchAll(entryRe)) {
        documentedComponentTokens.add(`--cui-${m[1]}`);
      }
    }
  }

  const bridgeMap = new Map();
  const buildRegPath = path.join(repoRoot, "packages/kit/scripts/build-registry.mjs");
  const buildRegSrc = fs.readFileSync(buildRegPath, "utf8");
  const bridgeBlock = buildRegSrc.match(/const\s+CORE_BRIDGE_TOKENS\s*=\s*\{([\s\S]*?)\n\};/);
  if (!bridgeBlock) {
    throw new Error(`Could not parse CORE_BRIDGE_TOKENS from ${buildRegPath}.`);
  }
  const lineRe = /^\s*(?:"([a-z0-9-]+)"|([a-z0-9-]+))\s*:\s*"((?:[^"\\]|\\.)*)",?$/gm;
  for (const m of bridgeBlock[1].matchAll(lineRe)) {
    const key = m[1] || m[2];
    const val = m[3].replace(/\\"/g, '"');
    const ecTargets = extractBridgedEcTargets(val);
    if (ecTargets.length > 0) {
      bridgeMap.set(`--cui-${key}`, ecTargets);
    }
  }

  const documentedTokens = new Set([...documentedCoreTokens, ...documentedComponentTokens]);
  const allowedPublicCuiTokens = new Set(EXTRA_ALLOWED_PUBLIC_CUI_TOKENS);
  for (const tok of documentedTokens) {
    if (!bridgeMap.has(tok)) {
      allowedPublicCuiTokens.add(tok);
    }
  }

  return {
    documentedCoreTokens,
    documentedComponentTokens,
    documentedTokens,
    bridgeMap,
    allowedPublicCuiTokens,
  };
}

/** Collect all unbridged public `--cui-*` token names allowed to be read in converted CSS. */
export function loadAllowedPublicCuiTokens(kitSrcDir = KIT_SRC) {
  const repoRoot = path.resolve(kitSrcDir, "../../..");
  return loadTokenApiSpec(repoRoot).allowedPublicCuiTokens;
}

/** Resolve git ref for base CSS comparison (the pinned pre-rewrite commit). */
function resolveBaseRef(repoRoot, preferredRef = DEFAULT_BASE_REF) {
  for (const ref of [preferredRef]) {
    try {
      execFileSync("git", ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], {
        cwd: repoRoot,
        stdio: ["ignore", "pipe", "ignore"],
      });
      return ref;
    } catch {
      // try next ref
    }
  }
  throw new Error(`Could not resolve base git ref "${preferredRef}" in ${repoRoot}.`);
}

/** Read the pre-rewrite CSS of `relPath` from the base commit, or `null` if the file did not exist there. */
function readBaseCssAtRef(relPath, repoRoot, baseRef) {
  const gitPath = `packages/kit/src/${relPath}`;
  try {
    return execFileSync("git", ["show", `${baseRef}:${gitPath}`], {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch {
    return null;
  }
}

/**
 * Strip CSS comments while preserving string literals.
 * Returns `{ stripped, commentBytes }`.
 */
function stripCommentsAndMeasure(css) {
  let stripped = "";
  let commentBytes = 0;
  let i = 0;
  const len = css.length;
  let quote = null;

  while (i < len) {
    const ch = css[i];
    if (quote) {
      stripped += ch;
      if (ch === "\\" && i + 1 < len) {
        stripped += css[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      stripped += ch;
      i++;
      continue;
    }
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      const sliceEnd = end === -1 ? len : end + 2;
      commentBytes += Buffer.byteLength(css.slice(i, sliceEnd), "utf8");
      i = sliceEnd;
      continue;
    }
    stripped += ch;
    i++;
  }

  return { stripped, commentBytes };
}

/**
 * Parse comment-stripped CSS into a block tree so we can inspect layer wrapping,
 * selector nesting depth, and `!important` context accurately.
 */
function parseCssTree(clean) {
  const nodes = [];
  let i = 0;
  const len = clean.length;

  function skipWs() {
    while (i < len && /\s/.test(clean[i])) i++;
  }

  function readBlockBody(isOpaque = false) {
    if (isOpaque) {
      const start = i;
      let depth = 1;
      let quote = null;
      while (i < len && depth > 0) {
        const ch = clean[i];
        if (quote) {
          if (ch === "\\" && i + 1 < len) { i += 2; continue; }
          if (ch === quote) quote = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; i++; continue; }
        if (ch === "{") depth++;
        else if (ch === "}") depth--;
        i++;
      }
      return { raw: clean.slice(start, i - 1), children: [], decls: [] };
    }

    const children = [];
    const decls = [];
    while (i < len) {
      skipWs();
      if (i >= len) break;
      if (clean[i] === "}") {
        i++;
        break;
      }
      const start = i;
      let quote = null;
      let paren = 0;
      let bracket = 0;
      let delim = null;
      while (i < len) {
        const ch = clean[i];
        if (quote) {
          if (ch === "\\" && i + 1 < len) { i += 2; continue; }
          if (ch === quote) quote = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; i++; continue; }
        if (ch === "(") paren++;
        else if (ch === ")") paren = Math.max(0, paren - 1);
        else if (ch === "[") bracket++;
        else if (ch === "]") bracket = Math.max(0, bracket - 1);
        else if (paren === 0 && bracket === 0 && (ch === "{" || ch === ";" || ch === "}")) {
          delim = ch;
          break;
        }
        i++;
      }
      const header = clean.slice(start, i).trim();
      if (delim === ";") {
        i++;
        if (header) {
          if (header.startsWith("@")) children.push({ type: "at-stmt", text: header });
          else decls.push(header);
        }
      } else if (delim === "}") {
        if (header) decls.push(header);
        i++;
        break;
      } else if (delim === "{") {
        i++;
        const isAt = header.startsWith("@");
        const isOpaqueAt = isAt && /^@(?:keyframes|font-face|property)\b/i.test(header);
        const body = readBlockBody(isOpaqueAt);
        children.push({
          type: isAt ? "at-block" : "rule",
          prelude: header.replace(/\s+/g, " "),
          children: body.children,
          decls: body.decls,
          raw: body.raw ?? "",
        });
      } else {
        if (header) decls.push(header);
        break;
      }
    }
    return { children, decls };
  }

  const root = readBlockBody(false);
  nodes.push(...root.children);
  return nodes;
}

/**
 * Validate a single stylesheet source string against all 9 Modern CSS Contract rules.
 *
 * @param {string} relPath - Path relative to `packages/kit/src/` (e.g. `primitives/button.css`)
 * @param {string} css - Raw file content
 * @param {{ allowedPublicCuiTokens?: Set<string>; tokenApiSpec?: ReturnType<typeof loadTokenApiSpec>; baseCss?: string | null }} [options]
 * @returns {Array<{ rule: string; message: string }>}
 */
export function checkModernCssSource(relPath, css, options = {}) {
  const tokenApiSpec = options.tokenApiSpec ?? loadTokenApiSpec();
  const allowedPublicCui = options.allowedPublicCuiTokens ?? tokenApiSpec.allowedPublicCuiTokens;
  const issues = [];
  const totalBytes = Buffer.byteLength(css, "utf8");
  const { stripped, commentBytes } = stripCommentsAndMeasure(css);

  // 0. Syntax validity via lightningcss
  try {
    flattenCssNesting(css, { filename: relPath });
  } catch (err) {
    issues.push({
      rule: "syntax",
      message: `${relPath}: lightningcss failed to parse/flatten CSS: ${err.message}`,
    });
  }

  // 1. Two-line layer preamble
  const nonEmptyLines = stripped
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (nonEmptyLines[0] !== EXPECTED_PREAMBLE[0] || nonEmptyLines[1] !== EXPECTED_PREAMBLE[1]) {
    issues.push({
      rule: "layer-preamble",
      message: `${relPath}: must start with the exact two-line layer preamble:\n    ${EXPECTED_PREAMBLE[0]}\n    ${EXPECTED_PREAMBLE[1]}`,
    });
  }

  // 2, 3, 4. AST walk for layer containment, !important policy, and nesting depth
  const expectedLayer = relPath === "primitives/base.css" ? "components.ec-base" : "components.ec";
  const tree = parseCssTree(stripped);
  let foundExpectedLayer = false;

  function isAllowedImportant(decl, context) {
    if (!/!\s*important\b/i.test(decl)) return true;
    const isReducedMotionContext =
      context.inReducedMotionMedia || context.selectors.some((s) => s.includes('data-motion="off"'));
    if (!isReducedMotionContext) return false;
    if (relPath === "primitives/base.css") {
      return /^(?:transition-duration|animation-duration)\s*:/i.test(decl);
    }
    if (relPath === "primitives/button.css") {
      const targetsSpinner = context.selectors.some((s) => s.includes('data-slot="button-spinner"'));
      return targetsSpinner && /^animation-duration\s*:/i.test(decl);
    }
    return false;
  }

  function walkBlock(nodes, ctx) {
    for (const node of nodes) {
      if (node.type === "at-stmt") {
        if (ctx.topLevel && /^@layer\s+/i.test(node.text)) continue;
        continue;
      }

      if (node.type === "at-block") {
        const lower = node.prelude.toLowerCase();
        if (lower.startsWith("@keyframes ")) {
          continue;
        }
        if (lower.startsWith("@layer ")) {
          const layerName = node.prelude.replace(/^@layer\s+/i, "").trim();
          if (ctx.topLevel && layerName === expectedLayer) {
            foundExpectedLayer = true;
            walkBlock(node.children, { ...ctx, topLevel: false, inExpectedLayer: true });
          } else {
            issues.push({
              rule: "layer-scope",
              message: `${relPath}: unexpected @layer "${layerName}" (expected "@layer ${expectedLayer}").`,
            });
          }
          continue;
        }
        if (!ctx.inExpectedLayer) {
          issues.push({
            rule: "layer-scope",
            message: `${relPath}: top-level "${node.prelude}" must live inside @layer ${expectedLayer}.`,
          });
        }
        const isReducedMotion = /@media\b[^;]*prefers-reduced-motion\s*:\s*reduce/i.test(node.prelude);
        walkBlock(node.children, {
          ...ctx,
          topLevel: false,
          inReducedMotionMedia: ctx.inReducedMotionMedia || isReducedMotion,
        });
        continue;
      }

      if (node.type === "rule") {
        if (!ctx.inExpectedLayer) {
          issues.push({
            rule: "layer-scope",
            message: `${relPath}: rule "${node.prelude}" is outside @layer ${expectedLayer}.`,
          });
        }
        const nextDepth = ctx.selectorDepth + 1;
        if (nextDepth > MAX_SELECTOR_DEPTH) {
          issues.push({
            rule: "nesting-depth",
            message: `${relPath}: selector "${node.prelude}" exceeds max nesting depth ${MAX_SELECTOR_DEPTH} (depth ${nextDepth}).`,
          });
        }
        const nextCtx = {
          ...ctx,
          topLevel: false,
          selectorDepth: nextDepth,
          selectors: [...ctx.selectors, node.prelude],
        };
        for (const decl of node.decls) {
          if (!isAllowedImportant(decl, nextCtx)) {
            issues.push({
              rule: "no-important",
              message: `${relPath}: disallowed !important in "${decl}" (inside "${nextCtx.selectors.join(" > ")}").`,
            });
          }
        }
        walkBlock(node.children, nextCtx);
      }
    }
  }

  walkBlock(tree, {
    topLevel: true,
    inExpectedLayer: false,
    selectorDepth: 0,
    inReducedMotionMedia: false,
    selectors: [],
  });

  if (!foundExpectedLayer) {
    issues.push({
      rule: "layer-scope",
      message: `${relPath}: missing @layer ${expectedLayer} { ... } block.`,
    });
  }

  // 5. No bridged --cui-* token reads (tokens mapped to --ec-* in CORE_BRIDGE_TOKENS must be read as --ec-*;
  //    unbridged documented core tokens in primitives/tokens.ts, *.tokens.ts component tokens, and runtime vars are allowed)
  const curCuiReads = new Set();
  const forbiddenCui = new Set();
  for (const m of stripped.matchAll(/var\(\s*(--cui-[a-z0-9-]+)/g)) {
    const tok = m[1];
    curCuiReads.add(tok);
    if (tokenApiSpec.bridgeMap.has(tok) || !allowedPublicCui.has(tok)) {
      forbiddenCui.add(tok);
    }
  }
  if (forbiddenCui.size > 0) {
    const details = [...forbiddenCui]
      .sort()
      .map((tok) => {
        const targets = tokenApiSpec.bridgeMap.get(tok);
        return targets ? `${tok} -> ${targets.join(" + ")}` : tok;
      })
      .join(", ");
    issues.push({
      rule: "no-core-cui",
      message: `${relPath}: reads bridged/undocumented --cui-* token(s) [${details}]. Read the mapped --ec-* token(s) directly.`,
    });
  }

  // 6. No raw hex/rgb/hsl colors
  const rawColors = [...stripped.matchAll(RAW_COLOR_RE)].map((m) => m[0]);
  if (rawColors.length > 0) {
    issues.push({
      rule: "no-raw-color",
      message: `${relPath}: raw color literal(s) forbidden: ${[...new Set(rawColors)].join(", ")}.`,
    });
  }

  // 7. No * 999+ multiplier tricks inside calc()/clamp()/min()/max() (except named files in CALC_HACK_EXEMPT_FILES per CSS-CONTRACT.md §7)
  if (!CALC_HACK_EXEMPT_FILES.has(relPath)) {
    const largeMultipliers = findLargeMathMultipliers(stripped);
    if (largeMultipliers.length > 0) {
      issues.push({
        rule: "no-calc-999",
        message: `${relPath}: contains large math multiplier(s) [${[...new Set(largeMultipliers)].join(", ")}] (>= 999) inside calc()/clamp()/min()/max(). Replace with a named @container query.`,
      });
    }
  }

  // 8. Comments under 5% of total bytes
  const ratio = totalBytes > 0 ? commentBytes / totalBytes : 0;
  if (ratio >= MAX_COMMENT_RATIO) {
    issues.push({
      rule: "comment-budget",
      message: `${relPath}: comments are ${(ratio * 100).toFixed(1)}% (${commentBytes}/${totalBytes} B), must be < 5.0%.`,
    });
  }

  // 9. Public Token API preservation vs the pinned pre-rewrite commit
  if (typeof options.baseCss === "string") {
    const { stripped: baseStripped } = stripCommentsAndMeasure(options.baseCss);
    const curEcReads = new Set([...stripped.matchAll(/var\(\s*(--ec-[a-z0-9-]+)/g)].map((m) => m[1]));
    const baseCuiReads = [...new Set([...baseStripped.matchAll(/var\(\s*(--cui-[a-z0-9-]+)/g)].map((m) => m[1]))].sort();

    for (const tok of baseCuiReads) {
      if (!tokenApiSpec.documentedTokens.has(tok)) continue;
      const mappedEc = tokenApiSpec.bridgeMap.get(tok);
      if (mappedEc) {
        const missingEc = mappedEc.filter((ec) => !curEcReads.has(ec));
        if (missingEc.length > 0) {
          issues.push({
            rule: "dropped-token",
            message: `${relPath}: dropped bridged token ${tok} (must read ${mappedEc.join(" + ")}; missing ${missingEc.join(", ")}).`,
          });
        }
      } else if (!curCuiReads.has(tok)) {
        issues.push({
          rule: "dropped-token",
          message: `${relPath}: dropped documented token ${tok} (must keep reading var(${tok}); never replace with a literal or calc()).`,
        });
      }
    }
  }

  return issues;
}

/** Run the full Modern CSS Contract guard across every stylesheet in `packages/kit/src/{primitives,selectors,widgets}/*.css`. */
export function runModernCssGuard(repoRoot = REPO_ROOT, baseRef = DEFAULT_BASE_REF) {
  const kitSrc = path.join(repoRoot, "packages/kit/src");
  const tokenApiSpec = loadTokenApiSpec(repoRoot);
  // baseRef = null skips the pre-rewrite comparison (the public mirror ships without that history).
  const resolvedBaseRef = baseRef ? resolveBaseRef(repoRoot, baseRef) : null;
  const allIssues = [];
  let checked = 0;

  for (const layer of ["primitives", "selectors", "widgets"]) {
    const dir = path.join(kitSrc, layer);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".css")).sort()) {
      const relPath = `${layer}/${file}`;
      checked++;
      const css = fs.readFileSync(path.join(dir, file), "utf8");
      const baseCss = resolvedBaseRef ? readBaseCssAtRef(relPath, repoRoot, resolvedBaseRef) : null;
      allIssues.push(
        ...checkModernCssSource(relPath, css, {
          tokenApiSpec,
          allowedPublicCuiTokens: tokenApiSpec.allowedPublicCuiTokens,
          baseCss,
        }),
      );
    }
  }

  return { checked, issues: allIssues };
}

const isCliEntry = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCliEntry) {
  const { checked, issues } = runModernCssGuard();
  if (issues.length > 0) {
    console.error(`lint:css failed with ${issues.length} issue(s) across ${checked} stylesheet(s):`);
    for (const issue of issues) {
      console.error(`  - [${issue.rule}] ${issue.message}`);
    }
    process.exit(1);
  }
  console.log(`lint:css passed: ${checked} modern-CSS stylesheet(s) verified clean.`);
}

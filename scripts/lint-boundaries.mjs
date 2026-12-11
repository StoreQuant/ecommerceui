#!/usr/bin/env node
/**
 * Automated Import-Fence & Contract Linter for ecommerceui
 *
 * Enforces:
 *   1. Unidirectional Dependency DAG:
 *      packages/tokens  -> imports nothing from kit/UI
 *      i18n/*           -> imports nothing from primitives/selectors/widgets/sections/templates
 *      primitives/*     -> NEVER imports selectors/*, widgets/*, sections/*, templates/* (and zero circular imports)
 *      selectors/*      -> NEVER imports widgets/*, sections/*, templates/*
 *      widgets/*        -> NEVER imports selectors/*, sections/*, templates/*
 *      sections/*       -> NEVER imports other sections/* or templates/*
 *      templates/*      -> NEVER imports other templates/*
 *      html/*           -> NEVER imports React, @base-ui/react, sections/*, or templates/*
 *      examples/*       -> imports primitives/*, selectors/*, widgets/*, i18n/* and ./_lib/* only; NOTHING imports examples/*
 *   2. Zero OfferSuite / Shopify SDK / third-party brand IP leaks anywhere inside packages/kit/src/
 *
 * Runs cleanly with pure Node (`node scripts/lint-boundaries.mjs`).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const KIT_SRC = path.join(REPO_ROOT, "packages/kit/src");
const TOKENS_SRC = path.join(REPO_ROOT, "packages/tokens/src");

const CODE_EXT = /\.(?:ts|tsx|js|jsx|mjs|cjs)$/;
const TEXT_EXT = /\.(?:ts|tsx|js|jsx|mjs|cjs|css|json)$/;

function walk(dir, extRe, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, extRe, out);
    else if (extRe.test(entry.name)) out.push(full);
  }
  return out;
}

/** Extracts all static import / export-from / dynamic import specifiers with 1-based line numbers. */
function extractImports(source) {
  const results = [];
  const lines = source.split(/\r?\n/);
  const staticRe = /(?:^|\s)(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/;
  const sideEffectRe = /^\s*import\s+["']([^"']+)["']/;
  const dynamicRe = /\bimport\(\s*["']([^"']+)["']\s*\)/g;

  // Handle multi-line import/export statements by matching against full source while tracking line index
  const fullStaticRe = /(?:^|[\n;])\s*(?:import|export)\s+(?:type\s+)?(?:[^;'"\n]+|\{[\s\S]*?\})\s+from\s+["']([^"']+)["']/g;
  for (const m of source.matchAll(fullStaticRe)) {
    const line = source.slice(0, m.index).split("\n").length;
    results.push({ specifier: m[1], line });
  }
  for (let i = 0; i < lines.length; i++) {
    const lineText = lines[i];
    const side = lineText.match(sideEffectRe);
    if (side) results.push({ specifier: side[1], line: i + 1 });
    for (const dm of lineText.matchAll(dynamicRe)) {
      results.push({ specifier: dm[1], line: i + 1 });
    }
    // Single-line sanity fallback already covered above; avoid duplicates via Set below
    void staticRe;
  }

  const seen = new Set();
  return results.filter((r) => {
    const k = `${r.line}:${r.specifier}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function resolveLayer(absFile) {
  const rel = path.relative(KIT_SRC, absFile).replace(/\\/g, "/");
  if (rel.startsWith("..")) return null;
  const parts = rel.split("/");
  const top = parts[0];
  if (top === "primitives") return { layer: "primitives", slug: parts[1] ?? "" };
  if (top === "selectors") return { layer: "selectors", slug: parts[1] ?? "" };
  if (top === "widgets") return { layer: "widgets", slug: parts[1] ?? "" };
  if (top === "sections") {
    // sections/<role>/<slug>/... -> section identity is "<role>/<slug>"
    const sectionKey = parts.length >= 3 ? `${parts[1]}/${parts[2]}` : parts[1] ?? "";
    return { layer: "sections", slug: sectionKey };
  }
  if (top === "templates") {
    // templates/<kind>/<slug>/... or templates/<slug>/...
    const templateKey = parts.length >= 3 ? `${parts[1]}/${parts[2]}` : parts[1] ?? "";
    return { layer: "templates", slug: templateKey };
  }
  if (top === "html") return { layer: "html", slug: parts[1] ?? "" };
  if (top === "examples") return { layer: "examples", slug: parts[1] ?? "" };
  if (top === "i18n") return { layer: "i18n", slug: parts[1] ?? "" };
  return { layer: "root", slug: top };
}

function resolveRelativeTarget(fromFile, specifier) {
  const base = path.resolve(path.dirname(fromFile), specifier);
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.js`,
    `${base}.mjs`,
    path.join(base, "index.ts"),
    path.join(base, "index.tsx"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return base;
}

const violations = [];
function fail(file, line, rule, message) {
  const rel = path.relative(REPO_ROOT, file).replace(/\\/g, "/");
  violations.push({ rel, line, rule, message });
}

// 1. Check packages/tokens/src: must not import kit or UI frameworks
const tokenFiles = walk(TOKENS_SRC, CODE_EXT);
for (const file of tokenFiles) {
  const src = fs.readFileSync(file, "utf8");
  for (const { specifier, line } of extractImports(src)) {
    if (
      specifier.startsWith("@ecommerceui/kit") ||
      specifier === "react" ||
      specifier.startsWith("react/") ||
      specifier.startsWith("@base-ui/")
    ) {
      fail(file, line, "dag:tokens-leaf", `packages/tokens may not import "${specifier}".`);
    }
  }
}

// 2. Check packages/kit/src: DAG boundaries + forbidden imports + IP leak scan
const kitCodeFiles = walk(KIT_SRC, CODE_EXT);
const kitTextFiles = walk(KIT_SRC, TEXT_EXT);
const primitiveGraph = new Map();

const FORBIDDEN_IMPORT_PATTERNS = [
  { re: /^@offer-suite\//i, rule: "contract:no-offersuite", label: "OfferSuite package" },
  { re: /offersuite/i, rule: "contract:no-offersuite", label: "OfferSuite reference" },
  { re: /(?:^|\/)apps\//, rule: "contract:no-app-imports", label: "monorepo app import" },
  { re: /^@shopify\//i, rule: "contract:no-shopify-sdk", label: "Shopify SDK runtime import" },
  { re: /^shopify-/i, rule: "contract:no-shopify-sdk", label: "Shopify runtime package" },
];

for (const file of kitCodeFiles) {
  const src = fs.readFileSync(file, "utf8");
  const info = resolveLayer(file);
  if (!info) continue;

  const imports = extractImports(src);
  for (const { specifier, line } of imports) {
    // Contract checks on every import specifier
    for (const forbidden of FORBIDDEN_IMPORT_PATTERNS) {
      if (forbidden.re.test(specifier)) {
        fail(file, line, forbidden.rule, `Forbidden ${forbidden.label} import: "${specifier}".`);
      }
    }

    // HTML renderers must remain framework-free
    if (info.layer === "html") {
      if (specifier === "react" || specifier.startsWith("react/") || specifier.startsWith("@base-ui/")) {
        fail(file, line, "dag:html-framework-free", `html/* must stay framework-free; found "${specifier}".`);
      }
    }

    if (!specifier.startsWith(".")) continue;
    const resolvedTarget = resolveRelativeTarget(file, specifier);
    const targetInfo = resolveLayer(resolvedTarget);
    if (!targetInfo) continue;

    // Layer rules
    // examples/* are leaf demo files: they show the kit and nothing in the kit depends on them
    if (targetInfo.layer === "examples" && info.layer !== "examples") {
      fail(file, line, "dag:examples-leaf", `${info.layer}/* may not import from examples/ ("${specifier}").`);
    }
    if (info.layer === "examples") {
      if (["sections", "templates", "html", "root"].includes(targetInfo.layer)) {
        fail(file, line, "dag:examples-upward", `examples/* may import primitives/*, selectors/*, widgets/*, i18n/* and ./_lib/* only ("${specifier}").`);
      }
      if (targetInfo.layer === "examples" && targetInfo.slug !== "_lib" && resolvedTarget !== file) {
        fail(file, line, "dag:no-cross-example", `Cross-example import forbidden; share through examples/_lib/ ("${specifier}").`);
      }
    }

    if (info.layer === "i18n" && ["primitives", "selectors", "widgets", "sections", "templates"].includes(targetInfo.layer)) {
      fail(file, line, "dag:i18n-leaf", `i18n/* may not import from ${targetInfo.layer}/ ("${specifier}").`);
    }

    if (info.layer === "primitives") {
      if (["selectors", "widgets", "sections", "templates"].includes(targetInfo.layer)) {
        fail(file, line, "dag:primitives-upward", `primitives/* may not import from ${targetInfo.layer}/ ("${specifier}").`);
      }
      if (targetInfo.layer === "primitives" && resolvedTarget !== file) {
        if (!primitiveGraph.has(file)) primitiveGraph.set(file, new Set());
        primitiveGraph.get(file).add(resolvedTarget);
      }
    }

    if (info.layer === "selectors") {
      if (targetInfo.layer === "widgets") {
        fail(file, line, "dag:selectors-widgets-peer", `selectors/* may not import from widgets/ ("${specifier}").`);
      }
      if (["sections", "templates"].includes(targetInfo.layer)) {
        fail(file, line, "dag:selectors-upward", `selectors/* may not import from ${targetInfo.layer}/ ("${specifier}").`);
      }
    }

    if (info.layer === "widgets") {
      if (targetInfo.layer === "selectors") {
        fail(file, line, "dag:widgets-selectors-peer", `widgets/* may not import from selectors/ ("${specifier}").`);
      }
      if (["sections", "templates"].includes(targetInfo.layer)) {
        fail(file, line, "dag:widgets-upward", `widgets/* may not import from ${targetInfo.layer}/ ("${specifier}").`);
      }
    }

    if (info.layer === "html") {
      if (["sections", "templates"].includes(targetInfo.layer)) {
        fail(file, line, "dag:html-upward", `html/* may not import from ${targetInfo.layer}/ ("${specifier}").`);
      }
    }

    if (info.layer === "sections") {
      if (targetInfo.layer === "templates") {
        fail(file, line, "dag:sections-upward", `sections/* may not import from templates/ ("${specifier}").`);
      }
      if (targetInfo.layer === "sections" && info.slug && targetInfo.slug && info.slug !== targetInfo.slug) {
        // Allow top-level sections/index.ts and sections/registry.ts barrels only
        if (!["index.ts", "registry.ts"].includes(path.basename(file))) {
          fail(
            file,
            line,
            "dag:no-cross-section",
            `Cross-section import forbidden: sections/${info.slug} imported sections/${targetInfo.slug} ("${specifier}").`,
          );
        }
      }
    }

    if (info.layer === "templates") {
      if (targetInfo.layer === "templates" && info.slug && targetInfo.slug && info.slug !== targetInfo.slug) {
        if (!["index.ts", "registry.ts"].includes(path.basename(file))) {
          fail(
            file,
            line,
            "dag:no-cross-template",
            `Cross-template import forbidden: templates/${info.slug} imported templates/${targetInfo.slug} ("${specifier}").`,
          );
        }
      }
    }
  }
}

// 3. Cycle detection inside primitives/*
const visited = new Set();
const inStack = new Set();
function detectCycle(node, trail) {
  visited.add(node);
  inStack.add(node);
  for (const next of primitiveGraph.get(node) ?? []) {
    if (inStack.has(next)) {
      const cycle = [...trail.slice(trail.indexOf(next)), next]
        .map((p) => path.relative(KIT_SRC, p))
        .join(" -> ");
      fail(node, 1, "dag:primitives-cycle", `Circular import in primitives/: ${cycle}`);
    } else if (!visited.has(next)) {
      detectCycle(next, [...trail, next]);
    }
  }
  inStack.delete(node);
}
for (const node of primitiveGraph.keys()) {
  if (!visited.has(node)) detectCycle(node, [node]);
}

// 4. Scan all packages/kit/src text files for OfferSuite IP leaks
const LEAK_PATTERNS = [
  { re: /@offer-suite\//i, rule: "ip:no-offersuite", label: "@offer-suite package reference" },
  { re: /\boffer[\s-]?suite\b/i, rule: "ip:no-offersuite", label: "OfferSuite reference" },
  { re: /\bos-components\.css\b/i, rule: "ip:no-offersuite", label: "OfferSuite stylesheet reference" },
];

for (const file of kitTextFiles) {
  const rel = path.relative(KIT_SRC, file).replace(/\\/g, "/");
  // Skip generated shadow CSS bundles for speed & noise avoidance (their source CSS files are scanned directly)
  if (rel === "styles/shadow.css" || rel === "styles/shadow-storefront.css") continue;
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    for (const pat of LEAK_PATTERNS) {
      if (pat.re.test(lines[i])) {
        fail(file, i + 1, pat.rule, `${pat.label} found in packages/kit/src/.`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error(`\n[lint-boundaries] FAILED with ${violations.length} violation(s):\n`);
  for (const v of violations) {
    console.error(`  ${v.rel}:${v.line}  [${v.rule}]  ${v.message}`);
  }
  console.error("");
  process.exit(1);
}

console.log(
  `[lint-boundaries] PASS - scanned ${tokenFiles.length} token file(s) + ${kitCodeFiles.length} kit code file(s) + ${kitTextFiles.length} kit text file(s): ` +
    `0 DAG violations, 0 primitive cycles, 0 cross-section imports, 0 OfferSuite/Shopify leaks.`,
);

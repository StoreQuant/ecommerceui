/**
 * Shared CSS Nesting flattener backed by lightningcss@1.33.0.
 *
 * Build-time and test-time only (build-registry.mjs, build-catalog.mjs,
 * registry-and-scope.test.tsx, and the modern-css contract guard).
 * Never bundled into runtime/browser/Worker output.
 */

import { Features, transform } from "lightningcss";

/**
 * Lower CSS Nesting into flat top-level rules while preserving @layer, @media,
 * @container, @supports, @starting-style, and modern color functions.
 *
 * @param {string} css
 * @param {{ filename?: string; minify?: boolean }} [options]
 * @returns {string}
 */
export function flattenCssNesting(css, { filename = "input.css", minify = false } = {}) {
  const res = transform({
    filename,
    code: Buffer.from(css, "utf8"),
    minify,
    include: Features.Nesting,
    errorRecovery: false,
  });
  return Buffer.from(res.code).toString("utf8").replace(/#0000(?![0-9a-fA-F])/g, "transparent");
}

/**
 * Strip `@layer ...;` order statements and unwrap `@layer <name> { ... }` blocks,
 * preserving the inner rules in document order. Useful for Shadow DOM output
 * where `base.css` is already emitted strictly before component stylesheets.
 *
 * @param {string} css
 * @returns {string}
 */
export function unwrapCssLayers(css) {
  let out = "";
  let i = 0;
  const len = css.length;

  while (i < len) {
    // Skip whitespace verbatim
    if (/\s/.test(css[i])) {
      out += css[i++];
      continue;
    }
    // Preserve comments verbatim
    if (css[i] === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        out += css.slice(i);
        break;
      }
      out += css.slice(i, end + 2);
      i = end + 2;
      continue;
    }
    if (css.startsWith("@layer", i) && /[\s{;]/.test(css[i + 6] ?? "")) {
      // Scan to first '{' or ';'
      let j = i + 6;
      while (j < len && css[j] !== "{" && css[j] !== ";") j++;
      if (j >= len) break;
      if (css[j] === ";") {
        // Statement `@layer a, b;` -> drop
        i = j + 1;
        continue;
      }
      // Block `@layer name { ... }` -> unwrap inner recursively
      let depth = 1;
      let k = j + 1;
      while (k < len && depth > 0) {
        if (css[k] === "{") depth++;
        else if (css[k] === "}") depth--;
        k++;
      }
      const inner = css.slice(j + 1, k - 1);
      out += unwrapCssLayers(inner);
      i = k;
      continue;
    }
    // Copy non-@layer statement or block verbatim
    const start = i;
    while (i < len && css[i] !== "{" && css[i] !== ";") i++;
    if (i >= len) {
      out += css.slice(start);
      break;
    }
    if (css[i] === ";") {
      out += css.slice(start, i + 1);
      i++;
      continue;
    }
    // Block `{ ... }`
    let depth = 1;
    let k = i + 1;
    while (k < len && depth > 0) {
      if (css[k] === "{") depth++;
      else if (css[k] === "}") depth--;
      k++;
    }
    out += css.slice(start, k);
    i = k;
  }

  return out;
}

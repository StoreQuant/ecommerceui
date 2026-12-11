/**
 * Modern CSS -> `.cui-*` Class Compiler for plain HTML output.
 *
 * Powered by `lightningcss@1.33.0` (build-time and test-time only).
 *
 * Contract:
 *   1. `[data-slot="X"]` -> `.cui-X`
 *   2. Static value attribute `[data-<attr>="<val>"]` on slot `X` -> `.cui-X--<val>`
 *      (or `.cui-X--<attr>-<val>` if two static attributes on slot `X` share `<val>`).
 *   3. Static boolean attribute `[data-<attr>]` on slot `X` -> `.cui-X--<attr>`.
 *   4. Runtime state attributes (`data-checked`, `data-selected`, `data-disabled`, `data-open`,
 *      `data-state`, etc.) stay attributes (optionally expanded with native fallbacks).
 *   5. Component rules drop the `.cui-root` prefix; `base.css` resets stay scoped to
 *      `:where(.cui-root)`.
 *   6. Fails the build if any compiled class collides with a reserved class (`ec-*` roles,
 *      `cui-root`, `cui-sr-only`, Tailwind utilities, or any other compiled mapping).
 *   7. Output is flattened (no nesting), comment-free, layered, and formatted one rule per line.
 */

import fs from "node:fs";
import { Features, transform } from "lightningcss";

export const STATIC_VALUE_ATTRS = new Set([
  "variant",
  "size",
  "layout",
  "orientation",
  "appearance",
  "position",
  "placement",
  "align",
  "justify",
  "shape",
  "tone",
  "spacing",
  "columns",
  "density",
  "weight",
  "edge",
  "direction",
  "ratio",
  "control-size",
  "emphasis",
  "grid-from",
  "icon",
  "inset",
  "label-placement",
  "loop",
  "media",
  "number-style",
  "part",
  "radius",
  "side",
  "check",
  "animation",
  "rules",
  "surface",
  "grid-basis",
  "static-from",
]);

export const STATIC_BOOL_ATTRS = new Set([
  "block",
  "flush",
  "compact",
  "tabular",
  "buy-box-tiles",
  "tier-uniform",
  "pack-perks",
  "bold",
  "clone",
  "compare",
  "described",
  "extendable",
  "light",
  "lock-scroll",
  "pause-on-hover",
  "plain",
  "separated",
  "sticky",
]);

export const DYNAMIC_STATE_ATTRS = new Set([
  "checked",
  "unchecked",
  "selected",
  "disabled",
  "loading",
  "inactive",
  "open",
  "popup-open",
  "panel-open",
  "reveal",
  "status",
  "state",
  "highlighted",
  "pressed",
  "sold-out",
  "empty",
  "full",
  "active",
  "closing",
  "entering",
  "opening",
  "starting-style",
  "ending-style",
  "settling",
  "collapsed",
  "complete",
  "dragging",
  "draggable",
  "held",
  "pointer",
  "scratching",
  "swiping",
  "expired",
  "flipped",
  "hidden",
  "invalid",
  "limit-feedback",
  "motion",
  "paused",
  "pending",
  "placeholder",
  "ready",
  "revealed",
  "scrollable",
  "unlocked",
  "visible",
  "current",
  "closed",
]);

/**
 * Known TypeScript prop value domains for slots whose CSS uses presence checks (`[data-variant]`,
 * `[data-columns]`, `[data-layout]`, `[data-shape]`) or prefix/suffix operators (`[data-position^="top"]`,
 * `[data-position$="-end"]`). Merged with values discovered dynamically from the CSS corpus.
 */
const KNOWN_SLOT_ATTR_VALUES = {
  "selector-card::variant": ["checkbox-card"],
  "selector-card::size": ["sm", "md", "lg"],
  "selector-card::control-size": ["md", "lg"],
  "selector-card::orientation": ["row", "column"],
  "selector-card::align": ["start", "center", "end"],
  "selector-card-media::layout": ["thumbnail", "full", "bleed"],
  "selector-card-media::radius": ["none", "sm", "md", "lg", "full"],
  "selector-card-label::position": [
    "top-start",
    "top-center",
    "top-end",
    "bottom-start",
    "bottom-center",
    "bottom-end",
    "start-top",
    "start-center",
    "start-bottom",
  ],
  "selector-card-label::shape": ["pill", "rounded", "box"],
  "item-tag::position": ["top-start", "start-top", "start-center", "start-bottom"],
  "price::variant": ["compact", "display"],
  "switch-control::variant": ["solid", "outline", "plain"],
  "selector-card-indicator::variant": ["solid", "outline", "plain"],
  "variant-swatch-list::columns": ["1", "2", "3", "4", "5", "6"],
  "variant-swatch-list::variant": ["card", "chip", "color", "image", "outline", "text"],
  "variant-swatch-item::variant": ["card", "chip", "color", "image", "outline", "text"],
  "variant-select-option::variant": ["default", "media"],
  "variant-select-label::variant": [
    "accent",
    "danger",
    "highlight",
    "info",
    "neutral",
    "outline",
    "positive",
    "sale",
    "solid",
    "success",
    "urgency",
    "warning",
  ],
  "variant-select-value::animation": ["none", "fade", "slide", "scale"],
  "gift::variant": ["accent", "card", "grid", "list", "muted", "outline", "solid", "tile"],
};

/**
 * Deterministic owner slots for the 11 slotless static attribute selectors present in the
 * 44 kit CSS files (where a rule styles e.g. `[data-orientation="column"] > [data-slot="selector-card-media"]`
 * or `[data-slot="button-label"] > [data-position="start"]` without repeating `[data-slot="..."]`).
 */
const SLOTLESS_ATTR_OWNERS = {
  "position=start": ["button-icon", "button-counter-region"],
  "position=end": ["button-icon", "button-counter-region"],
  "position=inline": ["button-icon", "button-counter-region"],
  "buy-box-tiles": ["selector-group"],
  "pack-perks": ["selector-card-features"],
  "variant=checkbox-card": ["selector-card"],
  "icon=custom": ["selector-card-feature"],
  "appearance=dot": ["selector-card-indicator"],
  "orientation=column": ["selector-card"],
  "orientation=row": ["selector-card"],
  "align=center": ["selector-card"],
};

const NATIVE_STATE_SELECTORS = {
  "[data-checked]": '[aria-checked="true"], :checked, label:has(> input:checked)',
  "[data-unchecked]": '[aria-checked="false"], input:not(:checked), label:has(> input:not(:checked))',
  "[data-selected]": '[aria-selected="true"], label:has(> input:checked)',
  "[data-disabled]": ':disabled, [aria-disabled="true"], label:has(> input:disabled)',
  "[data-open]": "[open]",
  "[data-popup-open]": '[aria-expanded="true"]',
  "[data-panel-open]": "[open] > summary",
};

function sanitizeLightningOutput(css) {
  return css.replace(/#0000(?![0-9a-fA-F])/g, "transparent");
}

function flattenWithLightning(css, filename = "input.css") {
  const res = transform({
    filename,
    code: Buffer.from(css, "utf8"),
    minify: false,
    include: Features.Nesting,
    errorRecovery: false,
  });
  return sanitizeLightningOutput(Buffer.from(res.code).toString("utf8"));
}

/** Extract all `.ec-*` editorial role class names + reserved kit classes (`cui-root`, `cui-sr-only`). */
export function loadReservedClasses(rolesCssPath) {
  const reserved = new Set(["cui-root", "cui-sr-only"]);
  if (rolesCssPath && fs.existsSync(rolesCssPath)) {
    const raw = fs.readFileSync(rolesCssPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const m of raw.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g)) {
      // Only class selectors in preludes (skip decimal numbers like .08em)
      if (/^[a-zA-Z_-]/.test(m[1])) {
        reserved.add(m[1]);
      }
    }
  }
  return reserved;
}

function splitSelectorIntoCompounds(sel) {
  const compounds = [];
  let cur = [];
  for (const node of sel) {
    if (node.type === "combinator") {
      compounds.push({ nodes: cur, combinatorAfter: node });
      cur = [];
    } else {
      cur.push(node);
    }
  }
  compounds.push({ nodes: cur, combinatorAfter: null });
  return compounds;
}

function joinCompounds(compounds) {
  const out = [];
  for (const item of compounds) {
    out.push(...item.nodes);
    if (item.combinatorAfter) out.push(item.combinatorAfter);
  }
  return out;
}

function isStaticAttrName(attr) {
  return STATIC_VALUE_ATTRS.has(attr) || STATIC_BOOL_ATTRS.has(attr);
}

/** Make AST node for bare `[data-slot]` -> `[class*="cui-"]:not(.cui-root, .cui-sr-only)`. */
function makeAnyCuiSlotNodes() {
  return [
    {
      type: "attribute",
      namespace: null,
      name: "class",
      operation: { operator: "substring", value: "cui-", caseSensitivity: "case-sensitive" },
    },
    {
      type: "pseudo-class",
      kind: "not",
      selectors: [
        [{ type: "class", name: "cui-root" }],
        [{ type: "class", name: "cui-sr-only" }],
      ],
    },
  ];
}

function makeClassNode(name) {
  return { type: "class", name };
}

function makeIsOrSingleClassNode(classNames) {
  const unique = [...new Set(classNames)];
  if (unique.length === 0) return null;
  if (unique.length === 1) return makeClassNode(unique[0]);
  return {
    type: "pseudo-class",
    kind: "is",
    selectors: unique.map((n) => [makeClassNode(n)]),
  };
}

/** Check if every branch in a `:is(...)` / `:where(...)` pseudo-class targets a single slot without combinators. */
function extractMultiSlotPseudo(node) {
  if (node.type !== "pseudo-class" || (node.kind !== "is" && node.kind !== "where")) return null;
  if (!Array.isArray(node.selectors) || node.selectors.length < 2) return null;
  const slots = [];
  for (const br of node.selectors) {
    if (br.some((c) => c.type === "combinator")) return null;
    const slotAttr = br.find(
      (c) => c.type === "attribute" && c.name === "data-slot" && c.operation?.operator === "equal",
    );
    if (!slotAttr) return null;
    slots.push(slotAttr.operation.value);
  }
  return slots;
}

function nodeContainsDataSlot(node) {
  if (node.type === "attribute" && node.name === "data-slot") return true;
  if (node.type === "pseudo-class") {
    if (Array.isArray(node.selectors) && node.selectors.some((br) => br.some(nodeContainsDataSlot))) return true;
    if (Array.isArray(node.of) && node.of.some((br) => br.some(nodeContainsDataSlot))) return true;
  }
  return false;
}

function nodeContainsStaticAttr(node) {
  if (node.type === "attribute" && node.name.startsWith("data-") && node.name !== "data-slot") {
    return isStaticAttrName(node.name.slice(5));
  }
  if (node.type === "pseudo-class" && (node.kind === "is" || node.kind === "where" || node.kind === "not")) {
    if (nodeContainsDataSlot(node)) return false;
    return (node.selectors || []).some((br) => br.some((c) => nodeContainsStaticAttr(c)));
  }
  return false;
}

/**
 * Create a deterministic class compiler from the full kit CSS corpus.
 *
 * @param {Array<{ filename: string; css: string; isBase?: boolean }>} cssInputs
 * @param {{ reservedClasses?: Set<string> | string[]; rolesCssPath?: string }} [options]
 */
export function createClassCompiler(cssInputs, options = {}) {
  const reservedClasses =
    options.reservedClasses instanceof Set
      ? new Set(options.reservedClasses)
      : options.reservedClasses
        ? new Set(options.reservedClasses)
        : loadReservedClasses(options.rolesCssPath);

  const knownSlots = new Set();
  const valuesBySlotAttr = new Map(); // "slot::attr" -> Set<string>
  const attrsBySlotToken = new Map(); // "slot::token" -> Set<attr>

  function recordSlotAttrValue(slot, attr, value) {
    knownSlots.add(slot);
    const saKey = `${slot}::${attr}`;
    if (!valuesBySlotAttr.has(saKey)) valuesBySlotAttr.set(saKey, new Set());
    valuesBySlotAttr.get(saKey).add(value);
    const stKey = `${slot}::${value}`;
    if (!attrsBySlotToken.has(stKey)) attrsBySlotToken.set(stKey, new Set());
    attrsBySlotToken.get(stKey).add(attr);
  }

  function recordSlotBoolAttr(slot, attr) {
    knownSlots.add(slot);
    const stKey = `${slot}::${attr}`;
    if (!attrsBySlotToken.has(stKey)) attrsBySlotToken.set(stKey, new Set());
    attrsBySlotToken.get(stKey).add(attr);
  }

  // Seed known TSX prop domains first
  for (const [key, vals] of Object.entries(KNOWN_SLOT_ATTR_VALUES)) {
    const [slot, attr] = key.split("::");
    for (const v of vals) recordSlotAttrValue(slot, attr, v);
  }

  // Pass 1: Flatten & scan entire CSS corpus to discover all (slot, attr, value) triples
  function scanSelector(sel, inheritedSlots = []) {
    const compounds = splitSelectorIntoCompounds(sel);
    for (const { nodes } of compounds) {
      const directSlots = [];
      for (const n of nodes) {
        if (n.type === "attribute" && n.name === "data-slot" && n.operation?.operator === "equal") {
          directSlots.push(n.operation.value);
          knownSlots.add(n.operation.value);
        } else {
          const multi = extractMultiSlotPseudo(n);
          if (multi) {
            for (const s of multi) {
              directSlots.push(s);
              knownSlots.add(s);
            }
          }
        }
      }
      const effSlots = directSlots.length ? directSlots : inheritedSlots;

      for (const n of nodes) {
        if (n.type === "attribute" && n.name.startsWith("data-") && n.name !== "data-slot") {
          const attr = n.name.slice(5);
          if (STATIC_VALUE_ATTRS.has(attr) && n.operation?.operator === "equal") {
            for (const s of effSlots) recordSlotAttrValue(s, attr, n.operation.value);
          } else if (STATIC_BOOL_ATTRS.has(attr) && !n.operation) {
            for (const s of effSlots) recordSlotBoolAttr(s, attr);
          }
        }
        if (n.type === "pseudo-class") {
          if (Array.isArray(n.selectors)) {
            const nextInherited =
              n.kind === "is" || n.kind === "where" || n.kind === "not" ? effSlots : [];
            for (const sub of n.selectors) scanSelector(sub, nextInherited);
          }
          if (Array.isArray(n.of)) {
            for (const sub of n.of) scanSelector(sub, []);
          }
        }
      }
    }
  }

  for (const input of cssInputs) {
    const flat = flattenWithLightning(input.css, input.filename);
    transform({
      filename: input.filename,
      code: Buffer.from(flat, "utf8"),
      visitor: {
        Selector(sel) {
          scanSelector(sel, []);
        },
      },
    });
  }

  // Build disambiguation set: any (slot, token) shared by >= 2 distinct static attributes
  const disambiguatedTokens = new Set();
  for (const [stKey, attrs] of attrsBySlotToken.entries()) {
    if (attrs.size > 1) disambiguatedTokens.add(stKey);
  }

  // Track mapping provenance: compiledClass -> canonical source key (to detect accidental duplicates)
  const classProvenance = new Map();

  function registerClass(cls, sourceKey, emittedClasses) {
    const existing = classProvenance.get(cls);
    if (existing && existing !== sourceKey) {
      throw new Error(
        `[compile-cui-classes] Class name collision: "${cls}" mapped from both "${existing}" and "${sourceKey}".`,
      );
    }
    classProvenance.set(cls, sourceKey);
    if (emittedClasses) emittedClasses.add(cls);
    return cls;
  }

  function resolveSlotClass(slot, emittedClasses = null) {
    return registerClass(`cui-${slot}`, `slot:${slot}`, emittedClasses);
  }

  function resolveValueModifierClass(slot, attr, value, emittedClasses = null) {
    const disambig = disambiguatedTokens.has(`${slot}::${value}`);
    const cls = disambig ? `cui-${slot}--${attr}-${value}` : `cui-${slot}--${value}`;
    return registerClass(cls, `slot:${slot}[data-${attr}="${value}"]`, emittedClasses);
  }

  function resolveBoolModifierClass(slot, attr, emittedClasses = null) {
    return registerClass(`cui-${slot}--${attr}`, `slot:${slot}[data-${attr}]`, emittedClasses);
  }

  function assertNoCollisions(emittedClasses, extraReservedClasses = []) {
    const extraSet =
      extraReservedClasses instanceof Set ? extraReservedClasses : new Set(extraReservedClasses);
    for (const cls of emittedClasses) {
      if (reservedClasses.has(cls)) {
        const src = classProvenance.get(cls) || cls;
        throw new Error(
          `[compile-cui-classes] Compiled class ".${cls}" (from ${src}) collides with reserved class ".${cls}".`,
        );
      }
      if (extraSet.has(cls)) {
        const src = classProvenance.get(cls) || cls;
        throw new Error(
          `[compile-cui-classes] Compiled class ".${cls}" (from ${src}) collides with existing output class ".${cls}".`,
        );
      }
    }
  }

  function resolveKnownValuesForAttr(slot, attr) {
    const set = valuesBySlotAttr.get(`${slot}::${attr}`);
    return set ? [...set].sort() : [];
  }

  /** Rewrite one static attribute AST node on a known slot (or slotless fallback). */
  function rewriteStaticAttrNode(node, slot, filename, emittedClasses) {
    const attr = node.name.slice(5);
    const op = node.operation;

    // Slotless static attribute (no data-slot on this compound or enclosing :is/:where/:not)
    if (!slot) {
      const lookupKey = op?.operator === "equal" ? `${attr}=${op.value}` : !op ? attr : null;
      const owners = lookupKey ? SLOTLESS_ATTR_OWNERS[lookupKey] : null;
      if (!owners || owners.length === 0) {
        throw new Error(
          `[compile-cui-classes] Unmapped slotless static attribute [data-${attr}${
            op ? `${op.operator}"${op.value}"` : ""
          }] in ${filename}.`,
        );
      }
      const classes = owners.map((ownerSlot) =>
        op?.operator === "equal"
          ? resolveValueModifierClass(ownerSlot, attr, op.value, emittedClasses)
          : resolveBoolModifierClass(ownerSlot, attr, emittedClasses),
      );
      return [makeIsOrSingleClassNode(classes)];
    }

    // Exact equality `[data-attr="val"]`
    if (op?.operator === "equal") {
      if (STATIC_VALUE_ATTRS.has(attr)) {
        return [makeClassNode(resolveValueModifierClass(slot, attr, op.value, emittedClasses))];
      }
      if (STATIC_BOOL_ATTRS.has(attr)) {
        if (op.value === "false") return [node];
        return [makeClassNode(resolveBoolModifierClass(slot, attr, emittedClasses))];
      }
    }

    // Prefix / suffix / substring operator on static value attr (e.g. `[data-position^="top"]`)
    if (op && STATIC_VALUE_ATTRS.has(attr)) {
      const domain = resolveKnownValuesForAttr(slot, attr);
      const matched = domain.filter((v) => {
        if (op.operator === "prefix") return v.startsWith(op.value);
        if (op.operator === "suffix") return v.endsWith(op.value);
        if (op.operator === "substring") return v.includes(op.value);
        if (op.operator === "dash-match") return v === op.value || v.startsWith(`${op.value}-`);
        return false;
      });
      if (matched.length === 0) {
        throw new Error(
          `[compile-cui-classes] No known values matched [data-${attr} ${op.operator} "${op.value}"] on slot "${slot}" in ${filename}.`,
        );
      }
      const classes = matched.map((v) => resolveValueModifierClass(slot, attr, v, emittedClasses));
      return [makeIsOrSingleClassNode(classes)];
    }

    // Presence-only `[data-attr]`
    if (!op) {
      if (STATIC_BOOL_ATTRS.has(attr)) {
        return [makeClassNode(resolveBoolModifierClass(slot, attr, emittedClasses))];
      }
      if (STATIC_VALUE_ATTRS.has(attr)) {
        const domain = resolveKnownValuesForAttr(slot, attr);
        const classes = domain.map((v) => resolveValueModifierClass(slot, attr, v, emittedClasses));
        // Also match bare boolean form if HTML ever wrote bare `data-columns` / `data-animation`
        if (attr === "columns" || attr === "animation" || attr === "shape") {
          classes.unshift(resolveBoolModifierClass(slot, attr, emittedClasses));
        }
        if (classes.length === 0) {
          throw new Error(
            `[compile-cui-classes] Presence check [data-${attr}] on slot "${slot}" has empty value domain in ${filename}.`,
          );
        }
        return [makeIsOrSingleClassNode(classes)];
      }
    }

    return [node];
  }

  function transformSelector(sel, { isBase, filename, emittedClasses, inheritedSlot = null, depth = 0 }) {
    let compounds = splitSelectorIntoCompounds(sel);

    // 1. Handle leading `.cui-root` at selector root (depth === 0) or inside nested `:is(...)` from lightningcss
    if (compounds.length > 0) {
      const first = compounds[0];
      const rootIdx = first.nodes.findIndex((n) => n.type === "class" && n.name === "cui-root");
      if (rootIdx !== -1) {
        if (isBase) {
          // Base resets stay scoped to `:where(.cui-root)` (only wrap at top level, never re-wrap inside `:where`)
          if (depth === 0) {
            first.nodes = [
              ...first.nodes.slice(0, rootIdx),
              {
                type: "pseudo-class",
                kind: "where",
                selectors: [[{ type: "class", name: "cui-root" }]],
              },
              ...first.nodes.slice(rootIdx + 1),
            ];
          }
        } else {
          // Component rules lose the `.cui-root` prefix
          const restFirst = first.nodes.filter((_, idx) => idx !== rootIdx);
          if (restFirst.length === 0 && first.combinatorAfter?.value === "descendant" && compounds.length > 1) {
            // Simple `.cui-root <descendant> ...` -> drop leading `.cui-root `
            compounds = compounds.slice(1);
          } else if (restFirst.length > 0 && first.combinatorAfter) {
            // `.cui-root[data-motion="off"] ...` -> `[data-motion="off"] ...`
            first.nodes = restFirst;
          } else if (restFirst.length > 0 && !first.combinatorAfter && depth === 0) {
            // `.cui-root:has(> [data-slot="promo-bar"][data-sticky]:only-child)` -> keep `:where(.cui-root):has(...)`
            first.nodes = [
              ...first.nodes.slice(0, rootIdx),
              {
                type: "pseudo-class",
                kind: "where",
                selectors: [[{ type: "class", name: "cui-root" }]],
              },
              ...first.nodes.slice(rootIdx + 1),
            ];
          }
        }
      }
    }

    // 2. Transform each compound segment
    const outCompounds = compounds.map(({ nodes, combinatorAfter }) => {
      // Check for `:is([data-slot="a"], [data-slot="b"])[data-static=...]` and distribute static attrs into branches
      const multiIdx = nodes.findIndex((n) => extractMultiSlotPseudo(n) !== null);
      if (multiIdx !== -1) {
        const hasOuterStatic = nodes.some((n, idx) => idx !== multiIdx && nodeContainsStaticAttr(n));
        if (hasOuterStatic) {
          const multiNode = nodes[multiIdx];
          const staticNodes = [];
          const keepOuter = [];
          for (let i = 0; i < nodes.length; i++) {
            if (i === multiIdx) continue;
            if (nodeContainsStaticAttr(nodes[i])) staticNodes.push(nodes[i]);
            else keepOuter.push(nodes[i]);
          }
          const distributedBranches = multiNode.selectors.map((br) =>
            transformSelector([...br, ...staticNodes], {
              isBase,
              filename,
              emittedClasses,
              inheritedSlot: null,
              depth: depth + 1,
            }),
          );
          const transformedKeep = transformCompoundNodes(keepOuter, {
            isBase,
            filename,
            emittedClasses,
            slot: null,
            depth,
          });
          return {
            nodes: [
              { type: "pseudo-class", kind: multiNode.kind, selectors: distributedBranches },
              ...transformedKeep,
            ],
            combinatorAfter,
          };
        }
      }

      const directSlotNode = nodes.find(
        (n) => n.type === "attribute" && n.name === "data-slot" && n.operation?.operator === "equal",
      );
      const slot = directSlotNode ? directSlotNode.operation.value : inheritedSlot;

      return {
        nodes: transformCompoundNodes(nodes, { isBase, filename, emittedClasses, slot, depth }),
        combinatorAfter,
      };
    });

    return joinCompounds(outCompounds);
  }

  function transformCompoundNodes(nodes, { isBase, filename, emittedClasses, slot, depth }) {
    const out = [];
    let hasDirectSlot = false;

    for (const n of nodes) {
      // `[data-slot...]`
      if (n.type === "attribute" && n.name === "data-slot") {
        if (n.operation?.operator === "equal") {
          hasDirectSlot = true;
          out.push(makeClassNode(resolveSlotClass(n.operation.value, emittedClasses)));
          continue;
        }
        if (n.operation?.operator === "prefix") {
          // `[data-slot^="offer-card-"]` -> `[class*="cui-offer-card-"]`
          out.push({
            type: "attribute",
            namespace: null,
            name: "class",
            operation: {
              operator: "substring",
              value: `cui-${n.operation.value}`,
              caseSensitivity: "case-sensitive",
            },
          });
          continue;
        }
        if (!n.operation) {
          // Bare `[data-slot]`
          if (hasDirectSlot && slot) {
            // Intentional specificity bump `[data-slot="price-amount"][data-slot]` -> `.cui-price-amount.cui-price-amount`
            out.push(makeClassNode(resolveSlotClass(slot, emittedClasses)));
          } else {
            out.push(...makeAnyCuiSlotNodes());
          }
          continue;
        }
      }

      // Other `data-*` attributes
      if (n.type === "attribute" && n.name.startsWith("data-")) {
        const attr = n.name.slice(5);
        if (isStaticAttrName(attr)) {
          out.push(...rewriteStaticAttrNode(n, slot, filename, emittedClasses));
          continue;
        }
        // Dynamic state attribute -> preserve as-is
        out.push(n);
        continue;
      }

      // Pseudo-classes with nested selector lists
      if (n.type === "pseudo-class") {
        if (Array.isArray(n.selectors)) {
          const nextInherited =
            n.kind === "is" || n.kind === "where" || n.kind === "not" ? slot : null;
          let transformedSelectors = n.selectors.map((sub) =>
            transformSelector(sub, {
              isBase,
              filename,
              emittedClasses,
              inheritedSlot: nextInherited,
              depth: depth + 1,
            }),
          );
          // Simplify `:not(:is(.a, .b))` -> `:not(.a, .b)`
          if (n.kind === "not") {
            const flattenedNot = [];
            for (const sub of transformedSelectors) {
              if (
                sub.length === 1 &&
                sub[0].type === "pseudo-class" &&
                sub[0].kind === "is" &&
                Array.isArray(sub[0].selectors)
              ) {
                flattenedNot.push(...sub[0].selectors);
              } else {
                flattenedNot.push(sub);
              }
            }
            transformedSelectors = flattenedNot;
          }
          out.push({ ...n, selectors: transformedSelectors });
          continue;
        }
        if (Array.isArray(n.of)) {
          out.push({
            ...n,
            of: n.of.map((sub) =>
              transformSelector(sub, {
                isBase,
                filename,
                emittedClasses,
                inheritedSlot: null,
                depth: depth + 1,
              }),
            ),
          });
          continue;
        }
      }

      out.push(n);
    }

    return out;
  }

  /**
   * Compile one kit CSS file from `[data-slot]` source to `.cui-*` classes.
   */
  function compileCss(rawCss, { filename = "input.css", isBase = false, nativeState = false, extraReservedClasses = [] } = {}) {
    const flat = flattenWithLightning(rawCss, filename);
    const emittedClasses = new Set();

    const transformed = transform({
      filename,
      code: Buffer.from(flat, "utf8"),
      minify: false,
      errorRecovery: false,
      visitor: {
        Selector(sel) {
          return transformSelector(sel, { isBase, filename, emittedClasses, inheritedSlot: null, depth: 0 });
        },
      },
    });

    assertNoCollisions(emittedClasses, extraReservedClasses);

    let css = sanitizeLightningOutput(Buffer.from(transformed.code).toString("utf8"));
    if (nativeState) {
      css = withNativeStateCss(css);
    }
    return { css, emittedClasses };
  }

  /**
   * Rewrite HTML or Liquid markup tags from `data-slot` + static `data-*` attributes to `.cui-*` classes.
   * Preserves all runtime state attributes (`data-checked`, `data-open`, etc.), `aria-*`, and Liquid tags.
   */
  function compileMarkup(html, { extraReservedClasses = [] } = {}) {
    const presentCuiClasses = new Set();
    const usedNonCuiClasses = new Set();
    const emittedClasses = new Set();

    // Tokenize carefully so we never touch <script>, <style>, <!-- ... -->, {% ... %}, or {{ ... }}
    let out = "";
    let i = 0;
    const len = html.length;

    while (i < len) {
      // HTML comment
      if (html.startsWith("<!--", i)) {
        const end = html.indexOf("-->", i + 4);
        if (end === -1) { out += html.slice(i); break; }
        out += html.slice(i, end + 3);
        i = end + 3;
        continue;
      }
      // Liquid tag {% ... %} or {{ ... }}
      if (html[i] === "{" && (html[i + 1] === "%" || html[i + 1] === "{")) {
        const closer = html[i + 1] === "%" ? "%}" : "}}";
        const end = html.indexOf(closer, i + 2);
        if (end === -1) { out += html.slice(i); break; }
        out += html.slice(i, end + 2);
        i = end + 2;
        continue;
      }
      // Raw <script> or <style> block
      if (html[i] === "<") {
        const rawTag = html.slice(i, i + 10).match(/^<(script|style)(?=[\s>])/i);
        if (rawTag) {
          const closeRe = new RegExp(`</${rawTag[1]}\\s*>`, "i");
          const rest = html.slice(i);
          const cm = closeRe.exec(rest);
          if (!cm) { out += rest; break; }
          out += rest.slice(0, cm.index + cm[0].length);
          i += cm.index + cm[0].length;
          continue;
        }
        // Opening HTML tag
        const openMatch = html.slice(i).match(/^<([a-z][a-z0-9-]*)\b/i);
        if (openMatch) {
          const tagName = openMatch[1];
          // Scan to closing '>' while respecting quotes and Liquid {{ ... }} / {% ... %}
          let j = i + openMatch[0].length;
          let quote = null;
          while (j < len) {
            const ch = html[j];
            if (quote) {
              if (ch === quote) quote = null;
              j++;
              continue;
            }
            if (ch === "{" && (html[j + 1] === "%" || html[j + 1] === "{")) {
              const closer = html[j + 1] === "%" ? "%}" : "}}";
              const end = html.indexOf(closer, j + 2);
              j = end === -1 ? len : end + 2;
              continue;
            }
            if (ch === '"' || ch === "'") { quote = ch; j++; continue; }
            if (ch === ">") { j++; break; }
            j++;
          }
          const fullTag = html.slice(i, j);
          out += rewriteOpeningTag(fullTag, tagName, presentCuiClasses, usedNonCuiClasses, emittedClasses);
          i = j;
          continue;
        }
      }
      out += html[i++];
    }

    assertNoCollisions(emittedClasses, [...extraReservedClasses, ...usedNonCuiClasses]);
    return { html: out, presentCuiClasses, usedNonCuiClasses, emittedClasses };
  }

  function rewriteOpeningTag(fullTag, tagName, presentCuiClasses, usedNonCuiClasses, emittedClasses) {
    const selfClosing = fullTag.endsWith("/>");
    const attrSlice = fullTag.slice(1 + tagName.length, selfClosing ? -2 : -1);

    // Parse attributes while preserving Liquid expressions intact
    const tokens = [];
    let k = 0;
    const n = attrSlice.length;
    while (k < n) {
      while (k < n && /\s/.test(attrSlice[k])) k++;
      if (k >= n) break;
      // Liquid tag inside opening tag (e.g. `{{ block.shopify_attributes }}` or `{% if ... %}checked{% endif %}`)
      if (attrSlice[k] === "{" && (attrSlice[k + 1] === "%" || attrSlice[k + 1] === "{")) {
        const closer = attrSlice[k + 1] === "%" ? "%}" : "}}";
        const end = attrSlice.indexOf(closer, k + 2);
        const endIdx = end === -1 ? n : end + 2;
        tokens.push({ kind: "raw", raw: attrSlice.slice(k, endIdx) });
        k = endIdx;
        continue;
      }
      // Attribute name
      const nameStart = k;
      while (k < n && !/[\s=/>]/.test(attrSlice[k])) k++;
      const name = attrSlice.slice(nameStart, k);
      if (!name) { k++; continue; }
      while (k < n && /\s/.test(attrSlice[k])) k++;
      if (attrSlice[k] === "=") {
        k++;
        while (k < n && /\s/.test(attrSlice[k])) k++;
        let val = "";
        let quote = '"';
        if (attrSlice[k] === '"' || attrSlice[k] === "'") {
          quote = attrSlice[k++];
          const vStart = k;
          while (k < n && attrSlice[k] !== quote) k++;
          val = attrSlice.slice(vStart, k);
          if (attrSlice[k] === quote) k++;
        } else {
          const vStart = k;
          while (k < n && !/[\s/>]/.test(attrSlice[k])) k++;
          val = attrSlice.slice(vStart, k);
        }
        tokens.push({ kind: "attr", name, lower: name.toLowerCase(), value: val, quote, hasValue: true });
      } else {
        tokens.push({ kind: "attr", name, lower: name.toLowerCase(), value: "", quote: '"', hasValue: false });
      }
    }

    // Track existing classes on every tag (even non-slot tags)
    const classToken = tokens.find((t) => t.kind === "attr" && t.lower === "class");
    const existingClasses = classToken
      ? classToken.value.split(/\s+/).filter(Boolean)
      : [];
    for (const cls of existingClasses) {
      if (cls.includes("{{") || cls.includes("{%")) continue;
      if (cls.startsWith("cui-")) presentCuiClasses.add(cls);
      else usedNonCuiClasses.add(cls);
    }

    const slotToken = tokens.find((t) => t.kind === "attr" && t.lower === "data-slot");
    if (!slotToken || !slotToken.hasValue || slotToken.value.includes("{{") || slotToken.value.includes("{%")) {
      return fullTag;
    }

    const slot = slotToken.value;
    const addedClasses = [];

    if (slot === "commerce-root") {
      // CommerceRoot already carries `class="cui-root"`; drop data-slot/part only
      if (!existingClasses.includes("cui-root")) {
        addedClasses.push("cui-root");
        presentCuiClasses.add("cui-root");
      }
    } else {
      const slotCls = resolveSlotClass(slot, emittedClasses);
      addedClasses.push(slotCls);
      presentCuiClasses.add(slotCls);
    }

    const keptTokens = [];
    for (const tok of tokens) {
      if (tok.kind === "raw") {
        keptTokens.push(tok);
        continue;
      }
      if (tok.lower === "data-slot" || tok.lower === "part") {
        continue;
      }
      if (tok.lower === "class") {
        continue; // re-inserted merged below
      }
      if (slot !== "commerce-root" && tok.lower.startsWith("data-")) {
        const attr = tok.lower.slice(5);
        const isDynamicLiquidVal = tok.hasValue && (tok.value.includes("{{") || tok.value.includes("{%"));
        if (!isDynamicLiquidVal) {
          if (STATIC_VALUE_ATTRS.has(attr)) {
            if (tok.hasValue && tok.value !== "") {
              const modCls = resolveValueModifierClass(slot, attr, tok.value, emittedClasses);
              addedClasses.push(modCls);
              presentCuiClasses.add(modCls);
            } else {
              const modCls = resolveBoolModifierClass(slot, attr, emittedClasses);
              addedClasses.push(modCls);
              presentCuiClasses.add(modCls);
            }
            continue;
          }
          if (STATIC_BOOL_ATTRS.has(attr)) {
            if (!tok.hasValue || tok.value === "" || tok.value === "true") {
              const modCls = resolveBoolModifierClass(slot, attr, emittedClasses);
              addedClasses.push(modCls);
              presentCuiClasses.add(modCls);
            }
            continue;
          }
        }
      }
      keptTokens.push(tok);
    }

    const mergedClasses = [];
    for (const c of [...addedClasses, ...existingClasses]) {
      if (!mergedClasses.includes(c)) mergedClasses.push(c);
    }

    const renderedParts = [];
    if (mergedClasses.length > 0) {
      renderedParts.push(`class="${mergedClasses.join(" ")}"`);
    }
    for (const tok of keptTokens) {
      if (tok.kind === "raw") {
        renderedParts.push(tok.raw);
      } else if (!tok.hasValue) {
        renderedParts.push(tok.name);
      } else if (tok.lower.startsWith("data-") && tok.value === "") {
        renderedParts.push(tok.name);
      } else {
        renderedParts.push(`${tok.name}=${tok.quote}${tok.value}${tok.quote}`);
      }
    }

    const space = renderedParts.length ? " " + renderedParts.join(" ") : "";
    return `<${tagName}${space}${selfClosing ? "/>" : ">"}`;
  }

  return {
    knownSlots,
    disambiguatedTokens,
    reservedClasses,
    resolveSlotClass,
    resolveValueModifierClass,
    resolveBoolModifierClass,
    assertNoCollisions,
    compileCss,
    compileMarkup,
  };
}

/**
 * Expand runtime state attribute selectors (`[data-checked]`, `[data-open]`, etc.)
 * with their native HTML fallbacks (`:checked`, `[aria-checked="true"]`, `[open]`, etc.).
 */
export function withNativeStateSelector(selector) {
  let out = "";
  const open = [];
  for (let i = 0; i < selector.length; i++) {
    const attr = Object.keys(NATIVE_STATE_SELECTORS).find((name) => selector.startsWith(name, i));
    if (attr) {
      const insideHas = open.includes(true);
      const native = NATIVE_STATE_SELECTORS[attr]
        .split(", ")
        .filter((form) => !(insideHas && form.includes(":has(")));
      out += native.length ? `:is(${attr}, :where(${native.join(", ")}))` : attr;
      i += attr.length - 1;
      continue;
    }
    const ch = selector[i];
    if (ch === "(") open.push(selector.endsWith(":has", i));
    if (ch === ")") open.pop();
    out += ch;
  }
  return out;
}

export function withNativeStateCss(flatCss) {
  return flatCss
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/([^{};]+)\{/g, (_, prelude) =>
      prelude.trim().startsWith("@") ? `${prelude}{` : `${withNativeStateSelector(prelude)}{`,
    );
}

const DEAD_SENTINEL = "__ec_pruned_dead__";

/** Split a comma-separated CSS selector list at top-level commas (outside parens/brackets). */
function splitTopLevelCommas(str) {
  const parts = [];
  let depthParen = 0;
  let depthBracket = 0;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "(") depthParen++;
    else if (ch === ")") depthParen = Math.max(0, depthParen - 1);
    else if (ch === "[") depthBracket++;
    else if (ch === "]") depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === "," && depthParen === 0 && depthBracket === 0) {
      parts.push(str.slice(start, i).trim());
      start = i + 1;
    }
  }
  const tail = str.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

/**
 * Prune compiled `.cui-*` CSS rules against the exact `.cui-*` classes present in a page's
 * compiled HTML markup, using `lightningcss`'s Selector AST visitor.
 *
 * - Never prunes inside `:not(...)`.
 * - Prunes dead branches inside `:is(...)`, `:where(...)`, `:has(...)`.
 * - Simplifies single-branch `:is(.cui-x)` -> `.cui-x`.
 */
export function pruneCompiledCss(compiledCss, presentCuiClasses, { extraCuiClasses = [] } = {}) {
  if (!compiledCss || !compiledCss.trim()) return "";
  const live = new Set([...presentCuiClasses, ...extraCuiClasses]);

  function pruneSelector(sel) {
    const out = [];
    for (const node of sel) {
      if (node.type === "class" && node.name.startsWith("cui-")) {
        if (!live.has(node.name)) return null;
        out.push(node);
        continue;
      }
      if (node.type === "pseudo-class") {
        if (node.kind === "not") {
          // Never prune based on negated selectors
          out.push(node);
          continue;
        }
        if (Array.isArray(node.selectors) && (node.kind === "is" || node.kind === "where" || node.kind === "has")) {
          const keptBranches = [];
          for (const br of node.selectors) {
            const p = pruneSelector(br);
            if (p) keptBranches.push(p);
          }
          if (keptBranches.length === 0) return null;
          // Simplify single-branch `:is(.cui-x)` when no combinators exist (exact same specificity)
          if (
            node.kind === "is" &&
            keptBranches.length === 1 &&
            !keptBranches[0].some((c) => c.type === "combinator")
          ) {
            out.push(...keptBranches[0]);
          } else {
            out.push({ ...node, selectors: keptBranches });
          }
          continue;
        }
        if (Array.isArray(node.of)) {
          const keptOf = node.of.map((br) => pruneSelector(br)).filter(Boolean);
          if (keptOf.length === 0) return null;
          out.push({ ...node, of: keptOf });
          continue;
        }
      }
      out.push(node);
    }
    return out;
  }

  // Pass 1: Use Selector visitor only (never re-serializes Rule declarations) to simplify
  // live selectors and mark dead ones with `.${DEAD_SENTINEL}`.
  const marked = transform({
    filename: "prune.css",
    code: Buffer.from(compiledCss, "utf8"),
    minify: false,
    errorRecovery: false,
    visitor: {
      Selector(sel) {
        const p = pruneSelector(sel);
        return p ? p : [{ type: "class", name: DEAD_SENTINEL }];
      },
    },
  });

  const markedCss = sanitizeLightningOutput(Buffer.from(marked.code).toString("utf8"));

  // Pass 2: Strip dead selectors and drop rules/groups with zero surviving selectors.
  function stripDeadBlocks(text) {
    let out = "";
    let i = 0;
    const len = text.length;
    while (i < len) {
      while (i < len && /\s/.test(text[i])) i++;
      if (i >= len) break;

      const start = i;
      let braceIdx = -1;
      let semiIdx = -1;
      let quote = null;
      while (i < len) {
        const ch = text[i];
        if (quote) {
          if (ch === "\\" && i + 1 < len) { i += 2; continue; }
          if (ch === quote) quote = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; i++; continue; }
        if (ch === "{") { braceIdx = i; break; }
        if (ch === ";") { semiIdx = i; break; }
        i++;
      }

      if (semiIdx !== -1 && (braceIdx === -1 || semiIdx < braceIdx)) {
        out += text.slice(start, semiIdx + 1) + "\n";
        i = semiIdx + 1;
        continue;
      }
      if (braceIdx === -1) break;

      const prelude = text.slice(start, braceIdx).trim();
      let depth = 1;
      let j = braceIdx + 1;
      quote = null;
      while (j < len && depth > 0) {
        const ch = text[j];
        if (quote) {
          if (ch === "\\" && j + 1 < len) { j += 2; continue; }
          if (ch === quote) quote = null;
          j++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; j++; continue; }
        if (ch === "{") depth++;
        else if (ch === "}") depth--;
        j++;
      }
      const body = text.slice(braceIdx + 1, j - 1);
      i = j;

      if (prelude.startsWith("@")) {
        if (/^@(?:layer|media|supports|container)\b/i.test(prelude)) {
          const inner = stripDeadBlocks(body).trim();
          if (inner) out += `${prelude} {\n${inner}\n}\n`;
        } else {
          out += `${prelude} {${body}}\n`;
        }
        continue;
      }

      const kept = splitTopLevelCommas(prelude).filter((s) => s !== `.${DEAD_SENTINEL}` && !s.includes(`.${DEAD_SENTINEL}`));
      if (kept.length > 0) {
        out += `${kept.join(", ")} {${body}}\n`;
      }
    }
    return out;
  }

  return stripDeadBlocks(markedCss).trim();
}

/**
 * Strip redundant fallback inside `var(--ec-foo, fallback)` when `--ec-foo` is defined in `definedEcVars`.
 */
function stripRedundantEcFallbacks(css, definedEcVars) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    if (css.startsWith("var(--ec-", i)) {
      let j = i + 4;
      let depth = 1;
      let commaIdx = -1;
      while (j < css.length && depth > 0) {
        if (css[j] === "(") depth++;
        else if (css[j] === ")") depth--;
        else if (css[j] === "," && depth === 1 && commaIdx === -1) commaIdx = j;
        j++;
      }
      if (commaIdx !== -1 && depth === 0) {
        const varName = css.slice(i + 4, commaIdx).trim();
        if (definedEcVars.has(varName)) {
          out += `var(${varName})`;
          i = j;
          continue;
        }
      }
    }
    out += css[i++];
  }
  return out;
}

/**
 * Emit `@layer theme { :where(:root) { ... } }` containing ONLY the `--ec-*` and `--cui-*`
 * token declarations transitively read by `consumerText`.
 */
export function pruneThemeTokens(ecThemeCss, cuiBridgeCss, consumerText, { seedCoreCui = false, includeAllEc = false } = {}) {
  const ecDecls = [];
  const ecClean = (ecThemeCss || "").replace(/\/\*[\s\S]*?\*\//g, "");
  // Extract only the primary :where(:root) block (before @media prefers-reduced-motion)
  const rmIdx = ecClean.indexOf("@media");
  const primaryEcChunk = rmIdx === -1 ? ecClean : ecClean.slice(0, rmIdx);
  for (const m of primaryEcChunk.matchAll(/(--ec-[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    ecDecls.push({ name: m[1], value: m[2].trim() });
  }
  const ecMap = new Map(ecDecls.map((d) => [d.name, d.value]));

  const cuiDecls = [];
  const cuiClean = (cuiBridgeCss || "").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of cuiClean.matchAll(/(--cui-[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    cuiDecls.push({ name: m[1], value: m[2].trim() });
  }
  const cuiMap = new Map(cuiDecls.map((d) => [d.name, d.value]));

  const seed = seedCoreCui
    ? "var(--cui-background) var(--cui-foreground) var(--cui-primary) var(--cui-border) var(--cui-font-sans)"
    : "";
  const fullConsumer = `${seed}\n${consumerText}`;

  const usedCui = new Set();
  const usedEc = new Set();
  const queue = [];

  function enqueueFrom(text) {
    for (const m of text.matchAll(/var\(\s*(--(?:ec|cui)-[a-z0-9-]+)/gi)) {
      const tok = m[1];
      if (tok.startsWith("--cui-") && !usedCui.has(tok)) {
        usedCui.add(tok);
        queue.push(tok);
      } else if (tok.startsWith("--ec-") && !usedEc.has(tok)) {
        usedEc.add(tok);
        queue.push(tok);
      }
    }
  }

  enqueueFrom(fullConsumer);
  if (includeAllEc) {
    for (const d of ecDecls) {
      if (!usedEc.has(d.name)) {
        usedEc.add(d.name);
        queue.push(d.name);
      }
    }
  }

  while (queue.length > 0) {
    const tok = queue.shift();
    const val = tok.startsWith("--cui-") ? cuiMap.get(tok) : ecMap.get(tok);
    if (val) enqueueFrom(val);
  }

  const keptEcDecls = ecDecls.filter((d) => usedEc.has(d.name));
  const keptEcNames = new Set(keptEcDecls.map((d) => d.name));
  const keptCuiDecls = cuiDecls
    .filter((d) => usedCui.has(d.name))
    .map((d) => ({ name: d.name, value: stripRedundantEcFallbacks(d.value, keptEcNames) }));

  const allKept = [...keptEcDecls, ...keptCuiDecls].map((d) => `${d.name}: ${d.value};`);
  if (allKept.length === 0) return "";

  const rmParts = [];
  if (usedEc.has("--ec-duration-fast")) rmParts.push("--ec-duration-fast: 0ms;");
  if (usedEc.has("--ec-duration-base")) rmParts.push("--ec-duration-base: 0ms;");
  const rmBlock =
    rmParts.length > 0
      ? `\n  @media (prefers-reduced-motion: reduce) {\n    :where(:root) { ${rmParts.join(" ")} }\n  }`
      : "";

  return `@layer theme {\n  :where(:root) { ${allKept.join(" ")} }${rmBlock}\n}`;
}

/**
 * Remove `@keyframes name { ... }` blocks not referenced by any surviving CSS rule.
 */
export function pruneUnusedKeyframes(css) {
  const blocks = [];
  const re = /@keyframes\s+([a-zA-Z0-9_-]+)\s*\{/g;
  let m;
  while ((m = re.exec(css)) !== null) {
    const start = m.index;
    const openBrace = css.indexOf("{", start);
    let depth = 1;
    let j = openBrace + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    if (depth === 0) {
      blocks.push({ start, end: j, name: m[1] });
      re.lastIndex = j;
    }
  }
  if (blocks.length === 0) return css;

  let nonKeyframeCss = "";
  let cursor = 0;
  for (const b of blocks) {
    nonKeyframeCss += css.slice(cursor, b.start);
    cursor = b.end;
  }
  nonKeyframeCss += css.slice(cursor);

  let out = "";
  cursor = 0;
  for (const b of blocks) {
    out += css.slice(cursor, b.start);
    if (new RegExp(`\\b${b.name}\\b`).test(nonKeyframeCss)) {
      out += css.slice(b.start, b.end);
    }
    cursor = b.end;
  }
  out += css.slice(cursor);
  return out;
}

/**
 * Format flat CSS into clean, comment-free, one-rule-per-line output with a deduplicated
 * layer-order preamble at the top and merged adjacent identical `@layer <name>` blocks.
 * Validates the formatted CSS with `lightningcss` (`errorRecovery: false`).
 */
export function formatCssOneRulePerLine(rawCss, { includeLayerPreamble = true, filename = "output.css" } = {}) {
  const stripped = rawCss.replace(/\/\*[\s\S]*?\*\//g, "");

  let hasPropertiesLayer = false;

  function parseTopItems(text) {
    const items = [];
    let i = 0;
    const len = text.length;
    while (i < len) {
      while (i < len && /\s/.test(text[i])) i++;
      if (i >= len) break;

      const start = i;
      let braceIdx = -1;
      let semiIdx = -1;
      let quote = null;
      while (i < len) {
        const ch = text[i];
        if (quote) {
          if (ch === "\\" && i + 1 < len) { i += 2; continue; }
          if (ch === quote) quote = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; i++; continue; }
        if (ch === "{") { braceIdx = i; break; }
        if (ch === ";") { semiIdx = i; break; }
        i++;
      }

      if (semiIdx !== -1 && (braceIdx === -1 || semiIdx < braceIdx)) {
        const stmt = text.slice(start, semiIdx + 1).replace(/\s+/g, " ").trim();
        i = semiIdx + 1;
        const layerStmtMatch = stmt.match(/^@layer\s+([^;]+);$/i);
        if (layerStmtMatch) {
          const names = layerStmtMatch[1]
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          const KNOWN = new Set([
            "properties",
            "theme",
            "base",
            "components",
            "utilities",
            "components.ec-base",
            "components.ec",
          ]);
          if (names.length > 0 && names.every((n) => KNOWN.has(n))) {
            if (names.includes("properties")) hasPropertiesLayer = true;
            continue;
          }
        }
        items.push({ kind: "stmt", text: stmt });
        continue;
      }

      if (braceIdx === -1) break;
      const prelude = text.slice(start, braceIdx).replace(/\s+/g, " ").trim();
      let depth = 1;
      let j = braceIdx + 1;
      quote = null;
      while (j < len && depth > 0) {
        const ch = text[j];
        if (quote) {
          if (ch === "\\" && j + 1 < len) { j += 2; continue; }
          if (ch === quote) quote = null;
          j++;
          continue;
        }
        if (ch === '"' || ch === "'") { quote = ch; j++; continue; }
        if (ch === "{") depth++;
        else if (ch === "}") depth--;
        j++;
      }
      const body = text.slice(braceIdx + 1, j - 1);
      i = j;

      if (/^@(?:layer|media|supports|container)\b/i.test(prelude)) {
        const children = parseTopItems(body);
        if (children.length > 0) {
          items.push({ kind: "group", prelude, children });
        }
      } else if (/^@(?:keyframes|property|font-face)\b/i.test(prelude)) {
        const compactBody = body.replace(/\s+/g, " ").replace(/\s*\{\s*/g, " { ").replace(/\s*\}\s*/g, " } ").replace(/\s*;\s*/g, "; ").trim();
        if (compactBody) {
          items.push({ kind: "rule", text: `${prelude} { ${compactBody} }` });
        }
      } else {
        const compactBody = body
          .replace(/\s+/g, " ")
          .replace(/\s*;\s*/g, "; ")
          .replace(/;\s*$/, ";")
          .trim();
        if (compactBody) {
          items.push({ kind: "rule", text: `${prelude} { ${compactBody} }` });
        }
      }
    }
    return items;
  }

  const parsed = parseTopItems(stripped);

  // Merge adjacent identical `@layer <name>` blocks so output stays compact and clean
  const merged = [];
  for (const item of parsed) {
    const prev = merged[merged.length - 1];
    if (
      item.kind === "group" &&
      prev?.kind === "group" &&
      item.prelude.startsWith("@layer ") &&
      prev.prelude === item.prelude
    ) {
      prev.children.push(...item.children);
    } else {
      merged.push(item);
    }
  }

  function renderItems(items, indent = "") {
    const lines = [];
    for (const item of items) {
      if (item.kind === "stmt" || item.kind === "rule") {
        lines.push(`${indent}${item.text}`);
      } else if (item.kind === "group") {
        const inner = renderItems(item.children, `${indent}  `);
        if (inner.length > 0) {
          lines.push(`${indent}${item.prelude} {`);
          lines.push(...inner);
          lines.push(`${indent}}`);
        }
      }
    }
    return lines;
  }

  const headerLines = [];
  if (includeLayerPreamble) {
    if (hasPropertiesLayer) headerLines.push("@layer properties;");
    headerLines.push("@layer theme, base, components, utilities;");
    headerLines.push("@layer components.ec-base, components.ec;");
  }

  const output = [...headerLines, ...renderItems(merged, "")].join("\n").trim() + "\n";

  // Validate compiled output with lightningcss (zero syntax errors allowed)
  transform({
    filename,
    code: Buffer.from(output, "utf8"),
    minify: false,
    errorRecovery: false,
  });

  return output;
}

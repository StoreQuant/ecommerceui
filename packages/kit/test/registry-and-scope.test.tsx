import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Badge,
  BottomSheet,
  BottomSheetContent,
  BottomSheetTrigger,
  Button,
  CheckboxCard,
  CheckboxCardBody,
  CommerceRoot,
  Dialog,
  DialogContent,
  DialogTrigger,
  PromoBar,
  PromoBarTitle,
  ScratchCard,
  ScratchCardCover,
  ScratchCardReward,
  StickyBuyBar,
  TierSelector,
  VariantSelect,
  VariantSelectContent,
  VariantSelectItem,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../src/index";
import { cuiTailwindTheme } from "../src/primitives/tokens";
import { OfferHero01 } from "../src/sections/hero/offer-hero-01";
import { PromoBar01 } from "../src/sections/announcement/promo-bar-01";
import { OfferPdp01 } from "../src/templates/sales-page/offer-pdp-01";
import { flattenCssNesting } from "../scripts/css-flatten.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KIT_DIR = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(KIT_DIR, "..", "..");
const SRC_DIR = path.join(KIT_DIR, "src");
const REGISTRY_BASE_DIR = path.join(KIT_DIR, "dist/registry/r/base");

const SAMPLE_TIERS = [
  { id: "1", title: "1 Pack", quantity: 1, priceCents: 4900 },
  { id: "3", title: "3 Packs", quantity: 3, priceCents: 9900, compareAtCents: 14700, defaultSelected: true },
] as const;

describe("automatic .cui-root scoping (Decision B)", () => {
  const standaloneCases = [
    ["Button", () => createElement(Button, null, "Add to cart")],
    ["Badge", () => createElement(Badge, null, "Save 20%")],
    [
      "CheckboxCard",
      () =>
        createElement(
          CheckboxCard,
          { name: "addon", value: "insurance", defaultChecked: true },
          createElement(CheckboxCardBody, null, "Shipping protection"),
        ),
    ],
    ["TierSelector", () => createElement(TierSelector, { tiers: SAMPLE_TIERS })],
    [
      "Dialog",
      () =>
        createElement(
          Dialog,
          null,
          createElement(DialogTrigger, null, "Open"),
          createElement(DialogContent, null, "Details"),
        ),
    ],
    [
      "BottomSheet",
      () =>
        createElement(
          BottomSheet,
          null,
          createElement(BottomSheetTrigger, null, "Open"),
          createElement(BottomSheetContent, null, "Sheet"),
        ),
    ],
    [
      "VariantSelect",
      () =>
        createElement(
          VariantSelect,
          { defaultValue: "a" },
          createElement(VariantSelectTrigger, null, createElement(VariantSelectValue, null)),
          createElement(VariantSelectContent, null, createElement(VariantSelectItem, { value: "a" }, "Alpha")),
        ),
    ],
    [
      "ScratchCard",
      () =>
        createElement(
          ScratchCard,
          null,
          createElement(ScratchCardReward, null, "20% off"),
          createElement(ScratchCardCover, null, "Scratch"),
        ),
    ],
    ["PromoBar", () => createElement(PromoBar, null, createElement(PromoBarTitle, null, "Sale"))],
    ["StickyBuyBar", () => createElement(StickyBuyBar, { open: true }, "Buy now")],
    ["PromoBar01 (section)", () => createElement(PromoBar01)],
    ["OfferHero01 (section)", () => createElement(OfferHero01)],
    ["OfferPdp01 (template)", () => createElement(OfferPdp01)],
  ] as const;

  it.each(standaloneCases)("wraps standalone %s in exactly one auto .cui-root with display:contents", (_name, render) => {
    const html = renderToStaticMarkup(render());
    const autoRoots = html.match(/data-auto-root=""/g) ?? [];
    expect(autoRoots).toHaveLength(1);
    expect(html).toContain('class="cui-root"');
    expect(html).toContain('data-theme="light"');
    expect(html).toContain('data-motion="auto"');
    expect(html).toContain("display:contents");
  });

  it.each(standaloneCases)("adds zero extra wrapper elements for %s inside <CommerceRoot>", (_name, render) => {
    const html = renderToStaticMarkup(createElement(CommerceRoot, null, render()));
    expect(html).not.toContain("data-auto-root");
  });
});

describe("CSS self-imports, client boundaries, and order independence (Decisions C & H)", () => {
  it("every primitive, selector, and widget marks 'use client' and imports its colocated CSS", () => {
    for (const layer of ["primitives", "selectors", "widgets"]) {
      const dir = path.join(SRC_DIR, layer);
      for (const file of readdirSync(dir).filter((f) => /^[a-z0-9-]+\.tsx$/.test(f)).sort()) {
        const slug = file.replace(/\.tsx$/, "");
        const src = readFileSync(path.join(dir, file), "utf8");
        expect(src.startsWith('"use client";'), `${layer}/${file} should start with "use client"`).toBe(true);
        if (existsSync(path.join(dir, `${slug}.css`))) {
          expect(src, `${layer}/${file} should import ./${slug}.css`).toContain(`import "./${slug}.css";`);
        }
      }
    }
  });

  it("proves base.css resets have strictly lower specificity than every component CSS rule", () => {
    const splitCommas = (str: string) => {
      const parts: string[] = [];
      let d = 0;
      let s = 0;
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (ch === "(" || ch === "[") d++;
        else if (ch === ")" || ch === "]") d--;
        else if (ch === "," && d === 0) {
          parts.push(str.slice(s, i).trim());
          s = i + 1;
        }
      }
      parts.push(str.slice(s).trim());
      return parts.filter(Boolean);
    };
    const cmp = (x: [number, number, number], y: [number, number, number]) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    const calcSpec = (sel: string): [number, number, number] => {
      let a = 0;
      let b = 0;
      let c = 0;
      let i = 0;
      while (i < sel.length) {
        const ch = sel[i];
        if (ch === "#") {
          a++;
          i++;
          while (i < sel.length && /[a-zA-Z0-9_-]/.test(sel[i]!)) i++;
        } else if (ch === ".") {
          b++;
          i++;
          while (i < sel.length && /[a-zA-Z0-9_-]/.test(sel[i]!)) i++;
        } else if (ch === "[") {
          b++;
          let d = 1;
          i++;
          while (i < sel.length && d > 0) {
            if (sel[i] === "[") d++;
            else if (sel[i] === "]") d--;
            i++;
          }
        } else if (ch === ":") {
          if (sel[i + 1] === ":") {
            c++;
            i += 2;
            while (i < sel.length && /[a-zA-Z0-9_-]/.test(sel[i]!)) i++;
          } else {
            i++;
            const ns = i;
            while (i < sel.length && /[a-zA-Z0-9_-]/.test(sel[i]!)) i++;
            const name = sel.slice(ns, i);
            if (sel[i] === "(") {
              let d = 1;
              const as = i + 1;
              i++;
              while (i < sel.length && d > 0) {
                if (sel[i] === "(") d++;
                else if (sel[i] === ")") d--;
                i++;
              }
              const arg = sel.slice(as, i - 1);
              if (name === "where") {
                // zero specificity
              } else if (name === "is" || name === "not" || name === "has") {
                let best: [number, number, number] = [0, 0, 0];
                for (const alt of splitCommas(arg)) {
                  const s = calcSpec(alt);
                  if (cmp(s, best) > 0) best = s;
                }
                a += best[0];
                b += best[1];
                c += best[2];
              } else {
                b++;
              }
            } else {
              b++;
            }
          }
        } else if (/[a-zA-Z]/.test(ch!)) {
          c++;
          while (i < sel.length && /[a-zA-Z0-9_-]/.test(sel[i]!)) i++;
        } else {
          i++;
        }
      }
      return [a, b, c];
    };

    const parseSelectors = (css: string, filename = "input.css") => {
      const clean = flattenCssNesting(css, { filename }).replace(/\/\*[\s\S]*?\*\//g, "");
      const selectors: string[] = [];
      let i = 0;
      const walk = () => {
        while (i < clean.length) {
          while (i < clean.length && /\s/.test(clean[i]!)) i++;
          if (i >= clean.length || clean[i] === "}") {
            i++;
            return;
          }
          const hs = i;
          while (i < clean.length && clean[i] !== "{" && clean[i] !== "}" && clean[i] !== ";") i++;
          if (i >= clean.length) return;
          if (clean[i] === ";") {
            i++;
            continue;
          }
          if (clean[i] === "}") {
            i++;
            return;
          }
          const h = clean.slice(hs, i).trim().replace(/\s+/g, " ");
          i++;
          if (h.startsWith("@keyframes")) {
            let d = 1;
            while (i < clean.length && d > 0) {
              if (clean[i] === "{") d++;
              else if (clean[i] === "}") d--;
              i++;
            }
          } else if (h.startsWith("@")) {
            walk();
          } else {
            while (i < clean.length && clean[i] !== "}") i++;
            i++;
            selectors.push(...splitCommas(h));
          }
        }
      };
      walk();
      return selectors;
    };

    for (const layer of ["primitives", "selectors", "widgets"]) {
      const dir = path.join(SRC_DIR, layer);
      for (const file of readdirSync(dir).filter((f) => f.endsWith(".css") && f !== "base.css").sort()) {
        const selectors = parseSelectors(readFileSync(path.join(dir, file), "utf8"), `${layer}/${file}`);
        for (const sel of selectors) {
          const spec = calcSpec(sel);
          // Every component rule must strictly exceed base.css resets [0,1,0] (and [0,1,1] for ::before/::after).
          expect(cmp(spec, [0, 2, 0]), `${layer}/${file}: "${sel}" has spec [${spec}]`).toBeGreaterThanOrEqual(0);
          if (sel.includes(":focus-visible")) {
            // Must strictly exceed base.css .cui-root :where([data-slot]):focus-visible [0,2,0].
            expect(cmp(spec, [0, 3, 0]), `${layer}/${file}: "${sel}" focus-visible spec [${spec}]`).toBeGreaterThanOrEqual(0);
          }
        }
      }
    }
  });
});

describe("Tailwind v4 cui-* theme mapping & registry manifests (Decisions D, E, F)", () => {
  const SHADCN_TOKENS = [
    "color-background",
    "color-foreground",
    "color-card",
    "color-card-foreground",
    "color-popover",
    "color-popover-foreground",
    "color-primary",
    "color-primary-foreground",
    "color-secondary",
    "color-secondary-foreground",
    "color-muted",
    "color-muted-foreground",
    "color-accent",
    "color-accent-foreground",
    "color-destructive",
    "color-border",
    "color-input",
    "color-ring",
    "radius-sm",
    "radius-md",
    "radius-lg",
    "radius-xl",
    "font-sans",
    "font-mono",
  ];

  it("prefixes every cuiTailwindTheme key with cui- inside its namespace and shadows zero shadcn tokens", () => {
    const keys = Object.keys(cuiTailwindTheme);
    expect(keys.length).toBeGreaterThan(40);
    for (const key of keys) {
      expect(key).toMatch(/^(?:color|font|radius|shadow|text|spacing|ease)-cui-[a-z0-9-]+$/);
      expect(SHADCN_TOKENS).not.toContain(key);
    }
  });

  it("emits source-relative paths, @components/ targets, single-line docs, and ships cuiTailwindTheme + default theme", () => {
    if (!existsSync(REGISTRY_BASE_DIR)) return;
    const lib = JSON.parse(readFileSync(path.join(REGISTRY_BASE_DIR, "commerce-lib.json"), "utf8"));
    expect(lib.cssVars?.theme).toEqual(cuiTailwindTheme);

    const theme = JSON.parse(readFileSync(path.join(REGISTRY_BASE_DIR, "commerce-theme.json"), "utf8"));
    const themeTargets = (theme.files ?? []).map((f: { target: string }) => f.target);
    expect(themeTargets).toEqual([
      "@components/ecommerceui/styles/ec-theme.tokens.css",
      "@components/ecommerceui/styles/ec-roles.css",
    ]);
    expect(theme.files[0].content).toContain("@layer theme");
    expect(theme.files[0].content).toContain(":where(:root)");
    expect(theme.files[0].content).not.toContain("color-scheme");
    expect(theme.files[1].content).toContain("@layer components");

    for (const file of readdirSync(REGISTRY_BASE_DIR).filter((f) => f.endsWith(".json"))) {
      const manifest = JSON.parse(readFileSync(path.join(REGISTRY_BASE_DIR, file), "utf8"));
      expect(typeof manifest.docs, `${file} docs`).toBe("string");
      expect(manifest.docs.trim().length, `${file} docs non-empty`).toBeGreaterThan(0);
      expect(manifest.docs, `${file} docs single-line`).not.toContain("\n");
      for (const entry of manifest.files ?? []) {
        expect(typeof entry.path, `${file}:path`).toBe("string");
        expect(entry.path.includes(".."), `${file}:${entry.path} no parent traversal`).toBe(false);
        expect(existsSync(path.join(REPO_ROOT, entry.path)), `${file}:${entry.path} exists`).toBe(true);
        expect(typeof entry.target, `${file}:${entry.path}`).toBe("string");
        if (entry.path.startsWith("apps/web/public/placeholders/")) {
          const filename = path.posix.basename(entry.path);
          expect(entry.target).toBe(`~/public/placeholders/${filename}`);
        } else {
          expect(entry.target.startsWith("@components/ecommerceui/"), `${file}:${entry.target}`).toBe(true);
        }
      }
      if (manifest.meta?.layer === "sections" || manifest.meta?.layer === "templates") {
        expect(manifest.registryDependencies, `${file} should depend on @ecommerceui/commerce-theme`).toContain(
          "@ecommerceui/commerce-theme",
        );
      }
    }

    // Served /r/registry.json matches repo-root registry.json
    const rootRegistryPath = path.join(REPO_ROOT, "registry.json");
    const servedRegistryPath = path.join(REPO_ROOT, "apps/web/public/r/registry.json");
    expect(existsSync(rootRegistryPath)).toBe(true);
    if (existsSync(servedRegistryPath)) {
      const rootReg = JSON.parse(readFileSync(rootRegistryPath, "utf8"));
      const servedReg = JSON.parse(readFileSync(servedRegistryPath, "utf8"));
      expect(servedReg.items.length).toBe(rootReg.items.length);
    }
  });

  it("passes npx shadcn@4.24.1 registry validate ./registry.json with zero errors", () => {
    const rootRegistryPath = path.join(REPO_ROOT, "registry.json");
    if (!existsSync(rootRegistryPath)) return;
    const output = execFileSync("npx", ["shadcn@4.24.1", "registry", "validate", "./registry.json"], {
      cwd: REPO_ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    expect(output).toContain("registry.json");
  }, 30_000);

  it("ships standalone base styling in checkbox-card.css and companion registryDependencies for composed items", () => {
    const checkboxCardCss = flattenCssNesting(readFileSync(path.join(SRC_DIR, "primitives/checkbox-card.css"), "utf8"), {
      filename: "primitives/checkbox-card.css",
    });
    const baseRule = checkboxCardCss.match(/\.cui-root \[data-slot="selector-card"\]\[data-variant="checkbox-card"\]\s*\{([\s\S]*?)\}/);
    expect(baseRule, "checkbox-card.css must style [data-slot='selector-card'][data-variant='checkbox-card']").not.toBeNull();
    const body = baseRule?.[1] ?? "";
    expect(body).toMatch(/--_(?:cui-selector|card)-border\s*:/);
    expect(body).toMatch(/--_(?:cui-selector|card)-rule\s*:/);
    expect(body).toContain("display: flex;");
    expect(body).toContain("border:");
    expect(body).toContain("border-radius:");
    expect(body).toContain("padding:");

    if (!existsSync(REGISTRY_BASE_DIR)) return;
    const expectedCompanions: Record<string, string[]> = {
      "bottom-sheet": ["@ecommerceui/button", "@ecommerceui/variant-swatch"],
      "checkbox-card": ["@ecommerceui/selector", "@ecommerceui/price"],
      dialog: ["@ecommerceui/button"],
      "free-shipping-progress": ["@ecommerceui/button"],
      gift: ["@ecommerceui/quantity-stepper"],
      "gift-rewards": ["@ecommerceui/quantity-stepper"],
      item: ["@ecommerceui/quantity-stepper"],
      "offer-card": ["@ecommerceui/button", "@ecommerceui/included-list"],
      "order-summary": ["@ecommerceui/price"],
      "promo-bar": ["@ecommerceui/countdown"],
      selector: ["@ecommerceui/price"],
      "social-proof": ["@ecommerceui/rating"],
      "sticky-buy-bar": ["@ecommerceui/button"],
    };
    for (const [slug, deps] of Object.entries(expectedCompanions)) {
      const manifest = JSON.parse(readFileSync(path.join(REGISTRY_BASE_DIR, `${slug}.json`), "utf8"));
      for (const dep of deps) {
        expect(manifest.registryDependencies, `${slug}.json should include ${dep}`).toContain(dep);
      }
    }
  });

  it("bundles every placeholder ratio literal referenced by an item (including ternary expressions) and avoids 404 image examples", () => {
    if (!existsSync(REGISTRY_BASE_DIR)) return;
    const ratioLiterals = ["square-1x1", "portrait-4x5", "portrait-9x16", "landscape-4x3", "landscape-3x2", "wide-16x9"];

    for (const slug of ["gift-cards", "gift-choice"]) {
      const manifest = JSON.parse(readFileSync(path.join(REGISTRY_BASE_DIR, `${slug}.json`), "utf8"));
      const targets = (manifest.files ?? []).map((f: { target: string }) => f.target);
      expect(targets, `${slug} should bundle landscape-3x2.svg`).toContain("~/public/placeholders/landscape-3x2.svg");
      expect(targets, `${slug} should bundle square-1x1.svg`).toContain("~/public/placeholders/square-1x1.svg");
    }

    for (const file of readdirSync(REGISTRY_BASE_DIR).filter((f) => f.endsWith(".json"))) {
      const manifest = JSON.parse(readFileSync(path.join(REGISTRY_BASE_DIR, file), "utf8"));
      const bundled = new Set((manifest.files ?? []).map((f: { target: string }) => f.target));
      for (const entry of manifest.files ?? []) {
        if (!entry.path.endsWith(".tsx") && !entry.path.endsWith(".ts")) continue;
        if (entry.path.endsWith("/examples/_lib/placeholder.tsx")) continue;
        for (const ratio of ratioLiterals) {
          if (entry.content.includes(`"${ratio}"`) || entry.content.includes(`'${ratio}'`)) {
            expect(bundled.has(`~/public/placeholders/${ratio}.svg`), `${file} references "${ratio}" without bundling it`).toBe(true);
          }
        }
      }
    }

    for (const slug of ["variant-swatch-cards", "variant-swatch-chips"]) {
      const src = readFileSync(path.join(SRC_DIR, `examples/${slug}.tsx`), "utf8");
      expect(src.startsWith('"use client";'), `${slug}.tsx must declare "use client"`).toBe(true);
    }

    const failedExampleSrc = readFileSync(path.join(SRC_DIR, "examples/product-image-failed.tsx"), "utf8");
    expect(failedExampleSrc).not.toContain("/placeholders/missing.svg");
  });
});

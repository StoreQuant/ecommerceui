import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  createClassCompiler,
  formatCssOneRulePerLine,
  loadReservedClasses,
  pruneCompiledCss,
  pruneThemeTokens,
} from "../scripts/compile-cui-classes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KIT_DIR = path.resolve(__dirname, "..");
const SRC_DIR = path.join(KIT_DIR, "src");
const REPO_ROOT = path.resolve(KIT_DIR, "..", "..");
const ROLES_CSS_PATH = path.join(REPO_ROOT, "packages/tokens/src/roles.css");

function loadAllKitCssInputs() {
  const inputs: Array<{ filename: string; name: string; isBase: boolean; css: string }> = [
    {
      filename: "primitives/base.css",
      name: "base",
      isBase: true,
      css: fs.readFileSync(path.join(SRC_DIR, "primitives/base.css"), "utf8"),
    },
  ];
  for (const layer of ["primitives", "selectors", "widgets"]) {
    const dir = path.join(SRC_DIR, layer);
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".css")).sort()) {
      if (layer === "primitives" && file === "base.css") continue;
      inputs.push({
        filename: `${layer}/${file}`,
        name: file.replace(/\.css$/, ""),
        isBase: false,
        css: fs.readFileSync(path.join(dir, file), "utf8"),
      });
    }
  }
  return inputs;
}

describe("compile-cui-classes (HTML class compiler)", () => {
  it("compiles all 45 kit stylesheets cleanly with zero remaining data-slot and zero collisions", () => {
    const inputs = loadAllKitCssInputs();
    expect(inputs.length).toBe(45);

    const compiler = createClassCompiler(inputs, { rolesCssPath: ROLES_CSS_PATH });
    expect(compiler.disambiguatedTokens.has("selector-card::md")).toBe(true);
    expect(compiler.disambiguatedTokens.has("selector-card::lg")).toBe(true);
    expect(compiler.disambiguatedTokens.has("selector-card-media::full")).toBe(true);

    for (const inp of inputs) {
      const { css } = compiler.compileCss(inp.css, {
        filename: inp.filename,
        isBase: inp.isBase,
        nativeState: true,
      });
      const formatted = formatCssOneRulePerLine(css, { includeLayerPreamble: true, filename: inp.filename });
      expect(formatted, `${inp.filename} must not retain [data-slot]`).not.toContain("data-slot");
      expect(formatted, `${inp.filename} must not contain comments`).not.toContain("/*");
      expect(formatted, `${inp.filename} must not contain nesting &`).not.toContain("&");
      expect(formatted.startsWith("@layer theme, base, components, utilities;\n@layer components.ec-base, components.ec;\n")).toBe(true);
      if (inp.isBase) {
        expect(formatted).toContain(":where(.cui-root)");
      } else {
        expect(formatted).not.toMatch(/(?<!:where\(|:not\()\.cui-root\b/);
      }
    }
  });

  it("maps static value/bool attributes to cui-X--<val> / cui-X--<attr> and disambiguates same-slot value collisions", () => {
    const css = `
      @layer theme, base, components, utilities;
      @layer components.ec-base, components.ec;
      @layer components.ec {
        .cui-root {
          [data-slot="card"] {
            display: grid;
            &[data-size="sm"] { padding: 8px; }
            &[data-spacing="sm"] { gap: 4px; }
            &[data-variant="primary"] { background: var(--ec-cta-bg); }
            &[data-block] { inline-size: 100%; }
            &[data-checked] { border-color: var(--ec-selected-border); }
          }
        }
      }
    `;
    const compiler = createClassCompiler([{ filename: "card.css", css }], { rolesCssPath: ROLES_CSS_PATH });
    const compiled = compiler.compileCss(css, { filename: "card.css", nativeState: true });
    const formatted = formatCssOneRulePerLine(compiled.css, { includeLayerPreamble: true });

    expect(formatted).toContain(".cui-card { display: grid; }");
    expect(formatted).toContain(".cui-card.cui-card--size-sm { padding: 8px; }");
    expect(formatted).toContain(".cui-card.cui-card--spacing-sm { gap: 4px; }");
    expect(formatted).toContain(".cui-card.cui-card--primary { background: var(--ec-cta-bg); }");
    expect(formatted).toContain(".cui-card.cui-card--block { inline-size: 100%; }");
    expect(formatted).toContain(".cui-card:is([data-checked], :where([aria-checked=\"true\"], :checked, label:has(> input:checked)))");

    const { html } = compiler.compileMarkup(
      `<div data-slot="card" data-size="sm" data-spacing="sm" data-variant="primary" data-block="true" data-checked>Hi</div>`,
    );
    expect(html).toBe(
      `<div class="cui-card cui-card--size-sm cui-card--spacing-sm cui-card--primary cui-card--block" data-checked>Hi</div>`,
    );
  });

  it("fails the build on planted class collisions (cui-root, cui-sr-only, and existing output classes)", () => {
    // 1. Planted collision with `cui-root`
    const collidesRoot = `
      @layer components.ec {
        .cui-root { [data-slot="root"] { display: block; } }
      }
    `;
    const c1 = createClassCompiler([{ filename: "planted-root.css", css: collidesRoot }], {
      rolesCssPath: ROLES_CSS_PATH,
    });
    expect(() => c1.compileCss(collidesRoot, { filename: "planted-root.css" })).toThrow(/collides with reserved class "\.cui-root"/i);

    // 2. Planted collision with `cui-sr-only`
    const collidesSrOnly = `
      @layer components.ec {
        .cui-root { [data-slot="sr-only"] { display: block; } }
      }
    `;
    const c2 = createClassCompiler([{ filename: "planted-sr.css", css: collidesSrOnly }], {
      rolesCssPath: ROLES_CSS_PATH,
    });
    expect(() => c2.compileCss(collidesSrOnly, { filename: "planted-sr.css" })).toThrow(/collides with reserved class "\.cui-sr-only"/i);

    // 3. Planted collision with an existing output class (e.g. a Tailwind or host class)
    const sampleCss = `
      @layer components.ec {
        .cui-root { [data-slot="badge"] { display: inline-flex; } }
      }
    `;
    const c3 = createClassCompiler([{ filename: "planted-ext.css", css: sampleCss }], {
      rolesCssPath: ROLES_CSS_PATH,
    });
    expect(() =>
      c3.compileCss(sampleCss, { filename: "planted-ext.css", extraReservedClasses: ["cui-badge"] }),
    ).toThrow(/collides with existing output class "\.cui-badge"/i);

    // 4. Planted collision inside HTML markup against an existing reserved role class list
    const reserved = loadReservedClasses(ROLES_CSS_PATH);
    expect(reserved.has("ec-price")).toBe(true);
    expect(reserved.has("ec-badge")).toBe(true);
    expect(reserved.has("cui-root")).toBe(true);
    expect(reserved.has("cui-sr-only")).toBe(true);
    expect(() =>
      c3.compileMarkup(`<span data-slot="root">bad</span>`),
    ).toThrow(/collides with reserved class "\.cui-root"/i);
  });

  it("prunes dead compiled rules and unused theme tokens cleanly", () => {
    const css = `
      @layer components.ec {
        .cui-root {
          [data-slot="button"] {
            background: var(--ec-cta-bg);
            &[data-variant="primary"] { color: var(--ec-cta-fg); }
            &[data-variant="ghost"] { color: var(--ec-ink); }
          }
        }
      }
    `;
    const compiler = createClassCompiler([{ filename: "btn.css", css }], { rolesCssPath: ROLES_CSS_PATH });
    const compiled = compiler.compileCss(css, { filename: "btn.css" });
    const pruned = pruneCompiledCss(compiled.css, new Set(["cui-button", "cui-button--primary"]));
    expect(pruned).toContain(".cui-button--primary");
    expect(pruned).not.toContain(".cui-button--ghost");

    const themeCss = pruneThemeTokens(
      `@layer theme { :where(:root) { --ec-cta-bg: var(--ec-brand); --ec-brand: oklch(20% 0 0); --ec-cta-fg: oklch(100% 0 0); --ec-unused: oklch(50% 0 0); } }`,
      "",
      pruned,
    );
    expect(themeCss).toContain("--ec-cta-bg");
    expect(themeCss).toContain("--ec-brand");
    expect(themeCss).toContain("--ec-cta-fg");
    expect(themeCss).not.toContain("--ec-unused");
  });
});

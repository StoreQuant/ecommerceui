import { readFileSync, readdirSync } from "node:fs";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CommerceRoot } from "../src/index";
import { money } from "../src/examples/_lib/money";

type ExampleModule = {
  default?: ComponentType<Record<string, unknown>>;
  previews?: { label: string; props?: Record<string, unknown> }[];
};

const dir = new URL("../src/examples/", import.meta.url);
const names = readdirSync(dir)
  .filter((file) => /^[a-z0-9-]+\.tsx$/.test(file))
  .map((file) => file.replace(/\.tsx$/, ""));
const source = (name: string) => readFileSync(new URL(`${name}.tsx`, dir), "utf8");
/** Source without comments, so a rule about code does not trip on prose. */
const code = (name: string) => source(name).replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/g, "$1");

describe("example demo helpers", () => {
  it("formats integer cents and refuses anything else", () => {
    expect(money(9000)).toBe("$90");
    expect(money(2999)).toBe("$29.99");
    expect(money(2400, 2)).toBe("$24.00");
    expect(money(123456)).toBe("$1,234.56");
    expect(() => money(29.99)).toThrow();
  });
});

describe.each(names)("example %s", (name) => {
  it("renders its default and every variant inside a CommerceRoot", async () => {
    const module = (await import(`../src/examples/${name}.tsx`)) as ExampleModule;
    expect(typeof module.default, "default export").toBe("function");
    const variants = module.previews?.length ? module.previews : [{ label: "default", props: {} }];
    for (const variant of variants) {
      const html = renderToStaticMarkup(
        createElement(CommerceRoot, null, createElement(module.default!, variant.props ?? {})),
      );
      expect(html.length, variant.label).toBeGreaterThan(80);
      expect(html, variant.label).toContain("data-slot=");
    }
  });

  it("imports only the kit's primitives, selectors, widgets, i18n and the examples' own helpers", () => {
    const specifiers = [...source(name).matchAll(/\bfrom\s+["']([^"']+)["']/g)].map((match) => match[1]!);
    for (const specifier of specifiers) {
      expect(specifier, specifier).toMatch(/^(react|lucide-react|@base-ui\/react(\/.*)?|\.\.\/(primitives|selectors|widgets|i18n)\/[a-z0-9-/_]+|\.\/_lib\/[a-z-]+)$/);
    }
  });

  it("keeps prices as integer cents through money(), never as text", () => {
    // "$90" or "€12" written out: the amount belongs in cents, formatted by money().
    expect(code(name)).not.toMatch(/[$€£]\s?\d/);
    // 29.99 handed to money(): cents are integers.
    expect(code(name)).not.toMatch(/\bmoney\(\s*\d+\.\d/);
  });

  it("uses tokens for color: no hex, rgb or hsl, and oklch only as a product swatch's own color", () => {
    const text = code(name);
    expect(text).not.toMatch(/#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/);
    expect(text).not.toMatch(/\b(?:rgba?|hsla?)\(/);
    for (const line of text.split("\n")) {
      if (/\boklch\(|\boklab\(/.test(line)) expect(line, line.trim()).toMatch(/\bcolor:\s*"okl(?:ch|ab)\(/);
    }
  });

  it("shows product imagery only through the canonical placeholders", () => {
    const text = code(name);
    expect(text).not.toMatch(/<svg[\s\S]*?(?:width|height)=["{](?:"?)(?:2[5-9]|[3-9]\d|\d{3,})/);
    expect(text).not.toMatch(/\.(?:jpe?g|png|webp|avif)\b/);
    // `missing.svg` does not exist on purpose: it is how an example shows the failed-image state.
    for (const match of text.matchAll(/["'`](\/[^"'`\s]+\.svg)["'`]/g)) {
      expect(match[1]).toMatch(/^\/placeholders\/(?:square-1x1|portrait-4x5|portrait-9x16|landscape-4x3|landscape-3x2|wide-16x9|icon|missing)\.svg$/);
    }
  });
});

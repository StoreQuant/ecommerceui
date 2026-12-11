// Regression tests for kit bugs found by rebuilding real landing pages on the kit.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button, Tabs, TabsContent, TabsList, TabsTrigger, cartMilestoneStatus } from "../src/index";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const css = (file: string) => readFileSync(path.join(SRC, file), "utf8");

describe("Tabs chosen trigger", () => {
  it("styles the attribute Base UI actually sets", () => {
    const html = renderToStaticMarkup(
      h(Tabs, { defaultValue: "a" }, h(TabsList, null, h(TabsTrigger, { value: "a" }, "A"), h(TabsTrigger, { value: "b" }, "B")), h(TabsContent, { value: "a" }, "Panel")),
    );
    expect(html).toMatch(/<button[^>]*data-active=""[^>]*aria-selected="true"/);
    expect(css("primitives/tabs.css")).toMatch(/&:is\(\[data-active\], \[data-selected\]\) \{\s*color: var\(--ec-ink\);/);
  });
});

describe("cartMilestoneStatus", () => {
  const stops = [5000, 8000, 12000];
  const statuses = (subtotal: number) => stops.map((_, i) => cartMilestoneStatus(subtotal, stops, i));

  it("marks no stop reached below the first threshold", () => {
    expect(statuses(1000)).toEqual(["upcoming", "upcoming", "upcoming"]);
  });
  it("marks the highest reached stop current and the next one upcoming", () => {
    expect(statuses(6000)).toEqual(["current", "upcoming", "upcoming"]);
    expect(statuses(8000)).toEqual(["complete", "current", "upcoming"]);
  });
  it("marks the last stop current once every stop is reached", () => {
    expect(statuses(20000)).toEqual(["complete", "complete", "current"]);
  });
});

describe("Button rendered as a link", () => {
  it("needs no nativeButton={false} and stays a plain link", () => {
    const html = renderToStaticMarkup(h(Button, { render: h("a", { href: "/cart" }) }, "Go to cart"));
    expect(html).toMatch(/^<span[^>]*><a href="\/cart"/);
    expect(html).not.toContain('role="button"');
    expect(html).not.toContain('type="button"');
  });
  it("is disabled the way a link can be: aria-disabled and out of the tab order", () => {
    const html = renderToStaticMarkup(h(Button, { render: h("a", { href: "/cart" }), disabled: true }, "Go to cart"));
    expect(html).toContain('aria-disabled="true"');
    expect(html).toContain('tabindex="-1"');
    expect(html).not.toMatch(/<a[^>]* disabled=""/);
  });
});

describe("Button gradient fill", () => {
  it("starts the background at the border edge, so a gradient leaves no seam", () => {
    expect(css("primitives/button.css")).toMatch(/border: var\(--ec-border-width\) solid transparent;\s*\/\*[^*]*\*\/\s*background-origin: border-box;/);
  });
});

describe("grid tracks that shrink", () => {
  it.each([
    ["primitives/tabs.css", '[data-slot="tabs"]'],
    ["widgets/promo-bar.css", '[data-slot="promo-bar-content"]'],
  ])("%s %s uses one minmax(0, 1fr) track", (file, selector) => {
    const source = css(file);
    const block = source.slice(source.indexOf(`${selector} {`), source.indexOf(`${selector} {`) + 400);
    expect(block).toContain("grid-template-columns: minmax(0, 1fr);");
  });
});

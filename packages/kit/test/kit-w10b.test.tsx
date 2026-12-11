// Kit wave 10b: bands that fade into each other, and a folder tab that joins its panel.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/index";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = (file: string) => readFileSync(path.join(KIT, "src", file), "utf8");
const rolesSource = readFileSync(path.join(KIT, "..", "tokens", "src", "roles.css"), "utf8");
const block = (sheet: string, selector: string) => {
  const start = sheet.indexOf(`${selector} {`);
  expect(start).toBeGreaterThanOrEqual(0);
  return sheet.slice(start, sheet.indexOf("}", start) + 1);
};

describe("band fade", () => {
  it("paints only on .ec-band-fade: the band role rules are as before", () => {
    expect(block(rolesSource, ".ec-band")).toBe(
      ".ec-band {\n  background: var(--ec-bg);\n  color: var(--ec-body-ink, var(--ec-ink));\n  font-family: var(--ec-font-body);\n  font-size: var(--ec-text-body);\n  line-height: var(--ec-leading-body);\n}",
    );
    for (const selector of [".ec-band", ".ec-band-tint", ".ec-band-dark"]) {
      expect(block(rolesSource, selector)).not.toContain("position");
    }
  });

  it("fades from the colour above and to the colour below through see-through, so it reads no fill of the band's", () => {
    expect(rolesSource).toContain("background: linear-gradient(var(--cui-band-fade-from, transparent), transparent);");
    expect(rolesSource).toContain("background: linear-gradient(transparent, var(--cui-band-fade-to, transparent));");
  });

  it("sits under the content in the band's own stacking context", () => {
    expect(block(rolesSource, ".ec-band-fade")).toContain("isolation: isolate;");
    expect(block(rolesSource, ".ec-band-fade::before,\n.ec-band-fade::after")).toMatch(/z-index: -1;\s*pointer-events: none;/);
  });

  it("is 180px long on desktop and 160px on a phone by default, each side its own token, never past half the band", () => {
    expect(rolesSource).toContain("block-size: min(var(--cui-band-fade-top, 180px), 50%);");
    expect(rolesSource).toContain("block-size: min(var(--cui-band-fade-bottom, 180px), 50%);");
    expect(rolesSource).toMatch(
      /@media \(width < 48rem\) \{[\s\S]*min\(var\(--cui-band-fade-top-phone, var\(--cui-band-fade-top, 160px\)\), 50%\)[\s\S]*min\(var\(--cui-band-fade-bottom-phone, var\(--cui-band-fade-bottom, 160px\)\), 50%\)/,
    );
  });

  it("ships in the kit's role sheet for both targets", () => {
    expect(css("styles/ec-roles.css")).toContain("  .ec-band-fade::after {");
    expect(readFileSync(path.join(KIT, "..", "tokens", "dist", "shadow.css"), "utf8")).toContain(".ec-band-fade::after");
  });
});

describe("tabs folder", () => {
  const sheet = css("primitives/tabs.css");
  const folder = sheet.slice(sheet.indexOf('&[data-variant="folder"]'), sheet.indexOf("/* Sizes */"));

  it("marks the root data-variant=folder; the other variants' markup is unchanged", () => {
    const markup = (variant?: "folder" | "pills") =>
      renderToStaticMarkup(
        h(Tabs, { variant, defaultValue: "a" }, h(TabsList, null, h(TabsTrigger, { value: "a" }, "A"), h(TabsTrigger, { value: "b" }, "B")), h(TabsContent, { value: "a" }, "Panel")),
      );
    expect(markup("folder")).toContain('data-variant="folder"');
    expect(markup("pills")).toContain('data-variant="pills"');
    expect(markup()).toContain('data-variant="underline"');
  });

  it("sets the chosen tab flush on the list's edges in the panel's fill, with no ring or shadow", () => {
    expect(folder).toMatch(/\[data-slot="tabs-indicator"\] \{\s*inset-block: 0;/);
    expect(folder).toContain("background: var(--cui-tabs-folder-bg, var(--ec-bg));\n          color: var(--cui-tabs-folder-fg, var(--ec-ink));");
    expect(folder).not.toContain("box-shadow");
    expect(folder).not.toContain("::after");
  });

  it("joins the panel: no gap between the list and the panel, which takes the same fill", () => {
    expect(folder).toMatch(/&\[data-variant="folder"\] \{\s*gap: 0;/);
    expect(folder.split("background: var(--cui-tabs-folder-bg, var(--ec-bg));").length - 1).toBe(2);
    expect(folder).toContain("border-start-start-radius: 0;");
  });

  it("leaves the pills thumb inset as it was", () => {
    expect(sheet).toMatch(/&\[data-variant="pills"\][\s\S]*\[data-slot="tabs-indicator"\] \{\s*inset-block: var\(--cui-space-1\);/);
  });
});

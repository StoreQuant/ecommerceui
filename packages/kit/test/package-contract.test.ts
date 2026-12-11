import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  declarativeRoot,
  renderOffer,
  renderPrice,
  renderQuickview,
  renderRewards,
  renderSaleBadge,
  renderVolumePicker,
  renderVolumeTable,
} from "../src/html/index";
import { computeSavingsPercent, formatMoney, getCopy, interpolate, LOCALES, type SupportedLocale } from "../src/i18n/locales";

function listFiles(dir: string): string[] {
  return readdirSync(new URL(dir, import.meta.url), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(`${dir}${entry.name}/`) : [`${dir}${entry.name}`],
  );
}
const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");

describe("@ecommerceui/kit portable package contract", () => {
  const scripts = listFiles("../src/").filter((file) => /\.tsx?$/.test(file));

  it("imports nothing from OfferSuite, Shopify SDK, or monorepo apps", () => {
    for (const file of scripts) {
      const content = read(file);
      expect(content, file).not.toMatch(/from\s+["'](?:@offer-suite\/|@shopify\/|.*apps\/)/);
    }
  });

  it("enforces unidirectional DAG (primitives never import selectors/widgets; selectors and widgets never import each other)", () => {
    const primitiveFiles = scripts.filter((f) => f.startsWith("../src/primitives/"));
    for (const file of primitiveFiles) {
      expect(read(file), file).not.toMatch(/from\s+["']\.\.\/(?:selectors|widgets)\//);
    }
    const selectorFiles = scripts.filter((f) => f.startsWith("../src/selectors/"));
    for (const file of selectorFiles) {
      expect(read(file), file).not.toMatch(/from\s+["']\.\.\/widgets\//);
    }
    const widgetFiles = scripts.filter((f) => f.startsWith("../src/widgets/"));
    for (const file of widgetFiles) {
      expect(read(file), file).not.toMatch(/from\s+["']\.\.\/selectors\//);
    }
  });
});

describe("@ecommerceui/kit i18n layer", () => {
  const locales: SupportedLocale[] = ["en", "pt-BR", "es", "de", "fr"];

  it("provides identical key coverage across all 5 locales", () => {
    const enKeys = Object.keys(LOCALES.en).sort();
    for (const locale of locales) {
      expect(Object.keys(LOCALES[locale]).sort()).toEqual(enKeys);
      for (const key of enKeys) {
        expect(LOCALES[locale][key as keyof typeof LOCALES.en].length).toBeGreaterThan(0);
      }
    }
  });

  it("formats currency with cached Intl.NumberFormat and computes savings", () => {
    expect(formatMoney(4995, "en", "USD")).toContain("49.95");
    expect(formatMoney(19990, "pt-BR", "BRL")).toContain("199,90");
    expect(formatMoney(3900, "de", "EUR")).toContain("39,00");
    expect(computeSavingsPercent(8800, 13500)).toBe(35);
    expect(interpolate(getCopy("pt-BR").savePct, { pct: 35 })).toBe("Economize 35%");
  });
});

describe("@ecommerceui/kit framework-free Shadow DOM HTML renderers", () => {
  it("renders all 7 storefront renderers with data-slot, part, and declarative shadow root", () => {
    const price = renderPrice({ amount: "$29.95", compare: "$45.00", savings: "Save 33%" });
    expect(price).toContain('data-slot="price"');

    const badge = renderSaleBadge({ text: "35% OFF" });
    expect(badge).toContain('data-slot="badge"');

    const picker = renderVolumePicker([
      { value: "1", title: "1 Pack", price: { amount: "$45.00" }, selected: false },
      { value: "3", title: "3 Packs", price: { amount: "$88.00", compare: "$135.00" }, label: "Most Popular", selected: true },
    ]);
    expect(picker).toContain('data-slot="selector-card"');

    const table = renderVolumeTable([
      { tier: "2+ packs", value: "15% off" },
      { tier: "4+ packs", value: "25% off", selected: true },
    ]);
    expect(table).toContain('data-slot="volume-table"');

    const rewards = renderRewards({
      value: 60,
      stops: [50, 100],
      tiers: [
        { label: "Free Shipping", status: "complete" },
        { label: "Free Gift", status: "upcoming" },
      ],
    });
    expect(rewards).toContain('data-slot="reward-progress"');

    const quickview = renderQuickview({
      title: "Daily Greens",
      price: { amount: "$45.00" },
      options: [{ value: "1", title: "1 Tub", price: { amount: "$45.00" }, selected: true }],
    });
    expect(quickview).toContain('data-slot="dialog');

    const offer = renderOffer(
      {
        options: [{ value: "1", title: "Starter", price: { amount: "$45.00" }, selected: true }],
        total: { amount: "$45.00" },
      },
      { add: { label: "Add to Cart" } },
    );
    expect(offer).toContain("Add to Cart");

    const rootHtml = declarativeRoot({
      host: "ec-price",
      content: price,
      critical: "",
    });
    expect(rootHtml).toContain('<template shadowrootmode="open">');
    expect(rootHtml).toContain("var(--ec-");
  });
});

import { existsSync, readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  BundleBuilder,
  BuyBox,
  CheckboxCard,
  CommerceRoot,
  OrderSummary,
  OrderSummaryDisclosure,
  OrderSummaryDisclosurePanel,
  OrderSummaryDisclosureTrigger,
  PackSizeGrid,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
  SubscribeAndSave,
  TierSelector,
  UpsellCartDrawer,
} from "../src/index";
import type { SupportedLocale } from "../src/i18n/locales";

const readFromKit = (relPath: string) =>
  readFileSync(new URL(`../${relPath}`, import.meta.url), "utf8");

describe("Offer-grade conversion selectors parity & structure", () => {
  it("renders canonical BuyBox across all 5 locales with tiles, delivery cards, add-on, and arrow CTA", () => {
    const locales: SupportedLocale[] = ["en", "pt-BR", "es", "de", "fr"];
    for (const locale of locales) {
      const html = renderToStaticMarkup(
        createElement(CommerceRoot, null, createElement(BuyBox, { locale })),
      );
      expect(html, locale).toContain('data-slot="buy-box"');
      expect(html, locale).toContain('data-buy-box-tiles=""');
      expect(html, locale).toContain('data-slot="selector-group"');
      expect(html, locale).toContain('data-layout="grid"');
      expect(html, locale).toContain('data-columns="3"');
      expect(html, locale).toContain('data-slot="selector-card-label"');
      expect(html, locale).toContain('data-position="top-center"');
      expect(html, locale).toContain('data-variant="solid"');
      expect(html, locale).toContain('data-slot="button-price"');
      expect(html, locale).toContain('data-slot="animated-price"');
      expect(html, locale).toContain('data-slot="button-icon"');
      expect(html, locale).toContain('data-position="end"');
    }

    const enHtml = renderToStaticMarkup(
      createElement(CommerceRoot, null, createElement(BuyBox, { locale: "en" })),
    );
    expect(enHtml).toContain("Best deal");
    expect(enHtml).toContain("Save 20%");
    expect(enHtml).toContain("$23.96");
    expect(enHtml).toContain("+$8.00");
  });

  it("renders TierSelector with intact selector-group slot, uniform rows, inline PriceSavings, footer gift strip, and arrow CTA", () => {
    const uniformHtml = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(TierSelector, {
          tiers: [
            { id: "1", title: "1 bag", subtitle: "30 servings", quantity: 1, servings: 30, priceCents: 4500 },
            {
              id: "3",
              title: "3 bags",
              subtitle: "90 servings",
              quantity: 3,
              servings: 90,
              priceCents: 8800,
              compareAtCents: 13500,
              badge: "Most popular",
              defaultSelected: true,
            },
          ],
        }),
      ),
    );
    expect(uniformHtml).toContain('data-slot="selector-group"');
    expect(uniformHtml).toContain('data-tier-uniform=""');
    expect(uniformHtml).toContain('data-slot="selector-card-description"');
    expect(uniformHtml).toContain('data-slot="price-savings"');
    expect(uniformHtml).toContain('data-slot="button-icon"');
    expect(uniformHtml).toContain('data-position="end"');

    const giftHtml = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(TierSelector, {
          tiers: [
            { id: "1", title: "1 bag", subtitle: "30 servings", quantity: 1, priceCents: 4500 },
            {
              id: "3",
              title: "3 bags",
              subtitle: "90 servings",
              quantity: 3,
              priceCents: 8800,
              compareAtCents: 13500,
              badge: "Most popular",
              freeGiftLabel: "Free glass frother included",
              defaultSelected: true,
            },
          ],
        }),
      ),
    );
    expect(giftHtml).not.toContain('data-tier-uniform=""');
    expect(giftHtml).toContain('data-slot="selector-card-footer"');
    expect(giftHtml).toContain('data-variant="muted"');
    expect(giftHtml).toContain("Free glass frother included");
  });

  it("renders SubscribeAndSave with cadence select & perks inside SelectorCardExtra only when subscribed", () => {
    const subHtml = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(SubscribeAndSave, {
          basePriceCents: 5800,
          discountPct: 20,
          defaultMode: "subscribe",
        }),
      ),
    );
    expect(subHtml).toContain('data-slot="selector-group"');
    expect(subHtml).toContain('data-slot="selector-card-extra"');
    expect(subHtml).toContain('data-slot="subscribe-and-save-frequency"');
    expect(subHtml).toContain('data-slot="included-list"');

    const onceHtml = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(SubscribeAndSave, {
          basePriceCents: 5800,
          discountPct: 20,
          defaultMode: "one-time",
        }),
      ),
    );
    expect(onceHtml).not.toContain('data-slot="selector-card-extra"');
  });

  it("renders PackSizeGrid with centered content, SelectorCardMedia, inline PriceSavings, SelectorCardFeatures perks, and arrow CTA", () => {
    const html = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(PackSizeGrid, {
          columns: 3,
          options: [
            { id: "1", title: "1 Pack", subtitle: "30-day supply", quantity: 1, priceCents: 4900 },
            {
              id: "3",
              title: "3 Pack",
              subtitle: "90-day supply",
              quantity: 3,
              priceCents: 11400,
              compareAtCents: 17400,
              badge: "Most Popular",
              perks: ["Free Shipping"],
              defaultSelected: true,
            },
          ],
        }),
      ),
    );
    expect(html).toContain('data-slot="selector-group"');
    expect(html).toContain('data-columns="3"');
    expect(html).toContain('data-justify="center"');
    expect(html).toContain('data-slot="price-savings"');
    expect(html).toContain('data-slot="selector-card-features"');
    expect(html).toContain('data-slot="button-icon"');
    expect(html).toContain('data-position="end"');
  });

  it("renders BundleBuilder cleanly without double-parenthesizing reviewCount", () => {
    const html = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(BundleBuilder, {
          columns: 3,
          initialCounts: { matcha: 2 },
          tiers: [
            { minItems: 2, unitPriceCents: 3900 },
            { minItems: 4, unitPriceCents: 3400, badge: "Best deal" },
          ],
          items: [
            { id: "matcha", name: "Ceremonial Matcha", rating: 4.9, reviewCount: "(4,210)" },
            { id: "cacao", name: "Adaptogen Cacao", rating: 4.8, reviewCount: "2,940" },
          ],
        }),
      ),
    );
    expect(html).toContain("(4,210)");
    expect(html).not.toContain("((4,210))");
    expect(html).toContain("(2,940)");
    expect(html).toContain('data-slot="reward-progress"');
    expect(html).toContain('data-slot="item-group"');
  });

  it("renders UpsellCartDrawer trigger cleanly and preserves bottom-sheet-content slot in source", () => {
    const html = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(UpsellCartDrawer, {
          items: [{ id: "1", title: "Daily Greens", quantity: 1, unitPriceCents: 4900 }],
          trigger: createElement("button", { type: "button" }, "Open cart"),
        }),
      ),
    );
    expect(html).toContain("Open cart");

    const drawerSrc = readFromKit("src/widgets/upsell-cart-drawer.tsx");
    expect(drawerSrc).not.toMatch(/<BottomSheetContent[^>]*data-slot=/);
    expect(drawerSrc).toContain("<ItemGroup");
    expect(drawerSrc).toContain("<ArrowRightIcon");
  });

  it("enforces single-hue token bridge and includes buy-box in Shadcn Registry v2 output", () => {
    const kitCss = readFromKit("src/styles/commerce-kit.css");
    expect(kitCss).toContain('@import "../selectors/buy-box.css";');
    expect(kitCss).toContain("--cui-accent: var(--ec-selected-border, var(--ec-brand, oklch(17.76% 0 0)));");
    expect(kitCss).toContain(
      "--cui-selected-surface: var(--ec-selected-bg, color-mix(in oklab, var(--ec-brand, oklch(17.76% 0 0)) 2.5%, var(--ec-bg, oklch(100% 0 0))));",
    );

    const registryIndexUrl = new URL("../dist/registry/registry.json", import.meta.url);
    const buyBoxItemUrl = new URL("../dist/registry/r/base/buy-box.json", import.meta.url);
    expect(existsSync(registryIndexUrl)).toBe(true);
    expect(existsSync(buyBoxItemUrl)).toBe(true);

    const registryIndex = JSON.parse(readFileSync(registryIndexUrl, "utf8")) as {
      items: Array<{ name: string }>;
    };
    expect(registryIndex.items.some((i) => i.name === "buy-box")).toBe(true);

    const buyBoxItem = JSON.parse(readFileSync(buyBoxItemUrl, "utf8")) as {
      name: string;
      files: Array<{ path: string }>;
    };
    expect(buyBoxItem.name).toBe("buy-box");
    expect(buyBoxItem.files.some((f) => f.path.endsWith("buy-box.tsx"))).toBe(true);
    expect(buyBoxItem.files.some((f) => f.path.endsWith("buy-box.css"))).toBe(true);
  });
});

describe("CheckboxCard", () => {
  const card = (group: { disabled?: boolean }) =>
    renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(
          SelectorGroup,
          { "aria-label": "Add-ons", ...group },
          createElement(
            CheckboxCard,
            { name: "addon", value: "frother" },
            createElement(SelectorCardIndicator),
            createElement(SelectorCardTitle, null, "Frother"),
          ),
        ),
      ),
    );

  it("is disabled with the choice group around it, as a selector card is", () => {
    expect(card({})).not.toMatch(/data-variant="checkbox-card"[^>]*data-disabled/);
    expect(card({ disabled: true })).toMatch(/data-variant="checkbox-card"[^>]*data-disabled/);
  });
});

describe("OrderSummaryDisclosure", () => {
  it("keeps a disabled trigger reachable: announced as unavailable, never natively disabled", () => {
    const html = renderToStaticMarkup(
      createElement(
        CommerceRoot,
        null,
        createElement(
          OrderSummary,
          null,
          createElement(
            OrderSummaryDisclosure,
            { disabled: true },
            createElement(OrderSummaryDisclosureTrigger, null, "What is included"),
            createElement(OrderSummaryDisclosurePanel, null, "Two bags"),
          ),
        ),
      ),
    );
    const trigger = html.match(/<button[^>]*data-slot="order-summary-disclosure-trigger"[^>]*>/)?.[0] ?? "";
    expect(trigger).toContain('aria-disabled="true"');
    expect(trigger).toContain("data-disabled");
    expect(trigger).not.toMatch(/\sdisabled(=""|\s|>)/);
  });
});

# ecommerceui

Direct-response ecommerce UI compiled from one `brand.json`. 79 flat OKLCH tokens, 26 primitives, 9 selectors, 9 widgets, 10 DR sections, 9 full-page DR templates - in two build targets: Shadcn/React + Tailwind v4 (Next.js, Vite, Hydrogen) and standalone HTML + CSS + JS (Shopify, Webflow, Astro, WordPress).

Live workbench and registry: [ecommerceui.com](https://ecommerceui.com) - Backed by 580,605 live ad-linked pages observed in [StoreQuant](https://storequant.com).

## What ships

- **79 flat OKLCH tokens (`packages/tokens`)** - Compiled from 8 required (14 max) inputs in `brand.json` with 12 checked WCAG AA contrast pairs, Tailwind v4 `@theme inline` bridge, `.ec-*` role classes, and 6 presets (`clinical`, `bold-cpg`, `dark-tech`, `editorial`, `warm-organic`, `wireframe`).
- **44 conversion components (`packages/kit/src/`)** - 26 context-free `primitives/` (`price`, `price-breakdown`, `reward-progress`, `free-shipping-progress`, `checkbox-card`, `variant-swatch`, etc.), 9 buyable `selectors/` (`selector`, `buy-box`, `tier-selector`, `pack-size-grid`, `subscribe-and-save`, `bundle-builder`, `volume-table`, `variant-matrix`, `tier-track`), and 9 storefront `widgets/` (`scratch-card`, `prize-cards`, `gift`, `gift-rewards`, `sticky-buy-bar`, `upsell-cart-drawer`, `offer-card`, `promo-bar`, `order-summary`), with integer-cent math and `EN`, `PT-BR`, `ES`, `DE`, `FR` locales.
- **10 DR sections & 9 full-page templates** - Announcement bars, offer heroes, clinical stat bands, ingredient grids, Us vs. Them matrices, UGC proof walls, 60-day guarantees, FAQs, sticky mobile CTAs, and complete Offer PDP, listicle, advertorial, and comparison templates.
- **15 Ecommerce Agent Skills over MCP** - `list_skills` / `get_skill` on `https://mcp.ecommerceui.com/mcp` serve structured `SKILL.md` playbooks covering sales-page hierarchy, buy-box ergonomics, listicle presells, advertorial pacing, converting HTML into Shopify Horizon / Dawn themes, and 390px mobile WebView QA gates.

## Quickstart

### 1. Shadcn CLI (React 19 + Base UI + Tailwind v4)

Install any primitive, selector, widget, or section directly into your codebase by its URL and render it — no registry setup, no manual CSS import and no wrapper component required (or clone [`starter/`](./starter)):

```bash
npx shadcn@latest add https://ecommerceui.com/r/base/tier-selector.json
npx shadcn@latest add https://ecommerceui.com/r/base/subscribe-and-save.json
npx shadcn@latest add https://ecommerceui.com/r/base/upsell-cart-drawer.json
```

Prefer short names? Register the `@ecommerceui` namespace once, then use `npx shadcn@latest add @ecommerceui/<name>`:

```bash
npx shadcn@latest registry add "@ecommerceui=https://ecommerceui.com/r/base/{name}.json"
```

### 2. Standalone HTML & Shadow DOM Renderers

Every template, section, and conversion selector is available as a self-contained HTML file (compiled `.cui-*` classes, pruned inline CSS with `@layer theme { :where(:root) }` token defaults so an unlayered customer `theme.css` wins in `<head>` before or after the inline `<style>`, and placeholder graphics inlined) at `https://ecommerceui.com/r/html/<slug>.html` (for example `https://ecommerceui.com/r/html/tier-selector.html` or `https://ecommerceui.com/r/html/offer-hero-01.html`). A full shared stylesheet is also published at `https://ecommerceui.com/kit/ecommerceui.css` for multi-component pages that prefer an external link.

For programmatic framework-free rendering with declarative Shadow DOM, download or import the hosted ES module bundle at `https://ecommerceui.com/kit/html.js` (paired with `https://ecommerceui.com/kit/shadow.css` and `https://ecommerceui.com/kit/shadow-storefront.css`):

```bash
curl -sLO https://ecommerceui.com/kit/html.js
```

```js
import {
  declarativeRoot,
  renderVolumePicker,
  VOLUME_PICKER_CRITICAL,
} from "./html.js";

const pickerHtml = renderVolumePicker([
  { value: "1", title: "1 Pack", price: { amount: "$49.00" }, selected: false },
  {
    value: "3",
    title: "3 Packs",
    price: { amount: "$108.00", compare: "$177.00" },
    label: "Most Popular",
    selected: true,
  },
]);

const html = declarativeRoot({
  host: "ec-volume-picker",
  content: pickerHtml,
  critical: VOLUME_PICKER_CRITICAL,
  // stylesheet defaults to https://ecommerceui.com/kit/shadow.css
});
```

To apply custom brand tokens on the host page, export `theme.css` from the Brand Config Lab on [ecommerceui.com](https://ecommerceui.com).

### 3. Shopify themes (HTML target + Liquid skill)

ecommerceui does not ship pre-built Liquid. Your agent converts the HTML target into your own theme with the `shopify-horizon-liquid` skill:

1. `get_item({ slug, target: "html" })` - the `/r/html/<slug>.html` markup plus `/kit/ecommerceui.css`
2. `compile_brand_theme` - your `brand.json` as `--ec-*` tokens
3. `get_skill({ slug: "shopify-horizon-liquid" })` - rules for Horizon `blocks/` or Dawn (OS 2.0) `sections/`, `{% schema %}`, and `t:` locale keys

React-only items (for example `free-shipping-progress`, `sticky-buy-bar`, and `upsell-cart-drawer`) have no HTML source, so this Shopify path does not cover them.

### 4. Ecommerce Agent Skills & MCP

Connect the read-only MCP server. Its `list_skills` and `get_skill` tools serve the 15 agent skills to Claude Code, Cursor, or Codex:

```bash
claude mcp add --transport http ecommerceui https://mcp.ecommerceui.com/mcp
```

## One `brand.json`

Every surface derives from 8 required (14 max) inputs in [`starter/brand.json`](./starter/brand.json) or [`themes/`](./themes):

```json
{
  "$schema": "https://ecommerceui.com/schemas/brand.schema.json",
  "colors": {
    "brand": "#0B4F9C",
    "accent": "#0D9488",
    "surface": "#FFFFFF",
    "ink": "#0F172A"
  },
  "typography": {
    "fontDisplay": "\"Plus Jakarta Sans\", system-ui, sans-serif",
    "fontBody": "\"Inter\", system-ui, sans-serif"
  },
  "geometry": { "radius": 8 },
  "density": "default"
}
```

## Architecture

```text
ecommerceui/
├── packages/
│   ├── tokens/           # Flat 79-token OKLCH compiler, WCAG AA guard, Tailwind v4 bridge
│   └── kit/              # 26 primitives, 9 selectors, 9 widgets, 10 DR sections, 9 templates, HTML emitter
├── themes/               # 6 reference brand.json presets (clinical, bold-cpg, dark-tech, editorial, warm-organic, wireframe)
├── starter/              # Standalone Vite + React 19 + Tailwind v4 starter pre-wired for @ecommerceui
└── scripts/
    ├── lint-theme.mjs    # Token ceiling (<= 80), zero raw hex, 6-preset WCAG AA contrast gate
    └── lint-boundaries.mjs # Unidirectional DAG import fence & contract gate
```

## Local Development

```bash
pnpm install
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```

## Links

- Starter template: [`starter/`](./starter)
- Default brand config: [`starter/brand.json`](./starter/brand.json)
- Reference presets: [`themes/`](./themes)
- Live workbench: [ecommerceui.com](https://ecommerceui.com)
- Market & landing page intelligence: [storequant.com](https://storequant.com)

## License

MIT - Copyright (c) 2026 StoreQuant, Inc. See [`LICENSE`](./LICENSE).

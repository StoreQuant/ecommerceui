# ecommerceui Starter

Standalone Vite + React 19 + Tailwind CSS v4 starter pre-wired for the `@ecommerceui` Shadcn registry and 79 flat OKLCH `--ec-*` tokens. Zero monorepo lock-in.

## 30-Second Quickstart

### 1. Install and run locally

```bash
pnpm install
pnpm dev
```

### 2. Edit `brand.json`

Update the 8 required visual inputs in `brand.json`:

- `colors.brand`, `colors.accent`, `colors.surface`, `colors.ink`
- `typography.fontDisplay`, `typography.fontBody`
- `geometry.radius`, `density`

Optional overrides (`colors.darkSurface`, `typography.fontMono`, `typography.typeScale`, `geometry.borderWidth`, `geometry.shadowStyle`, `motion`, `meta`) fine-tune contrast bands and storefront metadata.

Export your compiled `src/styles/theme.css` from the Brand Config Lab on [ecommerceui.com](https://ecommerceui.com) to update all 79 flat OKLCH tokens with checked WCAG AA contrast. For standalone HTML pages without React, use `/r/html/<slug>.html` with `/kit/ecommerceui.css` (or `/kit/html.js`) on [ecommerceui.com](https://ecommerceui.com). For Shopify themes, convert that HTML with the `shopify-horizon-liquid` agent skill.

### 3. Add conversion blocks via the Shadcn CLI

`components.json` is already configured with the `@ecommerceui` registry:

```bash
npx shadcn@latest add @ecommerceui/tier-selector
npx shadcn@latest add @ecommerceui/subscribe-and-save
npx shadcn@latest add @ecommerceui/upsell-cart-drawer
```

No extra CSS import or wrapper is needed. Components load their own styles and inherit your brand tokens from `src/styles/theme.css`.

### 4. Agent skills over MCP

To give Claude Code, Cursor, or Codex the direct-response layout, buy-box, and 390px mobile CRO rules before generating pages, connect the read-only MCP server and use its `get_skill` tool:

```bash
claude mcp add --transport http ecommerceui https://mcp.ecommerceui.com/mcp
```

## Files

- `brand.json` - Brand config (8 required / 14 max inputs)
- `components.json` - Shadcn CLI config wired to `@ecommerceui` and Tailwind v4
- `src/styles/theme.css` - 79 flat OKLCH `--ec-*` tokens + `@theme inline` bridge
- `src/App.tsx` - Minimal starter hero + interactive offer selector placeholder

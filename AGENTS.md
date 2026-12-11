# AGENTS.md - `ecommerceui` (`ecommerceui.com`)

Direct-response ecommerce UI kit with a brand theme compiler, two build targets, and open Ecommerce Agent Skills:

1. **React + Tailwind** (shadcn registry, `@ecommerceui/<slug>`) for Next.js, Vite and Hydrogen.
2. **HTML + CSS + JS** (`/r/html/<slug>.html` + `/kit/ecommerceui.css`) for Shopify, Webflow, Astro and WordPress. Shopify themes are converted from the HTML target with the `shopify-horizon-liquid` skill.

This repository is the public MIT kit: `packages/tokens`, `packages/kit`, `starter/`, `themes/`, and the placeholder SVGs in `apps/web/public/placeholders/`. The ecommerceui.com site, the MCP server and the agent skills (served by the MCP server's `get_skill` tool) are not part of it.

## Verify before you finish

```bash
pnpm install
pnpm build      # tokens + kit (shadcn registry JSON in packages/kit/dist/registry)
pnpm lint       # token, import-boundary and modern-CSS guards
pnpm typecheck
pnpm test
```

UI changes also need a visual check: render the component at `1440x900` and `390x844` and fix any alignment, wrapping, contrast or spacing flaw before calling it done.

## Visual craft rules

1. **No drawn product art and no stock photos.** Never draw bottles, pouches, product mockups, scenes or avatars with inline `<svg>` or colored divs, and never commit heavy `.jpg`/`.png` placeholders. Use the ratio-locked SVGs in `apps/web/public/placeholders/` (`square-1x1.svg`, `portrait-4x5.svg`, `portrait-9x16.svg`, `landscape-4x3.svg`, `landscape-3x2.svg`, `wide-16x9.svg`, `icon.svg`) with matching CSS `aspect-ratio` and `object-cover`. Inline SVG is limited to geometric UI icons (`<= 24px`) and the brand mark.
2. **One brand hue per selector.** Inside a selector or buy box, `--cui-primary`, `--cui-selected` and `--cui-accent` share one brand color. Never mix several saturated hues on one card.
3. **Keep SelectorCard row geometry intact.**
   - `PriceSavings` goes inside `SelectorCardDescription`, next to the subtitle, not inside `SelectorCardTitle`.
   - Free-gift callouts go in `SelectorCardFooter`, never as a multi-line pill inside `SelectorCardContent` (it pushes `SelectorCardAside` to a second line at 390px).
   - Delivery-frequency selects and perk lists go in `SelectorCardExtra reveal="selected"`.
4. **Real scaled previews.** Desktop previews render a real `1440px` viewport scaled to fit (via `ResizeObserver`), and mobile previews render at a true `390x844`.
5. **No generic AI layout slop.** No eyebrow above every heading, no 3-column icon-in-box grids where an editorial split or proof band belongs, no gradient text, no neon glows, no invented metrics. Use proven US D2C page patterns and never copy a real brand's names, copy or assets.

## Architecture rules

1. **Direct-response first:** sales pages and offer PDPs, listicles, advertorials, comparisons, quizzes and conversion selectors.
2. **Flat token ceiling (`<= 80` `--ec-*` tokens):** every token derives from 8-14 `brand.json` inputs via OKLCH and `color-mix(in oklab, ...)`. No raw hex/rgb/hsl in components, sections or templates.
3. **Component-light layout, deep interactive core:** no static wrapper primitives (`<Headline>`, `<Spacer>`, ...). Use semantic HTML, Tailwind v4 `@theme inline` tokens and `.ec-*` role classes. `primitives/`, `selectors/` and `widgets/` are only for stateful, accessible conversion mechanics (Base UI in React, progressive enhancement in HTML).
4. **One-way import fence:**
   - `packages/tokens` imports nothing.
   - `primitives/*` -> `packages/tokens`, `@base-ui/react`, `lucide-react` only.
   - `selectors/*` and `widgets/*` -> `packages/tokens`, `primitives/*`, `@base-ui/react` only; they never import each other.
   - `sections/*` -> tokens, primitives, selectors, widgets only (never other sections or templates).
   - `templates/*` -> tokens, primitives, selectors, widgets, sections, `./_parts/*` only (never other templates).
5. **Auto-adaptation:** every item must pass lint, typecheck, test and build across all 6 brand presets at `390px` and `1440px`.
6. **No brand IP:** copy lives in typed `demo.ts` / locale dictionaries (`en`, `pt-BR`, `es`, `de`, `fr`) with `Intl.NumberFormat`.
7. **No dead code on `main`:** everything merged builds, passes the linters and renders.

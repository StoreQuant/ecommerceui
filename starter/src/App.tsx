import { useState } from "react";
import { Check, ShieldCheck, Star, Terminal } from "lucide-react";

interface OfferTier {
  id: string;
  label: string;
  supply: string;
  badge?: string;
  priceCents: number;
  compareAtCents: number;
  perUnitCents: number;
  perk: string;
}

const OFFER_TIERS: OfferTier[] = [
  {
    id: "1-pack",
    label: "1 Pack",
    supply: "30-day supply",
    priceCents: 4900,
    compareAtCents: 5900,
    perUnitCents: 4900,
    perk: "Standard shipping",
  },
  {
    id: "3-pack",
    label: "3 Packs",
    supply: "90-day supply",
    badge: "Most Popular",
    priceCents: 10800,
    compareAtCents: 17700,
    perUnitCents: 3600,
    perk: "Free shipping + shaker bottle",
  },
  {
    id: "6-pack",
    label: "6 Packs",
    supply: "180-day supply",
    badge: "Best Value",
    priceCents: 18600,
    compareAtCents: 35400,
    perUnitCents: 3100,
    perk: "Free express shipping + 2 gifts",
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function formatCents(cents: number): string {
  return money.format(cents / 100);
}

const NEXT_COMMANDS = [
  {
    step: "1. Add a conversion selector",
    cmd: "npx shadcn@latest add @ecommerceui/tier-selector",
  },
  {
    step: "2. Add Subscribe & Save + Cart Drawer",
    cmd: "npx shadcn@latest add @ecommerceui/subscribe-and-save @ecommerceui/upsell-cart-drawer",
  },
  {
    step: "3. Connect the MCP server (agent skills)",
    cmd: "claude mcp add --transport http ecommerceui https://mcp.ecommerceui.com/mcp",
  },
];

export function App() {
  const [selectedId, setSelectedId] = useState<string>("3-pack");
  const selected = OFFER_TIERS.find((t) => t.id === selectedId) ?? OFFER_TIERS[1];
  const savingsPct = Math.round(
    ((selected.compareAtCents - selected.priceCents) / selected.compareAtCents) * 100,
  );

  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="bg-dark-surface text-on-dark px-4 py-2 text-center text-xs font-medium tracking-wide">
        Compiled from starter/brand.json - 79 OKLCH --ec-* tokens - WCAG AA checked
      </div>

      <header className="border-b border-border bg-bg">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-display text-base font-bold tracking-tight text-ink">
              Acme Wellness
            </span>
          </div>
          <span className="font-mono text-xs text-ink-muted">@ecommerceui starter</span>
        </div>
      </header>

      <main className="mx-auto max-w-[1140px] px-4 py-12 md:py-16">
        <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-badge bg-brand-subtle px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-ink">
              Direct-Response Starter
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
              One brand.json drives every conversion surface.
            </h1>

            <p className="text-lg text-ink-muted">
              Edit eight inputs in <code className="font-mono text-sm text-ink">brand.json</code>,
              drop in <code className="font-mono text-sm text-ink">@ecommerceui</code> selectors via
              the Shadcn CLI, and ship WCAG AA checked offer pages without touching raw hex values.
            </p>

            <div className="flex items-center gap-2 text-sm text-ink-muted">
              <div className="flex items-center gap-0.5 text-star" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-ink">4.9 / 5</span>
              <span>based on 12,480 verified orders</span>
            </div>

            <ul className="space-y-2.5 pt-2 text-sm text-ink">
              {[
                "79 flat OKLCH CSS variables bridged into Tailwind CSS v4",
                "Pre-wired @ecommerceui Shadcn registry in components.json",
                "Zero monorepo lock-in: standalone Vite + React 19 + Base UI",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-positive text-positive-fg">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-card border border-border bg-surface-raised p-6 shadow-ec-md">
              <div className="flex items-baseline justify-between gap-2 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Offer Selector Placeholder
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-ink">Select your supply</h2>
                </div>
                <span className="rounded-badge bg-savings px-2.5 py-1 font-mono text-xs font-semibold text-savings-fg">
                  Save {savingsPct}%
                </span>
              </div>

              <div role="radiogroup" aria-label="Supply tier" className="space-y-3">
                {OFFER_TIERS.map((tier) => {
                  const isSelected = tier.id === selected.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedId(tier.id)}
                      className={`w-full rounded-card border p-4 text-left transition ${
                        isSelected
                          ? "border-selected-border bg-selected ring-1 ring-selected-border"
                          : "border-border bg-bg hover:border-border-strong"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              isSelected
                                ? "border-brand bg-brand text-brand-fg"
                                : "border-border-strong bg-bg"
                            }`}
                          >
                            {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-brand-fg" />}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-base font-bold text-ink">
                                {tier.label}
                              </span>
                              {tier.badge && (
                                <span className="rounded-badge bg-popular px-2 py-0.5 text-[11px] font-semibold text-popular-fg">
                                  {tier.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-ink-muted">
                              {tier.supply} - {tier.perk}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right tabular-nums">
                          <div className="font-display text-base font-bold text-price">
                            {formatCents(tier.priceCents)}
                          </div>
                          <div className="text-xs text-compare-at line-through">
                            {formatCents(tier.compareAtCents)}
                          </div>
                          <div className="font-mono text-[11px] text-ink-muted">
                            {formatCents(tier.perUnitCents)}/pack
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-button bg-cta px-5 py-3.5 text-center font-display text-base font-semibold text-cta-fg transition hover:bg-cta-hover"
              >
                Add {selected.label} to Cart - {formatCents(selected.priceCents)}
              </button>

              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-ink-muted">
                <ShieldCheck className="h-4 w-4 text-positive-fg" />
                <span>60-day money-back guarantee - Free returns</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-card border border-border bg-surface p-6 md:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Terminal className="h-4 w-4 text-brand-ink" />
            <span>Next steps</span>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            Replace the placeholder buy box above with production blocks from the{" "}
            <code className="font-mono text-xs text-ink">@ecommerceui</code> registry.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {NEXT_COMMANDS.map((item) => (
              <div
                key={item.cmd}
                className="min-w-0 rounded-card border border-border bg-bg p-4 shadow-ec-sm"
              >
                <p className="text-xs font-semibold text-ink">{item.step}</p>
                <pre className="mt-2 max-w-full overflow-x-auto rounded-sm bg-dark-surface px-3 py-2 font-mono text-xs text-on-dark">
                  <code>{item.cmd}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

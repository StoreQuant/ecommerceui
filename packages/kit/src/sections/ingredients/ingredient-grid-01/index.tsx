"use client";

import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  INGREDIENT_GRID_DEMO,
  type IngredientGridData,
  type IngredientGridLocale,
} from "./demo";

export interface IngredientGrid01Props {
  data?: IngredientGridData;
  locale?: IngredientGridLocale;
  className?: string;
}

export function IngredientGrid01({
  data,
  locale = "en",
  className = "",
}: IngredientGrid01Props) {
  const content = data ?? INGREDIENT_GRID_DEMO[locale] ?? INGREDIENT_GRID_DEMO.en;
  const mediaSrc = content.imageSrc ?? "/placeholders/landscape-4x3.svg";

  return (
    <CommerceScope>
    <section
      id="clinical-ingredients"
      className={`ec-band-alt w-full bg-[var(--ec-surface)] text-[var(--ec-ink)] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
        {/* Top Editorial Formula Split: Ratio-Locked 4:3 Media + Clinical Rationale */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
              <img
                src={mediaSrc}
                alt={content.imageAlt ?? content.headline}
                className="block aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <header className="min-w-0 lg:col-span-7">
            <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
              {content.headline}
            </h2>
            <p className="mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
              {content.subheadline}
            </p>

            {/* Clean Purity Standards Strip */}
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[var(--ec-border)] pt-5">
              {content.purityBadges.map((badge) => (
                <li
                  key={badge}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ec-ink)]"
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--ec-positive-fg)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {badge}
                </li>
              ))}
            </ul>
          </header>
        </div>

        {/* Transparent Dosage Ledger (No SaaS Icon-in-Box Clutter) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {content.ingredients.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 border-b border-[var(--ec-border)] pb-3">
                  <h3 className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold leading-snug text-[var(--ec-ink)]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-[family-name:var(--ec-font-mono)] text-[13px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                    {item.dosage}
                  </span>
                </div>

                <p className="mt-3 text-[14px] font-semibold text-[var(--ec-ink)]">
                  {item.benefitHeadline}
                </p>

                <p className="mt-1.5 font-[family-name:var(--ec-font-body)] text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                  {item.mechanism}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default IngredientGrid01;

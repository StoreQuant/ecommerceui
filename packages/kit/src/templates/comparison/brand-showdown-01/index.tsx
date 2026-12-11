"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { ArrowRight, Check, Minus, ShieldCheck, Star, X } from "lucide-react";
import { CommerceRoot } from "../../../primitives/commerce-root";
import { TierSelector } from "../../../selectors/tier-selector";
import { PromoBar01 } from "../../../sections/announcement/promo-bar-01";
import { ClinicalStats01 } from "../../../sections/results/clinical-stats-01";
import { RiskReversal01 } from "../../../sections/guarantee/risk-reversal-01";
import { StickyMobileCta01 } from "../../../sections/cta/sticky-mobile-cta-01";
import {
  BRAND_SHOWDOWN_DEMO,
  type BrandShowdownData,
  type BrandShowdownLocale,
  type ComparisonCellStatus,
  type ScoreCategory,
} from "./demo";

export interface BrandShowdown01Props {
  locale?: BrandShowdownLocale;
  data?: BrandShowdownData;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

function StatusMark({
  status,
  value,
  highlight = false,
}: {
  status: ComparisonCellStatus;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 text-center">
      {status === "yes" && (
        <span
          className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
            highlight
              ? "bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
              : "bg-[var(--ec-positive-bg)] text-[var(--ec-positive-fg)]"
          }`}
          aria-hidden="true"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
        </span>
      )}
      {status === "no" && (
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ec-surface)] text-[var(--ec-ink-subtle)]"
          aria-hidden="true"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
      )}
      {status === "partial" && (
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ec-surface)] text-[var(--ec-ink-muted)]"
          aria-hidden="true"
        >
          <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
      )}
      <span
        className={`text-[12px] leading-snug ${
          highlight
            ? "font-bold text-[var(--ec-ink)]"
            : "font-medium text-[var(--ec-ink-muted)]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function BrandShowdown01({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: BrandShowdown01Props) {
  const page = data ?? BRAND_SHOWDOWN_DEMO[locale] ?? BRAND_SHOWDOWN_DEMO.en;
  const [activeCategory, setActiveCategory] =
    React.useState<ScoreCategory>("overall");
  const [activeSlideIdx, setActiveSlideIdx] = React.useState(0);
  const [cartNotice, setCartNotice] = React.useState<string | null>(null);

  const activeSlide =
    page.offerSection.gallery[activeSlideIdx] ?? page.offerSection.gallery[0]!;

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleAddToCart = React.useCallback(
    ({ tier }: { tier: { title: string } }) => {
      setCartNotice(`${tier.title} — ${page.offerSection.addedMessage}`);
    },
    [page.offerSection.addedMessage],
  );

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Urgency Promo Bar */}
      <PromoBar01 locale={locale} onCtaClick={scrollToOffer} />

      {/* 2. Independent Review Lab Top Bar */}
      <header className="w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] flex-wrap items-center justify-between gap-2 px-[var(--ec-pad-x)] py-3.5">
          <span className="font-[family-name:var(--ec-font-display)] text-[13px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink)]">
            {page.labName}
          </span>
          <span className="rounded-[var(--ec-radius-badge)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-3 py-1 font-[family-name:var(--ec-font-mono)] text-[11px] font-semibold text-[var(--ec-ink-muted)]">
            {page.updatedTag}
          </span>
        </div>
      </header>

      <main>
        {/* 3. Editorial Showdown Hero with Real Studio Product Lineup + Quick Verdict */}
        <section className="w-full border-b border-[var(--ec-border)] bg-[var(--ec-bg)] py-10 md:py-16">
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-center gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: Editorial Headline + Rating + Quick Verdict */}
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[var(--ec-ink-muted)]">
                <span
                  className="inline-flex items-center gap-0.5 text-[var(--ec-star-fill)]"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-current stroke-current"
                    />
                  ))}
                </span>
                <span>{page.ratingText}</span>
              </div>

              <h1 className="mt-3 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.headline}{" "}
                <span className="text-[var(--ec-brand-ink)]">
                  {page.headlineHighlight}
                </span>
              </h1>

              <p className="mt-4 max-w-[58ch] text-[length:var(--ec-text-lead)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.subheadline}
              </p>

              {/* Quick Verdict Summary Card */}
              <div className="mt-6 rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] p-5 shadow-[var(--ec-shadow-sm)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ec-border)] pb-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)]">
                      {page.quickVerdict.label}
                    </span>
                    <p className="font-[family-name:var(--ec-font-display)] text-[18px] font-bold text-[var(--ec-ink)]">
                      {page.quickVerdict.winnerName}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1 rounded-[var(--ec-radius-sm)] bg-[var(--ec-brand-subtle)] px-3 py-1.5">
                    <span className="font-[family-name:var(--ec-font-display)] text-[22px] font-bold leading-none text-[var(--ec-brand-ink)] tabular-nums">
                      {page.quickVerdict.scoreValue}
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--ec-ink-muted)]">
                      {page.quickVerdict.scoreLabel}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                  {page.quickVerdict.summary}
                </p>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <a
                    href="#offer-box"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToOffer();
                    }}
                    className="ec-btn inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
                  >
                    <span>{page.quickVerdict.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <span className="text-center font-[family-name:var(--ec-font-mono)] text-[12px] font-bold text-[var(--ec-ink)] tabular-nums sm:text-end">
                    {page.quickVerdict.priceNote}
                  </span>
                </div>

                <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[12px] font-medium text-[var(--ec-ink-muted)] sm:justify-start">
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]"
                    aria-hidden="true"
                  />
                  <span>{page.quickVerdict.guaranteeMicro}</span>
                </p>
              </div>
            </div>

            {/* Right: Studio Product Trio Photograph */}
            <figure className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] shadow-[var(--ec-shadow-sm)]">
                <img
                  src={page.heroImage.src}
                  alt={page.heroImage.alt}
                  className="aspect-[3/2] w-full object-cover"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-2.5 text-[12px] leading-snug text-[var(--ec-ink-muted)]">
                {page.heroImage.caption}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 4. Interactive Top-3 Ranked Scorecard */}
        <section className="w-full bg-[var(--ec-surface)] py-12 md:py-16">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                  {page.podiumHeading}
                </h2>
                <p className="mt-2 text-[length:var(--ec-text-body)] text-[var(--ec-ink-muted)]">
                  {page.podiumSubheading}
                </p>
              </div>

              {/* Score Dimension Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Compare score dimension"
              >
                {page.categoryTabs.map((tab) => {
                  const isActive = tab.id === activeCategory;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`min-h-[38px] cursor-pointer rounded-[var(--ec-radius-badge)] border px-3.5 py-1.5 text-[12px] font-bold transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
                        isActive
                          ? "border-[var(--ec-brand)] bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
                          : "border-[var(--ec-border)] bg-[var(--ec-surface-raised)] text-[var(--ec-ink-muted)] hover:border-[var(--ec-border-strong)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Card Podium Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {page.podium.map((brand) => {
                const activeScore = brand.scores[activeCategory];
                return (
                  <article
                    key={brand.name}
                    className={`relative flex min-w-0 flex-col justify-between rounded-[var(--ec-radius-card)] p-6 ${
                      brand.isWinner
                        ? "border-2 border-[var(--ec-selected-border)] bg-[var(--ec-surface-raised)] shadow-[var(--ec-shadow-md)]"
                        : "border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex rounded-[var(--ec-radius-badge)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] ${
                            brand.isWinner
                              ? "bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
                              : "bg-[var(--ec-surface)] text-[var(--ec-ink-muted)]"
                          }`}
                        >
                          {brand.badge}
                        </span>
                        <span className="font-[family-name:var(--ec-font-mono)] text-[12px] font-bold text-[var(--ec-ink-muted)] tabular-nums">
                          {brand.pricePerServing}
                        </span>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--ec-font-display)] text-[20px] font-bold text-[var(--ec-ink)]">
                        {brand.name}
                      </h3>
                      <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                        {brand.tagline}
                      </p>

                      {/* Score Bar */}
                      <div
                        className={`mt-4 rounded-[var(--ec-radius-sm)] border p-3.5 ${
                          brand.isWinner
                            ? "border-[var(--ec-selected-border)]/30 bg-[var(--ec-brand-subtle)]"
                            : "border-[var(--ec-border)] bg-[var(--ec-surface)]"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-[family-name:var(--ec-font-display)] text-[32px] font-bold leading-none text-[var(--ec-ink)] tabular-nums">
                            {activeScore.toFixed(1)}
                            <span className="text-[14px] font-medium text-[var(--ec-ink-subtle)]">
                              /10
                            </span>
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)]">
                            {
                              page.categoryTabs.find(
                                (t) => t.id === activeCategory,
                              )?.label
                            }
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--ec-border)]">
                          <div
                            className={`h-full rounded-full ${
                              brand.isWinner
                                ? "bg-[var(--ec-brand)]"
                                : "bg-[var(--ec-ink-subtle)]"
                            }`}
                            style={{ width: `${activeScore * 10}%` }}
                          />
                        </div>
                      </div>

                      {/* Pros & Cons */}
                      <ul className="mt-5 space-y-2">
                        {brand.pros.map((pro) => (
                          <li
                            key={pro}
                            className="flex items-start gap-2 text-[13px] font-medium text-[var(--ec-ink)]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span>{pro}</span>
                          </li>
                        ))}
                        {brand.cons.map((con) => (
                          <li
                            key={con}
                            className="flex items-start gap-2 text-[13px] text-[var(--ec-ink-muted)]"
                          >
                            <X
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-ink-subtle)]"
                              strokeWidth={2.25}
                              aria-hidden="true"
                            />
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[var(--ec-border)] pt-4">
                      <p className="text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                        {brand.verdictSummary}
                      </p>
                      {brand.ctaLabel && (
                        <a
                          href="#offer-box"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToOffer();
                          }}
                          className="ec-btn mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
                        >
                          <span>{brand.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Side-by-Side Comparison Matrix (Desktop Table + Zero-Overflow Stacked Mobile Cards) */}
        <section
          id="comparison-matrix"
          className="w-full border-y border-[var(--ec-border)] bg-[var(--ec-bg)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                  {page.comparisonSection.heading}
                </h2>
                <p className="mt-2.5 max-w-[56ch] text-[length:var(--ec-text-body)] text-[var(--ec-ink-muted)]">
                  {page.comparisonSection.subheading}
                </p>
              </div>
              <figure className="lg:col-span-6">
                <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                  <img
                    src={page.comparisonSection.flatlayImage.src}
                    alt={page.comparisonSection.flatlayImage.alt}
                    className="aspect-[16/9] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2 text-[12px] text-[var(--ec-ink-muted)]">
                  {page.comparisonSection.flatlayImage.caption}
                </figcaption>
              </figure>
            </div>

            {/* Desktop Side-by-Side Table */}
            <div className="mt-10 hidden overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] shadow-[var(--ec-shadow-sm)] md:block">
              <table className="w-full border-collapse text-start">
                <thead>
                  <tr className="border-b border-[var(--ec-border)]">
                    <th
                      scope="col"
                      className="w-[38%] px-6 py-5 text-start text-[12px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-subtle)]"
                    >
                      {page.comparisonSection.featureColumnLabel}
                    </th>
                    <th
                      scope="col"
                      className="w-[22%] border-x border-[var(--ec-selected-border)]/40 bg-[var(--ec-brand-subtle)] px-4 py-5 text-center align-bottom"
                    >
                      <span className="inline-flex rounded-[var(--ec-radius-badge)] bg-[var(--ec-brand)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-fg)]">
                        {page.comparisonSection.winnerBadge}
                      </span>
                      <div className="mt-1.5 font-[family-name:var(--ec-font-display)] text-[16px] font-bold text-[var(--ec-brand-ink)]">
                        {page.comparisonSection.columns.usName}
                      </div>
                      <div className="text-[12px] font-medium text-[var(--ec-ink-muted)]">
                        {page.comparisonSection.columns.usSub}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="w-[20%] px-4 py-5 text-center align-bottom"
                    >
                      <div className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]">
                        {page.comparisonSection.columns.competitorAName}
                      </div>
                      <div className="text-[12px] text-[var(--ec-ink-subtle)]">
                        {page.comparisonSection.columns.competitorASub}
                      </div>
                    </th>
                    <th
                      scope="col"
                      className="w-[20%] px-4 py-5 text-center align-bottom"
                    >
                      <div className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]">
                        {page.comparisonSection.columns.competitorBName}
                      </div>
                      <div className="text-[12px] text-[var(--ec-ink-subtle)]">
                        {page.comparisonSection.columns.competitorBSub}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {page.comparisonSection.rows.map((row) => (
                    <tr
                      key={row.criterion}
                      className="border-b border-[var(--ec-border)] last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="px-6 py-4 text-start font-normal"
                      >
                        <div className="text-[15px] font-bold text-[var(--ec-ink)]">
                          {row.criterion}
                        </div>
                        <p className="mt-0.5 text-[13px] text-[var(--ec-ink-muted)]">
                          {row.detail}
                        </p>
                      </th>
                      <td className="border-x border-[var(--ec-selected-border)]/40 bg-[var(--ec-brand-subtle)] px-4 py-4">
                        <StatusMark
                          status={row.us.status}
                          value={row.us.value}
                          highlight
                        />
                      </td>
                      <td className="px-4 py-4">
                        <StatusMark
                          status={row.competitorA.status}
                          value={row.competitorA.value}
                        />
                      </td>
                      <td className="px-4 py-4">
                        <StatusMark
                          status={row.competitorB.status}
                          value={row.competitorB.value}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-[var(--ec-border-strong)] bg-[var(--ec-surface)]">
                    <th
                      scope="row"
                      className="px-6 py-4 text-start font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-ink)]"
                    >
                      {page.comparisonSection.costSummaryLabel}
                    </th>
                    <td className="border-x border-[var(--ec-selected-border)]/40 bg-[var(--ec-brand-subtle)] px-4 py-4 text-center font-[family-name:var(--ec-font-display)] text-[17px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                      {page.comparisonSection.costSummary.us}
                    </td>
                    <td className="px-4 py-4 text-center text-[14px] font-semibold text-[var(--ec-ink-muted)] tabular-nums">
                      {page.comparisonSection.costSummary.competitorA}
                    </td>
                    <td className="px-4 py-4 text-center text-[14px] font-semibold text-[var(--ec-ink-muted)] tabular-nums">
                      {page.comparisonSection.costSummary.competitorB}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Mobile Stacked Comparison Cards (Zero Horizontal Overflow at 390px) */}
            <div className="mt-8 space-y-3 md:hidden">
              {page.comparisonSection.rows.map((row) => (
                <article
                  key={row.criterion}
                  className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]"
                >
                  <div className="border-b border-[var(--ec-border)] bg-[var(--ec-surface)] px-4 py-3">
                    <h3 className="text-[14px] font-bold text-[var(--ec-ink)]">
                      {row.criterion}
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[var(--ec-ink-muted)]">
                      {row.detail}
                    </p>
                  </div>
                  <div className="divide-y divide-[var(--ec-border)]">
                    <div className="flex items-center justify-between gap-3 bg-[var(--ec-brand-subtle)] px-4 py-3">
                      <span className="text-[13px] font-bold text-[var(--ec-brand-ink)]">
                        {page.comparisonSection.columns.usName}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-end text-[13px] font-bold text-[var(--ec-ink)]">
                        <Check
                          className="h-4 w-4 shrink-0 text-[var(--ec-brand-ink)]"
                          strokeWidth={2.75}
                          aria-hidden="true"
                        />
                        {row.us.value}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5">
                      <span className="text-[12px] font-medium text-[var(--ec-ink-muted)]">
                        {page.comparisonSection.columns.competitorAName}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-end text-[12px] text-[var(--ec-ink-muted)]">
                        {row.competitorA.status === "yes" ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]" aria-hidden="true" />
                        ) : row.competitorA.status === "partial" ? (
                          <Minus className="h-3.5 w-3.5 shrink-0 text-[var(--ec-ink-subtle)]" aria-hidden="true" />
                        ) : (
                          <X className="h-3.5 w-3.5 shrink-0 text-[var(--ec-ink-subtle)]" aria-hidden="true" />
                        )}
                        {row.competitorA.value}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5">
                      <span className="text-[12px] font-medium text-[var(--ec-ink-muted)]">
                        {page.comparisonSection.columns.competitorBName}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-end text-[12px] text-[var(--ec-ink-muted)]">
                        {row.competitorB.status === "yes" ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]" aria-hidden="true" />
                        ) : row.competitorB.status === "partial" ? (
                          <Minus className="h-3.5 w-3.5 shrink-0 text-[var(--ec-ink-subtle)]" aria-hidden="true" />
                        ) : (
                          <X className="h-3.5 w-3.5 shrink-0 text-[var(--ec-ink-subtle)]" aria-hidden="true" />
                        )}
                        {row.competitorB.value}
                      </span>
                    </div>
                  </div>
                </article>
              ))}

              {/* Mobile Price Summary Card */}
              <div className="rounded-[var(--ec-radius-card)] border-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] p-4">
                <p className="text-[12px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)]">
                  {page.comparisonSection.costSummaryLabel}
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-[var(--ec-radius-sm)] bg-[var(--ec-surface-raised)] p-2.5">
                    <p className="text-[11px] font-bold text-[var(--ec-brand-ink)]">
                      {page.comparisonSection.columns.usName}
                    </p>
                    <p className="mt-1 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)] tabular-nums">
                      {page.comparisonSection.costSummary.us}
                    </p>
                  </div>
                  <div className="rounded-[var(--ec-radius-sm)] bg-[var(--ec-surface-raised)] p-2.5">
                    <p className="text-[11px] text-[var(--ec-ink-muted)]">
                      {page.comparisonSection.columns.competitorAName}
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-[var(--ec-ink-muted)] tabular-nums">
                      {page.comparisonSection.costSummary.competitorA}
                    </p>
                  </div>
                  <div className="rounded-[var(--ec-radius-sm)] bg-[var(--ec-surface-raised)] p-2.5">
                    <p className="text-[11px] text-[var(--ec-ink-muted)]">
                      {page.comparisonSection.columns.competitorBName}
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-[var(--ec-ink-muted)] tabular-nums">
                      {page.comparisonSection.costSummary.competitorB}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center">
              <a
                href="#offer-box"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToOffer();
                }}
                className="ec-btn inline-flex min-h-[50px] w-full max-w-sm items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-6 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
              >
                <span>{page.comparisonSection.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-[12px] font-medium text-[var(--ec-ink-muted)]">
                {page.comparisonSection.guaranteeNote}
              </p>
            </div>
          </div>
        </section>

        {/* 6. Ingredient & Cost-Per-Serving Breakdown */}
        <section className="w-full bg-[var(--ec-surface)] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <figure className="min-w-0 lg:col-span-5">
                <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] shadow-[var(--ec-shadow-sm)]">
                  <img
                    src={page.ingredientSection.ritualImage.src}
                    alt={page.ingredientSection.ritualImage.alt}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2.5 text-[12px] leading-relaxed text-[var(--ec-ink-muted)]">
                  {page.ingredientSection.ritualImage.caption}
                </figcaption>

                <div className="mt-5 rounded-[var(--ec-radius-card)] border border-[var(--ec-selected-border)]/40 bg-[var(--ec-brand-subtle)] p-5">
                  <h3 className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold text-[var(--ec-ink)]">
                    {page.ingredientSection.annualSavingsHeadline}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                    {page.ingredientSection.annualSavingsBody}
                  </p>
                </div>
              </figure>

              <div className="min-w-0 lg:col-span-7">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                  {page.ingredientSection.heading}
                </h2>
                <p className="mt-2.5 text-[length:var(--ec-text-body)] text-[var(--ec-ink-muted)]">
                  {page.ingredientSection.subheading}
                </p>

                <div className="mt-6 divide-y divide-[var(--ec-border)] overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                  {page.ingredientSection.rows.map((item) => (
                    <div
                      key={item.ingredient}
                      className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-5"
                    >
                      <div className="sm:col-span-6">
                        <p className="font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-ink)]">
                          {item.ingredient}
                        </p>
                        <p className="mt-0.5 text-[13px] text-[var(--ec-ink-muted)]">
                          {item.purpose}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 sm:col-span-6 sm:justify-end sm:gap-4">
                        <span className="rounded-[var(--ec-radius-sm)] bg-[var(--ec-brand-subtle)] px-2.5 py-1 font-[family-name:var(--ec-font-mono)] text-[13px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                          {item.clinicalDose}
                        </span>
                        <span className="text-end text-[12px] text-[var(--ec-ink-subtle)] sm:w-44">
                          {item.competitorNote}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4-Pillar Analytical Summary */}
            <div className="mt-14 border-t border-[var(--ec-border)] pt-12">
              <header className="max-w-2xl">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]">
                  {page.whyWinsHeadline}
                </h2>
                <p className="mt-2.5 text-[length:var(--ec-text-body)] text-[var(--ec-ink-muted)]">
                  {page.whyWinsSubheadline}
                </p>
              </header>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {page.pillars.map((pillar) => (
                  <article
                    key={pillar.pillarNumber}
                    className="rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5 md:p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--ec-font-mono)] text-[13px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                        {pillar.pillarNumber}
                      </span>
                      <span className="rounded-[var(--ec-radius-badge)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ec-ink-muted)]">
                        {pillar.metricBadge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--ec-font-display)] text-[18px] font-bold text-[var(--ec-ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                      {pillar.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Clinical Outcomes Dark Peak Band */}
        <ClinicalStats01
          locale={locale}
          variant="dark"
          onCtaClick={scrollToOffer}
        />

        {/* 8. Direct Conversion Close with Canonical TierSelector */}
        <section
          id="offer-box"
          className="w-full bg-[var(--ec-bg)] py-14 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: Real Studio Photography Switcher */}
            <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-6">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] shadow-[var(--ec-shadow-sm)]">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div
                className="mt-3 grid grid-cols-3 gap-2.5"
                role="tablist"
                aria-label="Product views"
              >
                {page.offerSection.gallery.map((slide, idx) => {
                  const isActive = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`group cursor-pointer overflow-hidden rounded-[var(--ec-radius-sm)] border text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
                        isActive
                          ? "border-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)]"
                          : "border-[var(--ec-border)] bg-[var(--ec-surface-raised)] hover:border-[var(--ec-border-strong)]"
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt=""
                        aria-hidden="true"
                        className="aspect-[4/3] w-full object-cover"
                        loading="lazy"
                      />
                      <span className="block px-2 py-1.5 text-center text-[11px] font-bold text-[var(--ec-ink)]">
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <ul className="mt-5 space-y-2 border-t border-[var(--ec-border)] pt-4">
                {page.offerSection.trustPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-[13px] font-medium text-[var(--ec-ink-muted)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Canonical TierSelector Buy Box */}
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ec-ink-muted)]">
                <span
                  className="inline-flex items-center gap-0.5 text-[var(--ec-star-fill)]"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-current stroke-current"
                    />
                  ))}
                </span>
                <span>{page.offerSection.ratingLine}</span>
              </div>

              <h2 className="mt-2 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.offerSection.heading}
              </h2>
              <p className="mt-2 text-[length:var(--ec-text-body)] text-[var(--ec-ink-muted)]">
                {page.offerSection.subheading}
              </p>

              <div className="mt-6">
                <CommerceRoot>
                  <TierSelector
                    tiers={page.offerSection.tiers}
                    allowSubscribe
                    subscribeDiscountPct={15}
                    defaultSubscribed
                    showUnitPrice
                    showCta
                    locale={locale}
                    currency={page.currency}
                    assurances={page.offerSection.assurances}
                    onAddToCart={handleAddToCart}
                  />
                </CommerceRoot>
              </div>

              {cartNotice && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-[var(--ec-radius-sm)] border border-[var(--ec-positive-fg)]/30 bg-[var(--ec-positive-bg)] px-4 py-3 text-[13px] font-semibold text-[var(--ec-positive-fg)]"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{cartNotice}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 9. 60-Day Risk-Reversal Guarantee */}
        <RiskReversal01 locale={locale} onCtaClick={scrollToOffer} />
      </main>

      <footer className="w-full border-t border-[var(--ec-border)] bg-[var(--ec-surface)] py-8 text-center">
        <p className="mx-auto max-w-3xl px-[var(--ec-pad-x)] text-[12px] text-[var(--ec-ink-subtle)]">
          {page.footerDisclaimer}
        </p>
      </footer>

      <StickyMobileCta01
        locale={locale}
        mode={stickyMode}
        onCtaClick={scrollToOffer}
      />
    </div>
    </CommerceScope>
  );
}

export default BrandShowdown01;

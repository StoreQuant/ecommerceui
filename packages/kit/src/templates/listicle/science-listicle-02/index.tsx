"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { formatMoney } from "../../../i18n/locales";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../../../primitives/button";
import { CommerceRoot } from "../../../primitives/commerce-root";
import { Rating } from "../../../primitives/rating";
import {
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarMedia,
  StickyBuyBarNote,
  StickyBuyBarTitle,
} from "../../../widgets/sticky-buy-bar";
import { TierSelector, type TierOption } from "../../../selectors/tier-selector";
import {
  SCIENCE_LISTICLE_02_DEMO,
  type ScienceListicle02Data,
  type ScienceListicleLocale,
} from "./demo";

export interface ScienceListicle02Props {
  locale?: ScienceListicleLocale;
  data?: ScienceListicle02Data;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

export function ScienceListicle02({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: ScienceListicle02Props) {
  const page = data ?? SCIENCE_LISTICLE_02_DEMO[locale] ?? SCIENCE_LISTICLE_02_DEMO.en;
  const defaultTier =
    page.offerBox.tiers.find((t) => t.defaultSelected) ?? page.offerBox.tiers[0]!;

  const [selectedTierId, setSelectedTierId] = React.useState(defaultTier.id);
  const [subscribed, setSubscribed] = React.useState(true);
  const [cartNotice, setCartNotice] = React.useState<string | null>(null);

  const activeTier =
    page.offerBox.tiers.find((t) => t.id === selectedTierId) ?? defaultTier;
  const discountFactor = subscribed ? 1 - page.offerBox.subscribeDiscountPct / 100 : 1;
  const activePriceCents = Math.round(activeTier.priceCents * discountFactor);
  const activeCompareCents =
    activeTier.compareAtCents && activeTier.compareAtCents > activePriceCents
      ? activeTier.compareAtCents
      : undefined;

  const sixBottlesTotalCents = React.useMemo(
    () => page.offerBox.replacedBottles.reduce((sum, item) => sum + item.monthlyCents, 0),
    [page.offerBox.replacedBottles],
  );

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleAddToCart = React.useCallback(
    ({ tier, finalPriceCents }: { tier: TierOption; finalPriceCents: number }) => {
      const formatted = formatMoney(finalPriceCents, locale, page.currency);
      setCartNotice(`${page.offerBox.addedToastPrefix}: ${tier.title} (${formatted})`);
    },
    [locale, page.currency, page.offerBox.addedToastPrefix],
  );

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Consumer Science Disclosure Strip */}
      <div className="w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface)] py-1.5 text-center">
        <p className="px-[var(--ec-pad-x)] font-[family-name:var(--ec-font-mono)] text-[11px] font-semibold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-subtle)]">
          {page.disclosureBar}
        </p>
      </div>

      {/* 2. Editorial Publication Masthead */}
      <header className="w-full border-b border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] py-4">
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] flex-col items-center justify-between gap-2 px-[var(--ec-pad-x)] text-center sm:flex-row sm:text-start">
          <div className="flex items-baseline gap-3">
            <span className="font-[family-name:var(--ec-font-display)] text-[20px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink)] md:text-[22px]">
              {page.masthead.publicationName}
            </span>
            <span className="hidden text-[12px] font-semibold text-[var(--ec-brand-ink)] sm:inline">
              {page.masthead.sectionTag}
            </span>
          </div>
          <span className="rounded-[var(--ec-radius-badge)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--ec-ink-muted)]">
            {page.masthead.readMeta}
          </span>
        </div>
      </header>

      <main>
        {/* 3. Two-Column Desktop Layout (65ch Reading Column + Sticky 320px Offer Rail) */}
        <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-10 px-[var(--ec-pad-x)] py-8 md:py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          {/* Left: Primary Editorial Column (65ch measure) */}
          <article className="min-w-0">
            <header className="max-w-[65ch]">
              <h1 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.article.headlineStart}
                <span className="text-[var(--ec-brand-ink)]">
                  {page.article.headlineHighlight}
                </span>
                {page.article.headlineEnd}
              </h1>

              <p className="mt-4 text-[length:var(--ec-text-lead)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.article.deck}
              </p>

              {/* Editorial Doctor / Editor Byline */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--ec-border)] py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={page.article.authorAvatarSrc}
                    alt={page.article.authorName}
                    className="aspect-square h-11 w-11 shrink-0 rounded-full border border-[var(--ec-border)] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-[var(--ec-ink)]">
                      {page.article.authorName}
                    </p>
                    <p className="text-[12px] text-[var(--ec-ink-muted)]">
                      {page.article.authorCredentials}
                    </p>
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[var(--ec-ink-subtle)]">
                  {page.article.updatedAndReadTime}
                </span>
              </div>
            </header>

            {/* Opening Wide Visual */}
            <figure className="mt-6 max-w-[65ch] overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
              <img
                src={page.article.heroImageSrc}
                alt={page.article.heroImageAlt}
                className="block aspect-[16/9] w-full object-cover"
              />
              <figcaption className="border-t border-[var(--ec-border)] bg-[var(--ec-surface-raised)] px-4 py-3 text-[12px] leading-relaxed text-[var(--ec-ink-muted)]">
                {page.article.heroImageCaption}
              </figcaption>
            </figure>

            {/* 5 Numbered Clinical Reasons (01 through 05) */}
            <ol className="mt-10 max-w-[65ch] space-y-12">
              {page.article.reasons.map((reason, idx) => (
                <React.Fragment key={reason.number}>
                  <li className="space-y-4">
                    <div className="flex items-baseline gap-3">
                      <span className="shrink-0 font-[family-name:var(--ec-font-mono)] text-[14px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                        {reason.number}
                      </span>
                      <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[1.2] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                        {reason.headline}
                      </h2>
                    </div>

                    <figure className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                      <img
                        src={reason.imageSrc}
                        alt={reason.imageAlt}
                        className={`block w-full object-cover ${
                          reason.imageRatio === "16/9" ? "aspect-[16/9]" : "aspect-[4/3]"
                        }`}
                      />
                      <figcaption className="border-t border-[var(--ec-border)] bg-[var(--ec-surface-raised)] px-4 py-2.5 text-[12px] text-[var(--ec-ink-muted)]">
                        {reason.imageCaption}
                      </figcaption>
                    </figure>

                    <div className="space-y-3.5">
                      {reason.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 28)}
                          className="text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink)]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* Sharp Clinical Callout Box */}
                    <div className="rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface)] p-5">
                      <h3 className="font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-ink)]">
                        {reason.calloutTitle}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                        {reason.calloutSummary}
                      </p>

                      {reason.bars && reason.bars.length > 0 && (
                        <div className="mt-4 space-y-3">
                          {reason.bars.map((bar) => (
                            <div key={bar.label}>
                              <div className="flex items-baseline justify-between gap-2 text-[13px]">
                                <span
                                  className={
                                    bar.highlight
                                      ? "font-bold text-[var(--ec-ink)]"
                                      : "font-medium text-[var(--ec-ink-muted)]"
                                  }
                                >
                                  {bar.label}
                                </span>
                                <span
                                  className={`shrink-0 font-[family-name:var(--ec-font-mono)] text-[13px] font-bold tabular-nums ${
                                    bar.highlight
                                      ? "text-[var(--ec-brand-ink)]"
                                      : "text-[var(--ec-ink-subtle)]"
                                  }`}
                                >
                                  {bar.valueLabel}
                                </span>
                              </div>
                              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--ec-border)]">
                                <div
                                  className={`h-full rounded-full ${
                                    bar.highlight
                                      ? "bg-[var(--ec-brand)]"
                                      : "bg-[var(--ec-ink-subtle)]"
                                  }`}
                                  style={{ width: `${bar.pct}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {reason.stats && reason.stats.length > 0 && (
                        <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {reason.stats.map((stat) => (
                            <div
                              key={stat.label}
                              className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-3.5"
                            >
                              <dd className="font-[family-name:var(--ec-font-display)] text-[26px] font-bold leading-none text-[var(--ec-brand-ink)] tabular-nums">
                                {stat.value}
                              </dd>
                              <dt className="mt-1.5 text-[12px] leading-snug text-[var(--ec-ink-muted)]">
                                {stat.label}
                              </dt>
                            </div>
                          ))}
                        </dl>
                      )}

                      {reason.checklist && reason.checklist.length > 0 && (
                        <ul className="mt-3.5 space-y-2">
                          {reason.checklist.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[13px] font-medium text-[var(--ec-ink)]"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>

                  {/* Inline Micro-CTA Immediately After Reason #3 */}
                  {idx === 2 && (
                    <li className="list-none">
                      <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--ec-radius-card)] border border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] p-5 sm:flex-row sm:items-center sm:p-6">
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold leading-snug text-[var(--ec-ink)]">
                            {page.article.midCta.headline}
                          </p>
                          <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                            {page.article.midCta.subheadline}
                          </p>
                        </div>
                        <a
                          href="#offer-box"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToOffer();
                          }}
                          className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] sm:w-auto"
                        >
                          <span>{page.article.midCta.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ol>
          </article>

          {/* Right: Sticky 320px Offer Summary Card */}
          <aside className="min-w-0 lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-selected-border)] bg-[var(--ec-surface-raised)] shadow-[var(--ec-shadow-md)]">
              <div className="bg-[var(--ec-brand)] px-4 py-2 text-center font-[family-name:var(--ec-font-mono)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-fg)]">
                {page.sidebar.badge}
              </div>

              <div className="p-5">
                <div className="overflow-hidden rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                  <img
                    src={page.sidebar.imageSrc}
                    alt={page.sidebar.imageAlt}
                    className="block aspect-[4/3] w-full object-cover"
                  />
                </div>

                <h2 className="mt-4 font-[family-name:var(--ec-font-display)] text-[18px] font-bold leading-snug text-[var(--ec-ink)]">
                  {page.sidebar.productName}
                </h2>

                <div className="mt-2">
                  <CommerceRoot>
                    <Rating
                      stars={page.sidebar.ratingScore}
                      count={page.sidebar.ratingCount}
                      size="sm"
                      label={page.sidebar.ratingSrLabel}
                    >
                      {page.sidebar.ratingScore.toFixed(1)}
                    </Rating>
                  </CommerceRoot>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span className="font-[family-name:var(--ec-font-display)] text-[22px] font-bold text-[var(--ec-price)] tabular-nums">
                    {formatMoney(page.sidebar.monthlyCents, locale, page.currency)}
                    {page.sidebar.perMonthSuffix}
                  </span>
                  <span className="text-[13px] text-[var(--ec-compare-at)] line-through tabular-nums">
                    {formatMoney(page.sidebar.sixBottleCents, locale, page.currency)}
                    {page.sidebar.perMonthSuffix}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] font-semibold text-[var(--ec-positive-fg)]">
                  {page.sidebar.savingsNote}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--ec-border)] pt-4 text-[13px] text-[var(--ec-ink-muted)]">
                  {page.sidebar.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#offer-box"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToOffer();
                  }}
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-3 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
                >
                  <span>{page.sidebar.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[var(--ec-ink-muted)]">
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]"
                    aria-hidden="true"
                  />
                  <span>{page.sidebar.guaranteeMicro}</span>
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* 4. Full End-of-Article Offer Box with Canonical TierSelector (surface) */}
        <section
          id="offer-box"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: 4:5 Product Showcase + 6-Bottle Consolidation Ledger */}
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                <img
                  src={page.offerBox.productImageSrc}
                  alt={page.offerBox.productImageAlt}
                  className="block aspect-[4/5] w-full object-cover"
                />
              </div>

              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                <div className="border-b border-[var(--ec-border)] bg-[var(--ec-surface)] px-4 py-3">
                  <h3 className="font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-ink)]">
                    {page.offerBox.replacesTitle}
                  </h3>
                </div>
                <dl className="divide-y divide-[var(--ec-border)] px-4 text-[13px]">
                  {page.offerBox.replacedBottles.map((bottle) => (
                    <div
                      key={bottle.name}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <dt className="text-[var(--ec-ink-muted)]">{bottle.name}</dt>
                      <dd className="shrink-0 font-[family-name:var(--ec-font-mono)] text-[var(--ec-compare-at)] line-through tabular-nums">
                        {formatMoney(bottle.monthlyCents, locale, page.currency)}
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-3 py-3 font-semibold">
                    <dt className="text-[var(--ec-ink)]">
                      {page.offerBox.sixBottlesTotalLabel}
                    </dt>
                    <dd className="font-[family-name:var(--ec-font-mono)] text-[var(--ec-compare-at)] line-through tabular-nums">
                      {formatMoney(sixBottlesTotalCents, locale, page.currency)}
                      {page.offerBox.perMonthSuffix}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-3 font-bold">
                    <dt className="text-[var(--ec-brand-ink)]">
                      {page.offerBox.kovaTotalLabel}
                    </dt>
                    <dd className="font-[family-name:var(--ec-font-mono)] text-[15px] text-[var(--ec-brand-ink)] tabular-nums">
                      {formatMoney(page.sidebar.monthlyCents, locale, page.currency)}
                      {page.offerBox.perMonthSuffix}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right: Canonical TierSelector Offer Column */}
            <div className="min-w-0 lg:col-span-7">
              <CommerceRoot>
                <Rating
                  stars={page.offerBox.ratingScore}
                  count={page.offerBox.ratingCount}
                  label={page.offerBox.ratingSrLabel}
                >
                  {page.offerBox.ratingScore.toFixed(1)}
                </Rating>
              </CommerceRoot>

              <h2 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.offerBox.headline}
              </h2>

              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.offerBox.subheadline}
              </p>

              <div className="mt-6">
                <CommerceRoot>
                  <TierSelector
                    tiers={page.offerBox.tiers}
                    value={selectedTierId}
                    onValueChange={setSelectedTierId}
                    allowSubscribe
                    subscribeDiscountPct={page.offerBox.subscribeDiscountPct}
                    subscribed={subscribed}
                    onSubscribedChange={setSubscribed}
                    showUnitPrice
                    showCta
                    assurances={page.offerBox.assurances}
                    locale={locale}
                    currency={page.currency}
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

        {/* 5. 90-Day Guarantee Band (bg) */}
        <section id="guarantee" className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] p-6 md:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <div className="flex flex-col items-center justify-center rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-5 py-7 text-center">
                    <ShieldCheck
                      className="h-6 w-6 text-[var(--ec-brand-ink)]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="mt-2 font-[family-name:var(--ec-font-display)] text-[44px] font-bold leading-none text-[var(--ec-ink)] tabular-nums">
                      {page.guarantee.sealNumber}
                    </span>
                    <span className="mt-1.5 font-[family-name:var(--ec-font-mono)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-muted)]">
                      {page.guarantee.sealUnit}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-9">
                  <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                    {page.guarantee.headline}
                  </h2>
                  <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                    {page.guarantee.body}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {page.guarantee.steps.map((step) => (
                      <div
                        key={step.num}
                        className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-4"
                      >
                        <span className="font-[family-name:var(--ec-font-mono)] text-[11px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                          {step.num}
                        </span>
                        <h3 className="mt-1 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ec-ink-muted)]">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
                    <a
                      href="#offer-box"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToOffer();
                      }}
                      className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-7 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] sm:w-auto"
                    >
                      {page.guarantee.ctaLabel}
                    </a>
                    <p className="text-[13px] font-medium text-[var(--ec-ink-muted)]">
                      {page.guarantee.supportLine}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Compliance Footer */}
      <footer className="w-full border-t border-[var(--ec-border)] bg-[var(--ec-surface)] py-10 text-center">
        <div className="mx-auto max-w-3xl space-y-2.5 px-[var(--ec-pad-x)]">
          <p className="text-[12px] leading-relaxed text-[var(--ec-ink-subtle)]">
            {page.footerDisclaimer}
          </p>
          <p className="text-[12px] font-semibold text-[var(--ec-ink-muted)]">
            {page.footerCopyright}
          </p>
        </div>
      </footer>

      {/* 7. Canonical Live-Synced StickyBuyBar */}
      <CommerceRoot>
        <StickyBuyBar
          position={stickyMode === "fixed" ? "fixed" : "sticky"}
          open={stickyMode === "inline" ? true : undefined}
          after={520}
          standDownFor="#offer-box"
          aria-label={page.stickyBar.productName}
        >
          <StickyBuyBarMedia>
            <img src="/placeholders/square-1x1.svg" alt="" />
          </StickyBuyBarMedia>
          <StickyBuyBarContent>
            <StickyBuyBarTitle>{page.stickyBar.productName}</StickyBuyBarTitle>
            <StickyBuyBarDescription>{activeTier.title}</StickyBuyBarDescription>
          </StickyBuyBarContent>
          <StickyBuyBarActions>
            <Button size="md" onClick={scrollToOffer}>
              <ButtonText>{page.stickyBar.ctaLabel}</ButtonText>
              <ButtonPrice
                compare={
                  activeCompareCents
                    ? formatMoney(activeCompareCents, locale, page.currency)
                    : undefined
                }
              >
                {formatMoney(activePriceCents, locale, page.currency)}
              </ButtonPrice>
              <ButtonIcon position="end">
                <ArrowRight className="h-4 w-4" />
              </ButtonIcon>
            </Button>
            <StickyBuyBarNote>{page.stickyBar.note}</StickyBuyBarNote>
          </StickyBuyBarActions>
        </StickyBuyBar>
      </CommerceRoot>
    </div>
    </CommerceScope>
  );
}

export default ScienceListicle02;

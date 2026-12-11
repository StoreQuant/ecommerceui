"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { Calculator, Clock, Minus, Plus, Star } from "lucide-react";
import {
  computeSavingsPercent,
  formatMoney,
  interpolate,
} from "../../../i18n/locales";
import { Button, ButtonPrice, ButtonText } from "../../../primitives/button";
import { CommerceRoot } from "../../../primitives/commerce-root";
import {
  Countdown,
  CountdownExpired,
  CountdownLabel,
  CountdownTime,
} from "../../../primitives/countdown";
import {
  VariantSwatch,
  VariantSwatchDescription,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
  VariantSwatchValue,
} from "../../../primitives/variant-swatch";
import { PackSizeGrid, type PackGridOption } from "../../../selectors/pack-size-grid";
import {
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarMedia,
  StickyBuyBarNote,
  StickyBuyBarTitle,
} from "../../../widgets/sticky-buy-bar";
import { PromoBar01 } from "../../../sections/announcement/promo-bar-01";
import { RiskReversal01 } from "../../../sections/guarantee/risk-reversal-01";
import {
  COFFEE_RITUAL_LISTICLE_DEMO,
  type CoffeeListicleLocale,
  type CoffeeRitualListicleData,
} from "./demo";

export interface CoffeeRitualListicle03Props {
  locale?: CoffeeListicleLocale;
  data?: CoffeeRitualListicleData;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

const MIN_CUPS_PER_WEEK = 3;
const MAX_CUPS_PER_WEEK = 21;

export function CoffeeRitualListicle03({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: CoffeeRitualListicle03Props) {
  const page =
    data ?? COFFEE_RITUAL_LISTICLE_DEMO[locale] ?? COFFEE_RITUAL_LISTICLE_DEMO.en;

  const defaultPackId =
    page.offer.packs.find((p) => p.defaultSelected)?.id ??
    page.offer.packs[0]?.id ??
    "pack-3";
  const defaultFlavorId = page.offer.flavors[0]?.id ?? "original";

  const [cupsPerWeek, setCupsPerWeek] = React.useState<number>(7);
  const [selectedFlavorId, setSelectedFlavorId] = React.useState<string>(defaultFlavorId);
  const [selectedPackId, setSelectedPackId] = React.useState<string>(defaultPackId);
  const [addedFeedback, setAddedFeedback] = React.useState<boolean>(false);

  React.useEffect(() => {
    setSelectedPackId(defaultPackId);
    setSelectedFlavorId(defaultFlavorId);
  }, [defaultFlavorId, defaultPackId, locale]);

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Calculator math (integer cents, Intl.NumberFormat output)
  const monthlyCups = Math.round((cupsPerWeek * 52) / 12);
  const monthlyCafeCents = monthlyCups * page.calculator.cafeCupCents;
  const monthlyMiroCents = monthlyCups * page.calculator.miroCupCents;
  const annualSavingsCents = Math.max(
    0,
    cupsPerWeek * 52 * (page.calculator.cafeCupCents - page.calculator.miroCupCents),
  );
  const hoursSavedPerYear = Math.round((cupsPerWeek * 52 * 11) / 60);

  const activeFlavor =
    page.offer.flavors.find((f) => f.id === selectedFlavorId) ??
    page.offer.flavors[0]!;
  const activePack =
    page.offer.packs.find((p) => p.id === selectedPackId) ??
    page.offer.packs[0]!;
  const activeSavePct = computeSavingsPercent(
    activePack.priceCents,
    activePack.compareAtCents,
  );

  const packGridOptions = React.useMemo<PackGridOption[]>(
    () =>
      page.offer.packs.map((pack) => ({
        id: pack.id,
        title: pack.title,
        subtitle: pack.subtitle,
        quantity: pack.quantity,
        unitLabel: pack.unitLabel,
        priceCents: pack.priceCents,
        compareAtCents: pack.compareAtCents,
        badge: pack.badge,
        perks: pack.perks,
        defaultSelected: pack.defaultSelected,
        media: (
          <img
            src="/placeholders/square-1x1.svg"
            alt={`${page.offer.productName} — ${pack.title}`}
            className="h-full w-full object-cover"
          />
        ),
      })),
    [page.offer.packs, page.offer.productName],
  );

  const saveWord =
    locale === "pt-BR" ? "Economize" : locale === "es" ? "Ahorra" : "Save";

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Slim Seasonal Countdown Strip */}
      <PromoBar01 locale={locale} data={page.promo} onCtaClick={scrollToOffer} />

      <main>
        {/* 2. Editorial Listicle Hero & 7-Reason Reading Column (bg) */}
        <article className="mx-auto w-full max-w-[880px] px-[var(--ec-pad-x)] pt-10 pb-14 md:pt-14 md:pb-20">
          <header>
            <h1 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-hero)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-hero,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
              {page.headlineStart}
              <em className="not-italic text-[var(--ec-brand-ink)]">
                {page.headlineHighlight}
              </em>
              {page.headlineEnd}
            </h1>

            {/* Author Byline with square-1x1.svg */}
            <div className="mt-5 flex items-center gap-3">
              <img
                src={page.authorAvatarSrc}
                alt={page.authorName}
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full border border-[var(--ec-border)] bg-[var(--ec-surface)] object-cover"
              />
              <div className="min-w-0 leading-snug">
                <p className="text-[13px] font-bold text-[var(--ec-ink)]">
                  {page.bylineLead} {page.authorName}{" "}
                  <span className="font-medium text-[var(--ec-ink-muted)]">
                    &middot; {page.authorRole}
                  </span>
                </p>
                <p className="text-[12px] text-[var(--ec-ink-subtle)]">
                  {page.updatedLabel} &middot; {page.readTimeLabel}
                </p>
              </div>
            </div>

            {/* Tight 2-Line Editorial Summary Lead */}
            <p className="mt-5 text-[15px] leading-[1.65] text-[var(--ec-ink-muted)] sm:text-[16px]">
              <strong className="font-bold text-[var(--ec-ink)]">
                {page.summaryLabel}
              </strong>{" "}
              {page.summaryText}
            </p>
          </header>

          {/* 3. Interactive Monthly Coffee Spend Savings Calculator */}
          <section
            id="savings-calculator"
            aria-label={page.calculator.title}
            className="mt-8 rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface)] p-5 shadow-[var(--ec-shadow-sm)] sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)]">
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {interpolate(page.calculator.perCupBadgeTemplate, {
                      price: formatMoney(
                        page.calculator.miroCupCents,
                        locale,
                        page.currency,
                      ),
                    })}
                  </span>
                </div>
                <h2 className="mt-1 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h3)] font-bold leading-snug text-[var(--ec-ink)]">
                  {page.calculator.title}
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                  {page.calculator.subtitle}
                </p>
              </div>
            </div>

            {/* Slider + Accessible Stepper Controls */}
            <div className="mt-5 rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="ec-cups-slider"
                  className="text-[13px] font-bold text-[var(--ec-ink)]"
                >
                  {page.calculator.cupsLabel}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease weekly cups"
                    disabled={cupsPerWeek <= MIN_CUPS_PER_WEEK}
                    onClick={() =>
                      setCupsPerWeek((c) => Math.max(MIN_CUPS_PER_WEEK, c - 1))
                    }
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--ec-radius-sm)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface)] text-[var(--ec-ink)] transition-colors hover:bg-[var(--ec-bg)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <output
                    htmlFor="ec-cups-slider"
                    className="min-w-[104px] text-center font-[family-name:var(--ec-font-display)] text-[16px] font-bold text-[var(--ec-ink)] tabular-nums"
                  >
                    {cupsPerWeek} {page.calculator.cupsUnit}
                  </output>
                  <button
                    type="button"
                    aria-label="Increase weekly cups"
                    disabled={cupsPerWeek >= MAX_CUPS_PER_WEEK}
                    onClick={() =>
                      setCupsPerWeek((c) => Math.min(MAX_CUPS_PER_WEEK, c + 1))
                    }
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--ec-radius-sm)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface)] text-[var(--ec-ink)] transition-colors hover:bg-[var(--ec-bg)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <input
                id="ec-cups-slider"
                type="range"
                min={MIN_CUPS_PER_WEEK}
                max={MAX_CUPS_PER_WEEK}
                step={1}
                value={cupsPerWeek}
                onChange={(e) => setCupsPerWeek(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer accent-[var(--ec-brand)]"
              />
              <div className="mt-1.5 flex justify-between font-[family-name:var(--ec-font-mono)] text-[11px] text-[var(--ec-ink-subtle)] tabular-nums">
                <span>{MIN_CUPS_PER_WEEK}</span>
                <span>7</span>
                <span>14</span>
                <span>{MAX_CUPS_PER_WEEK}</span>
              </div>
            </div>

            {/* Live Localized Readout Grid */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-4">
                <p className="text-[12px] font-semibold text-[var(--ec-ink-muted)]">
                  {page.calculator.cafeMonthlyLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--ec-font-display)] text-[22px] font-bold text-[var(--ec-compare-at)] line-through tabular-nums">
                  {formatMoney(monthlyCafeCents, locale, page.currency)}
                </p>
              </div>

              <div className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-4">
                <p className="text-[12px] font-semibold text-[var(--ec-ink-muted)]">
                  {page.calculator.miroMonthlyLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--ec-font-display)] text-[22px] font-bold text-[var(--ec-ink)] tabular-nums">
                  {formatMoney(monthlyMiroCents, locale, page.currency)}
                </p>
              </div>

              <div className="rounded-[var(--ec-radius-sm)] border-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] p-4">
                <p className="text-[12px] font-bold text-[var(--ec-brand-ink)]">
                  {page.calculator.annualSavingsLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--ec-font-display)] text-[26px] font-bold leading-tight text-[var(--ec-brand-ink)] tabular-nums">
                  {formatMoney(annualSavingsCents, locale, page.currency)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ec-ink-muted)]">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]" aria-hidden="true" />
                <span>
                  {interpolate(page.calculator.hoursSavedTemplate, {
                    hours: hoursSavedPerYear,
                  })}
                </span>
              </p>

              <a
                href="#offer-box"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToOffer();
                }}
                className="ec-btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
              >
                {page.calculator.ctaLabel} &rarr;
              </a>
            </div>
          </section>

          {/* 4. 7 Numbered Editorial Proof Rows (square-1x1.svg + landscape-4x3.svg) */}
          <ol className="mt-10 space-y-12 md:mt-12 md:space-y-14">
            {page.reasons.map((reason, idx) => {
              const aspectClass =
                reason.mediaRatio === "landscape"
                  ? "aspect-[4/3]"
                  : "aspect-square";
              return (
                <React.Fragment key={reason.number}>
                  <li className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-9">
                    <div className="min-w-0 md:col-span-5">
                      <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                        <img
                          src={reason.imageSrc}
                          alt={reason.imageAlt}
                          className={`block ${aspectClass} w-full object-cover`}
                        />
                        <div className="bg-[var(--ec-brand)] px-4 py-2.5 text-center font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-brand-fg)]">
                          {reason.captionLabel}
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0 md:col-span-7">
                      <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[1.18] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                        <span className="text-[var(--ec-brand-ink)] tabular-nums">
                          {reason.number}.{" "}
                        </span>
                        {reason.headline}
                      </h2>

                      <p className="mt-3 text-[15px] leading-[1.65] text-[var(--ec-ink-muted)] sm:text-[16px]">
                        {reason.body}
                      </p>

                      <div className="mt-4">
                        <a
                          href="#offer-box"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToOffer();
                          }}
                          className="ec-link-cta inline-flex items-center gap-1.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-brand-ink)] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
                        >
                          <span>{reason.ctaLinkLabel}</span>
                          <span aria-hidden="true">&rarr;</span>
                        </a>
                      </div>
                    </div>
                  </li>

                  {/* Mid-Article Interstitial CTA #1 after Reason 3 */}
                  {idx === 2 && (
                    <li className="list-none">
                      <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-5 sm:flex-row sm:items-center sm:p-6">
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold leading-snug text-[var(--ec-ink)]">
                            {page.midCtaOne.headline}
                          </p>
                          <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                            {page.midCtaOne.sub}
                          </p>
                        </div>
                        <a
                          href="#offer-box"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToOffer();
                          }}
                          className="ec-btn inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
                        >
                          {page.midCtaOne.ctaLabel}
                        </a>
                      </div>
                    </li>
                  )}

                  {/* Mid-Article Interstitial CTA #2 after Reason 5 */}
                  {idx === 4 && (
                    <li className="list-none">
                      <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-5 sm:flex-row sm:items-center sm:p-6">
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold leading-snug text-[var(--ec-ink)]">
                            {page.midCtaTwo.headline}
                          </p>
                          <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                            {page.midCtaTwo.sub}
                          </p>
                        </div>
                        <a
                          href="#offer-box"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToOffer();
                          }}
                          className="ec-btn inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
                        >
                          {page.midCtaTwo.ctaLabel}
                        </a>
                      </div>
                    </li>
                  )}
                </React.Fragment>
              );
            })}
          </ol>
        </article>

        {/* 5. PackSizeGrid Offer Box + Flavor Selector (surface) */}
        <section
          id="offer-box"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--ec-ink-muted)]">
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
                <span>{page.offer.ratingLabel}</span>
              </div>
              <h2 className="mt-2 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.offer.headline}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ec-ink-muted)]">
                {page.offer.subheadline}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Ratio-Locked 4:5 Bottle Frame */}
              <div className="min-w-0 lg:col-span-5">
                <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                  <img
                    src="/placeholders/portrait-4x5.svg"
                    alt={`${page.offer.productName} — ${activeFlavor.name}`}
                    className="block aspect-[4/5] w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--ec-border)] px-4 py-3 text-[12px]">
                    <span className="font-bold text-[var(--ec-ink)]">
                      {activeFlavor.name}
                    </span>
                    <span className="text-[var(--ec-ink-muted)]">
                      {page.offer.galleryCaption}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Flavor VariantSwatch + 3-Pack PackSizeGrid + Live Countdown */}
              <div className="min-w-0 lg:col-span-7">
                <CommerceRoot className="space-y-6 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5 shadow-[var(--ec-shadow-sm)] sm:p-6">
                  {/* Flavor Selector */}
                  <VariantSwatch
                    variant="outline"
                    shape="pill"
                    size="sm"
                    value={selectedFlavorId}
                    onValueChange={setSelectedFlavorId}
                  >
                    <VariantSwatchLabel>
                      {page.offer.flavorLabel}: <VariantSwatchValue />
                    </VariantSwatchLabel>
                    <VariantSwatchList>
                      {page.offer.flavors.map((flavor) => (
                        <VariantSwatchItem
                          key={flavor.id}
                          value={flavor.id}
                          label={flavor.name}
                        >
                          {flavor.name}
                        </VariantSwatchItem>
                      ))}
                    </VariantSwatchList>
                    <VariantSwatchDescription>
                      {activeFlavor.note}
                    </VariantSwatchDescription>
                  </VariantSwatch>

                  {/* 1-Bottle / 3-Bottle / 6-Bottle Visual PackSizeGrid */}
                  <PackSizeGrid
                    options={packGridOptions}
                    columns={3}
                    value={selectedPackId}
                    onValueChange={setSelectedPackId}
                    showCta
                    locale={locale}
                    currency={page.currency}
                    copy={{
                      addToCart: addedFeedback
                        ? page.offer.addedLabel
                        : page.offer.addToCartLabel,
                    }}
                    onAddToCart={() => {
                      setAddedFeedback(true);
                      window.setTimeout(() => setAddedFeedback(false), 1800);
                    }}
                  />

                  {/* Live Batch Reservation Countdown */}
                  <div className="flex flex-col items-center gap-1.5 border-t border-[var(--ec-border)] pt-4 text-center">
                    <Countdown duration={5400} layout="inline" tone="urgency">
                      <CountdownLabel>{page.offer.countdownLabel}</CountdownLabel>
                      <CountdownTime units={["hours", "minutes", "seconds"]} />
                      <CountdownExpired>
                        {page.offer.countdownExpired}
                      </CountdownExpired>
                    </Countdown>
                    <p className="text-[12px] text-[var(--ec-ink-muted)]">
                      {page.offer.dispatchNote}
                    </p>
                  </div>
                </CommerceRoot>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 30-Day Taste Guarantee (bg) */}
        <RiskReversal01
          locale={locale}
          data={page.guarantee}
          onCtaClick={scrollToOffer}
        />
      </main>

      {/* 7. Compliance Footer (surface) */}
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

      {/* 8. Live-Synced StickyBuyBar */}
      <CommerceRoot>
        <StickyBuyBar
          position={stickyMode === "fixed" ? "fixed" : "sticky"}
          open={stickyMode === "inline" ? true : undefined}
          standDownFor="#offer-box"
          after={260}
          aria-label={page.sticky.ariaLabel}
        >
          <StickyBuyBarMedia>
            <img
              src="/placeholders/square-1x1.svg"
              alt=""
              className="h-full w-full object-cover"
            />
          </StickyBuyBarMedia>
          <StickyBuyBarContent>
            <StickyBuyBarTitle>
              {page.offer.productName} &middot; {activeFlavor.name}
            </StickyBuyBarTitle>
            <StickyBuyBarDescription>
              {activePack.title} ({activePack.subtitle})
              {activeSavePct > 0 ? ` · ${saveWord} ${activeSavePct}%` : ""}
            </StickyBuyBarDescription>
          </StickyBuyBarContent>
          <StickyBuyBarActions>
            <Button type="button" size="lg" block onClick={scrollToOffer}>
              <ButtonText>{page.sticky.ctaLabel}</ButtonText>
              <ButtonPrice
                compare={
                  activePack.compareAtCents
                    ? formatMoney(
                        activePack.compareAtCents,
                        locale,
                        page.currency,
                      )
                    : undefined
                }
              >
                {formatMoney(activePack.priceCents, locale, page.currency)}
              </ButtonPrice>
            </Button>
            <StickyBuyBarNote>{page.sticky.note}</StickyBuyBarNote>
          </StickyBuyBarActions>
        </StickyBuyBar>
      </CommerceRoot>
    </div>
    </CommerceScope>
  );
}

export default CoffeeRitualListicle03;

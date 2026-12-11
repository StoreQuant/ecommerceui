"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { formatMoney } from "../../../i18n/locales";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../primitives/accordion";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../../../primitives/button";
import { CommerceRoot } from "../../../primitives/commerce-root";
import { Rating } from "../../../primitives/rating";
import {
  VariantSwatch,
  VariantSwatchDescription,
  VariantSwatchItem,
  VariantSwatchLabel,
  VariantSwatchList,
  VariantSwatchValue,
} from "../../../primitives/variant-swatch";
import { GiftRewards, type GiftReward } from "../../../widgets/gift-rewards";
import {
  RewardProgress,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressNote,
  RewardProgressStep,
} from "../../../primitives/reward-progress";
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
  STARTER_KIT_OFFER_01_DEMO,
  type StarterKitLocale,
  type StarterKitOffer01Data,
} from "./demo";

export interface StarterKitOffer01Props {
  locale?: StarterKitLocale;
  data?: StarterKitOffer01Data;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

export function StarterKitOffer01({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: StarterKitOffer01Props) {
  const page = data ?? STARTER_KIT_OFFER_01_DEMO[locale] ?? STARTER_KIT_OFFER_01_DEMO.en;
  const defaultTier =
    page.hero.tiers.find((t) => t.defaultSelected) ?? page.hero.tiers[0]!;

  const [activeSlideIdx, setActiveSlideIdx] = React.useState(0);
  const [selectedFlavorId, setSelectedFlavorId] = React.useState(
    page.hero.flavors[0]?.id ?? "vanilla-bean",
  );
  const [selectedTierId, setSelectedTierId] = React.useState(defaultTier.id);
  const [subscribed, setSubscribed] = React.useState(true);
  const [cartNotice, setCartNotice] = React.useState<string | null>(null);

  const activeSlide = page.hero.gallery[activeSlideIdx] ?? page.hero.gallery[0]!;
  const activeFlavor =
    page.hero.flavors.find((f) => f.id === selectedFlavorId) ?? page.hero.flavors[0]!;
  const activeTier =
    page.hero.tiers.find((t) => t.id === selectedTierId) ?? defaultTier;

  const bagCount = activeTier.quantity;
  const discountFactor = subscribed ? 1 - page.hero.subscribeDiscountPct / 100 : 1;
  const activePriceCents = Math.round(activeTier.priceCents * discountFactor);
  const activeCompareCents =
    activeTier.compareAtCents && activeTier.compareAtCents > activePriceCents
      ? activeTier.compareAtCents
      : undefined;

  const unlockedGiftsCount = page.hero.gifts.filter((g) => bagCount >= g.minBags).length;

  const computedGifts = React.useMemo<GiftReward[]>(
    () =>
      page.hero.gifts.map((gift) => {
        const unlocked = bagCount >= gift.minBags;
        return {
          key: gift.key,
          label: gift.label,
          description: gift.description,
          value: `${formatMoney(gift.valueCents, locale, page.currency)} ${page.hero.valueSuffix}`,
          status: unlocked ? gift.unlockedStatus : gift.lockedStatus,
          unlocked,
          eligibility: unlocked ? gift.unlockedEligibility : gift.lockedEligibility,
          valueNote: unlocked ? gift.valueNoteUnlocked : gift.valueNoteLocked,
          media: (
            <img
              src={gift.imageSrc}
              alt={gift.imageAlt}
              className="aspect-square h-full w-full object-cover"
            />
          ),
        };
      }),
    [bagCount, locale, page.currency, page.hero.gifts, page.hero.valueSuffix],
  );

  const totalRetailValueCents = React.useMemo(
    () => page.whatsInside.items.reduce((sum, item) => sum + item.retailCents, 0),
    [page.whatsInside.items],
  );

  const starterSinglePriceCents = Math.round(
    (page.hero.tiers[0]?.priceCents ?? 4995) * discountFactor,
  );

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleAddToCart = React.useCallback(
    ({ tier, finalPriceCents }: { tier: TierOption; finalPriceCents: number }) => {
      const formatted = formatMoney(finalPriceCents, locale, page.currency);
      setCartNotice(
        `${page.hero.addedToastPrefix}: ${tier.title} · ${activeFlavor.name} (${formatted})`,
      );
    },
    [activeFlavor.name, locale, page.currency, page.hero.addedToastPrefix],
  );

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Urgent Bundle Top Banner */}
      <div
        role="region"
        aria-label={page.banner.tag}
        className="ec-band-dark w-full bg-[var(--ec-dark-surface)] text-[var(--ec-on-dark)]"
      >
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-[var(--ec-pad-x)] py-2.5 text-center text-[12px] leading-snug">
          <span className="font-[family-name:var(--ec-font-mono)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-on-dark)]">
            {page.banner.tag}
          </span>
          <span aria-hidden="true" className="opacity-40">
            &middot;
          </span>
          <p className="font-medium text-[var(--ec-dark-muted)]">{page.banner.message}</p>
          <a
            href="#offer-box"
            onClick={(e) => {
              e.preventDefault();
              scrollToOffer();
            }}
            className="hidden font-semibold text-[var(--ec-on-dark)] underline underline-offset-4 hover:opacity-85 sm:inline"
          >
            {page.banner.ctaLabel} &rarr;
          </a>
        </div>
      </div>

      {/* 2. Clean Storefront Header */}
      <header className="w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] items-center justify-between gap-3 px-[var(--ec-pad-x)] py-3">
          <a
            href="#offer-box"
            onClick={(e) => {
              e.preventDefault();
              scrollToOffer();
            }}
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--ec-radius-sm)] bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
            >
              <svg width="16" height="16" viewBox="82 82 92 92" fill="none">
                <path
                  d="M154.1,128h-24.7l17.8,17.8c-4.8,5.1-11.6,8.4-19.1,8.4-14.4,0-26.1-11.7-26.1-26.1h27.5l-19.1-19.1c4.7-4.3,10.9-7,17.8-7,14.4,0,26.1,11.7,26.1,26.1h19.1c0-25-20.2-45.2-45.2-45.2s-45.2,20.2-45.2,45.2,20.2,45.2,45.2,45.2,35.7-12.1,42.2-29.1l-16.1-16.1Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="block truncate font-[family-name:var(--ec-font-display)] text-[15px] font-bold leading-tight text-[var(--ec-ink)]">
                {page.brandName}
              </span>
              <span className="hidden truncate text-[11px] font-medium text-[var(--ec-ink-subtle)] sm:block">
                {page.brandTagline}
              </span>
            </div>
          </a>

          <nav aria-label="Page sections" className="hidden items-center gap-6 md:flex">
            {page.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-semibold text-[var(--ec-ink-muted)] transition-colors hover:text-[var(--ec-ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#offer-box"
            onClick={(e) => {
              e.preventDefault();
              scrollToOffer();
            }}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-4 py-2 font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
          >
            {page.navCtaLabel}
          </a>
        </div>
      </header>

      <main>
        {/* 3. Compact Starter Kit Hero Split (bg) */}
        <section
          id="offer-box"
          className="ec-band w-full bg-[var(--ec-bg)] py-8 md:py-14"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: Full Starter Kit 4:3 Bundle Showcase + 4 Thumbnails */}
            <div className="min-w-0 lg:sticky lg:top-6 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="block aspect-[4/3] w-full object-cover"
                />
              </div>

              <p className="mt-2.5 text-[12px] text-[var(--ec-ink-muted)]">
                <span className="font-semibold text-[var(--ec-ink)]">
                  {activeSlide.label}:
                </span>{" "}
                {activeSlide.caption}
              </p>

              <div
                className="mt-3 grid grid-cols-4 gap-2.5"
                role="tablist"
                aria-label="Starter kit views"
              >
                {page.hero.gallery.map((slide, idx) => {
                  const isActive = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[var(--ec-radius-sm)] border bg-[var(--ec-surface-raised)] text-start transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
                        isActive
                          ? "border-2 border-[var(--ec-selected-border)]"
                          : "border-[var(--ec-border)] hover:border-[var(--ec-border-strong)]"
                      }`}
                    >
                      <img
                        src={slide.thumbSrc}
                        alt=""
                        aria-hidden="true"
                        className="block aspect-square w-full object-cover"
                      />
                      <span
                        className={`block w-full truncate border-t border-[var(--ec-border)] px-1.5 py-1.5 text-center text-[11px] font-semibold ${
                          isActive ? "text-[var(--ec-ink)]" : "text-[var(--ec-ink-muted)]"
                        }`}
                      >
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Flavor Swatch + Gift Milestone Bar + GiftRewards + TierSelector */}
            <div className="min-w-0 lg:col-span-6">
              <CommerceRoot>
                <Rating
                  stars={page.hero.ratingScore}
                  count={page.hero.ratingCount}
                  label={page.hero.ratingSrLabel}
                >
                  {page.hero.ratingScore.toFixed(1)}
                </Rating>
              </CommerceRoot>

              <h1 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.hero.headline}
              </h1>

              <p className="mt-2.5 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.hero.subheadline}
              </p>

              {/* Step 1: Interactive Flavor Swatch Selector */}
              <div className="mt-5">
                <CommerceRoot>
                  <VariantSwatch
                    variant="outline"
                    size="sm"
                    value={selectedFlavorId}
                    onValueChange={setSelectedFlavorId}
                  >
                    <VariantSwatchLabel>
                      {page.hero.flavorLabel}: <VariantSwatchValue />
                    </VariantSwatchLabel>
                    <VariantSwatchList columns={2}>
                      {page.hero.flavors.map((flavor) => (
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
                      {(val) =>
                        page.hero.flavors.find((f) => f.id === val)?.tastingNote ??
                        activeFlavor.tastingNote
                      }
                    </VariantSwatchDescription>
                  </VariantSwatch>
                </CommerceRoot>
              </div>

              {/* Step 2: Live Milestone Progress + Interactive GiftRewards Stack */}
              <div className="mt-5 space-y-3 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-4">
                <CommerceRoot>
                  <RewardProgress
                    layout="meter"
                    value={bagCount}
                    stops={[1, 2, 3]}
                    aria-label={page.hero.milestoneAriaLabel}
                    completeLabel={page.hero.milestoneCompleteLabel}
                    upcomingLabel={page.hero.milestoneUpcomingLabel}
                  >
                    {page.hero.gifts.map((gift) => {
                      const status =
                        bagCount > gift.minBags
                          ? "complete"
                          : bagCount === gift.minBags
                            ? "current"
                            : "upcoming";
                      return (
                        <RewardProgressStep key={gift.key} status={status}>
                          <RewardProgressLabel>{gift.shortMilestone}</RewardProgressLabel>
                          <RewardProgressMarker />
                          <RewardProgressNote>{gift.label}</RewardProgressNote>
                        </RewardProgressStep>
                      );
                    })}
                  </RewardProgress>

                  <div className="mt-3">
                    <GiftRewards
                      gifts={computedGifts}
                      hint={
                        unlockedGiftsCount === page.hero.gifts.length
                          ? page.hero.giftHintAllUnlocked
                          : page.hero.giftHintPartialPrefix
                      }
                      eyebrow={page.hero.giftEyebrow}
                      dismissLabel={page.hero.giftDismissLabel}
                      closeLabel={page.hero.giftCloseLabel}
                      detailsLabel={page.hero.giftDetailsLabel}
                    />
                  </div>
                </CommerceRoot>
              </div>

              {/* Step 3: Canonical TierSelector */}
              <div className="mt-5">
                <CommerceRoot>
                  <TierSelector
                    tiers={page.hero.tiers}
                    value={selectedTierId}
                    onValueChange={setSelectedTierId}
                    allowSubscribe
                    subscribeDiscountPct={page.hero.subscribeDiscountPct}
                    subscribed={subscribed}
                    onSubscribedChange={setSubscribed}
                    showUnitPrice
                    showCta
                    assurances={page.hero.assurances}
                    locale={locale}
                    currency={page.currency}
                    onAddToCart={handleAddToCart}
                  />
                </CommerceRoot>
              </div>

              {cartNotice && (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 rounded-[var(--ec-radius-sm)] border border-[var(--ec-positive-fg)]/30 bg-[var(--ec-positive-bg)] px-4 py-2.5 text-[13px] font-semibold text-[var(--ec-positive-fg)]"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{cartNotice}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. "What's Inside Your Starter Kit" Itemized Value-Stack Grid (surface) */}
        <section
          id="whats-inside"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <header className="mx-auto max-w-2xl text-center">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.whatsInside.headline}
              </h2>
              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.whatsInside.subheadline}
              </p>
            </header>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.whatsInside.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]"
                >
                  <div className="overflow-hidden border-b border-[var(--ec-border)] bg-[var(--ec-surface)]">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="block aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-[family-name:var(--ec-font-display)] text-[15px] font-bold leading-snug text-[var(--ec-ink)]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                        {item.detail}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--ec-border)] pt-3">
                      <span className="text-[13px] font-medium text-[var(--ec-compare-at)] line-through tabular-nums">
                        {formatMoney(item.retailCents, locale, page.currency)}
                      </span>
                      <span
                        className={`rounded-[var(--ec-radius-badge)] px-2.5 py-0.5 font-[family-name:var(--ec-font-mono)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] ${
                          item.isFreeGift
                            ? "bg-[var(--ec-positive-bg)] text-[var(--ec-positive-fg)]"
                            : "bg-[var(--ec-brand-subtle)] text-[var(--ec-brand-ink)]"
                        }`}
                      >
                        {item.isFreeGift ? page.whatsInside.freeBadge : item.includedTag}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Value Stack Summary Bar */}
            <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] p-5 sm:flex-row sm:px-6">
              <div className="flex flex-wrap items-baseline justify-center gap-x-6 gap-y-2 sm:justify-start">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-subtle)]">
                    {page.whatsInside.totalValueLabel}
                  </span>
                  <span className="font-[family-name:var(--ec-font-display)] text-[20px] font-semibold text-[var(--ec-compare-at)] line-through tabular-nums">
                    {formatMoney(totalRetailValueCents, locale, page.currency)}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)]">
                    {page.whatsInside.todayPriceLabel}
                  </span>
                  <span className="font-[family-name:var(--ec-font-display)] text-[26px] font-bold text-[var(--ec-price)] tabular-nums">
                    {formatMoney(starterSinglePriceCents, locale, page.currency)}
                  </span>
                </div>
              </div>

              <a
                href="#offer-box"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToOffer();
                }}
                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-6 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] sm:w-auto"
              >
                <span>{page.whatsInside.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Clean 5-Ingredient Transparency Strip (bg) */}
        <section id="ingredients" className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Macro Strip + Exact 5 Ingredients */}
              <div className="min-w-0 lg:col-span-6">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                  {page.ingredientsSection.headline}
                </h2>
                <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                  {page.ingredientsSection.subheadline}
                </p>

                {/* Macro Ratio Strip */}
                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {page.ingredientsSection.macros.map((macro) => (
                    <div
                      key={macro.label}
                      className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-3 py-3.5 text-center"
                    >
                      <dd className="font-[family-name:var(--ec-font-display)] text-[26px] font-bold leading-none text-[var(--ec-ink)] tabular-nums">
                        {macro.value}
                      </dd>
                      <dt className="mt-1.5 text-[11px] font-semibold text-[var(--ec-ink-muted)]">
                        {macro.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                {/* Exact 5 Ingredients Ledger */}
                <div className="mt-6 overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                  <div className="border-b border-[var(--ec-border)] bg-[var(--ec-surface)] px-5 py-3">
                    <h3 className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]">
                      {page.ingredientsSection.ingredientsTitle}
                    </h3>
                  </div>
                  <ol className="divide-y divide-[var(--ec-border)]">
                    {page.ingredientsSection.ingredients.map((ing) => (
                      <li key={ing.number} className="flex items-start gap-3.5 px-5 py-3.5">
                        <span className="font-[family-name:var(--ec-font-mono)] text-[12px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                          {ing.number}
                        </span>
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]">
                            {ing.name}
                          </p>
                          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ec-ink-muted)]">
                            {ing.source}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Right: Ingredient Photo + "No Gums / No Stevia / No Seed Oils" Comparison */}
              <div className="min-w-0 space-y-6 lg:col-span-6">
                <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                  <img
                    src={page.ingredientsSection.imageSrc}
                    alt={page.ingredientsSection.imageAlt}
                    className="block aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                  <div className="grid grid-cols-12 items-center border-b border-[var(--ec-border)] bg-[var(--ec-surface)] px-4 py-3 text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)]">
                    <span className="col-span-6 text-[var(--ec-ink)]">
                      {page.ingredientsSection.neverTitle}
                    </span>
                    <span className="col-span-3 text-center text-[var(--ec-brand-ink)]">
                      {page.ingredientsSection.usColLabel}
                    </span>
                    <span className="col-span-3 text-center text-[var(--ec-ink-subtle)]">
                      {page.ingredientsSection.otherColLabel}
                    </span>
                  </div>

                  <ul className="divide-y divide-[var(--ec-border)]">
                    {page.ingredientsSection.cleanChecks.map((check) => (
                      <li
                        key={check.label}
                        className="grid grid-cols-12 items-center gap-2 px-4 py-3 text-[13px]"
                      >
                        <span className="col-span-6 font-semibold text-[var(--ec-ink)]">
                          {check.label}
                        </span>
                        <span className="col-span-3 flex flex-col items-center gap-0.5 text-center text-[11px] font-bold text-[var(--ec-positive-fg)]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                          <span>{check.usValue}</span>
                        </span>
                        <span className="col-span-3 flex flex-col items-center gap-0.5 text-center text-[11px] text-[var(--ec-ink-subtle)]">
                          <X className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                          <span>{check.otherValue}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Customer Proof Wall (surface) */}
        <section
          id="reviews"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--ec-border)] pb-6 sm:flex-row sm:items-end">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.reviews.headline}
              </h2>
              <div className="flex flex-col items-start sm:items-end">
                <CommerceRoot>
                  <Rating
                    stars={page.reviews.summaryScore}
                    label={page.reviews.summarySrLabel}
                  >
                    {page.reviews.summaryScore.toFixed(1)}
                  </Rating>
                </CommerceRoot>
                <span className="mt-1 text-[12px] text-[var(--ec-ink-subtle)]">
                  {page.reviews.summaryCount}
                </span>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
              {page.reviews.items.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <CommerceRoot>
                        <Rating
                          stars={review.rating}
                          size="sm"
                          label={`${review.rating} out of 5 stars`}
                        />
                      </CommerceRoot>
                      <span className="rounded-[var(--ec-radius-badge)] bg-[var(--ec-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ec-ink-muted)]">
                        {review.flavorTag}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug text-[var(--ec-ink)]">
                      {review.title}
                    </h3>

                    <blockquote className="mt-2 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                      &ldquo;{review.body}&rdquo;
                    </blockquote>
                  </div>

                  <footer className="mt-5 flex items-center gap-3 border-t border-[var(--ec-border)] pt-3.5">
                    <img
                      src={review.avatarSrc}
                      alt={review.author}
                      className="aspect-square h-10 w-10 shrink-0 rounded-full border border-[var(--ec-border)] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-1.5">
                        <span className="text-[13px] font-bold text-[var(--ec-ink)]">
                          {review.author}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[var(--ec-positive-fg)]">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                          {review.verifiedLabel}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[var(--ec-ink-subtle)]">
                        {review.location}
                      </p>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 30-Day Empty-Bag Guarantee (bg) */}
        <section id="guarantee" className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-1 items-center gap-8 rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] p-6 md:p-10 lg:grid-cols-12">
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
                    {page.guarantee.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ Accordion (surface) */}
        <section
          id="faq"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-3xl px-[var(--ec-pad-x)]">
            <header className="text-center">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.faq.headline}
              </h2>
              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.faq.subheadline}
              </p>
            </header>

            <div className="mt-8">
              <CommerceRoot>
                <Accordion variant="cards" defaultValue={[page.faq.items[0]?.id ?? "sk-faq-0"]}>
                  {page.faq.items.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CommerceRoot>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Compliance Footer */}
      <footer className="w-full bg-[var(--ec-bg)] py-10 text-center">
        <div className="mx-auto max-w-3xl space-y-2.5 px-[var(--ec-pad-x)]">
          <p className="text-[12px] leading-relaxed text-[var(--ec-ink-subtle)]">
            {page.footerDisclaimer}
          </p>
          <p className="text-[12px] font-semibold text-[var(--ec-ink-muted)]">
            {page.footerCopyright}
          </p>
        </div>
      </footer>

      {/* 10. Canonical Live-Synced StickyBuyBar */}
      <CommerceRoot>
        <StickyBuyBar
          position={stickyMode === "fixed" ? "fixed" : "sticky"}
          open={stickyMode === "inline" ? true : undefined}
          after={480}
          standDownFor="#offer-box"
          aria-label={page.stickyBar.productName}
        >
          <StickyBuyBarMedia>
            <img src="/placeholders/square-1x1.svg" alt="" />
          </StickyBuyBarMedia>
          <StickyBuyBarContent>
            <StickyBuyBarTitle>
              {page.stickyBar.productName} &middot; {activeFlavor.name}
            </StickyBuyBarTitle>
            <StickyBuyBarDescription>
              {activeTier.title} &middot; {unlockedGiftsCount}{" "}
              {page.stickyBar.giftsUnlockedSuffix}
            </StickyBuyBarDescription>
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

export default StarterKitOffer01;

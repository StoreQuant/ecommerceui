"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { CommerceRoot } from "../../../primitives/commerce-root";
import { TierSelector, type TierOption } from "../../../selectors/tier-selector";
import {
  OFFER_HERO_DEMO,
  type OfferHeroData,
  type OfferHeroLocale,
  type OfferTier,
} from "./demo";

export interface OfferSelectionState {
  tier: OfferTier;
  subscribe: boolean;
  finalPrice: number;
  compareAtPrice: number;
  savingsPct: number;
  perServing: number;
  formattedPrice: string;
  formattedCompareAt: string;
  formattedPerServing: string;
}

export interface OfferHero01Props {
  data?: OfferHeroData;
  locale?: OfferHeroLocale;
  onSelectionChange?: (selection: OfferSelectionState) => void;
  onAddToCart?: (selection: OfferSelectionState) => void;
  className?: string;
}

function formatMoney(amount: number, locale: string, currency: string): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function OfferHero01({
  data,
  locale = "en",
  onSelectionChange,
  onAddToCart,
  className = "",
}: OfferHero01Props) {
  const content = data ?? OFFER_HERO_DEMO[locale] ?? OFFER_HERO_DEMO.en;
  const defaultTier =
    content.tiers.find((t) => t.popular) ?? content.tiers[0]!;

  const [selectedTierId, setSelectedTierId] = React.useState<string>(defaultTier.id);
  const [subscribe, setSubscribe] = React.useState<boolean>(true);
  const [activeSlideIdx, setActiveSlideIdx] = React.useState<number>(0);
  const [addedFeedback, setAddedFeedback] = React.useState<boolean>(false);

  React.useEffect(() => {
    const popular = content.tiers.find((t) => t.popular) ?? content.tiers[0]!;
    setSelectedTierId(popular.id);
  }, [content.tiers]);

  const activeTier =
    content.tiers.find((t) => t.id === selectedTierId) ?? content.tiers[0]!;
  const activeSlide = content.mediaSlides[activeSlideIdx] ?? content.mediaSlides[0]!;

  const computeTierPricing = React.useCallback(
    (tier: OfferTier, isSub: boolean): OfferSelectionState => {
      const multiplier = isSub
        ? 1 - content.purchaseModes.subscribeDiscountPct / 100
        : 1;
      const finalPrice = Math.round(tier.oneTimePrice * multiplier * 100) / 100;
      const savingsPct = Math.round(
        ((tier.compareAtPrice - finalPrice) / tier.compareAtPrice) * 100,
      );
      const perServing = Math.round((finalPrice / tier.servings) * 100) / 100;
      return {
        tier,
        subscribe: isSub,
        finalPrice,
        compareAtPrice: tier.compareAtPrice,
        savingsPct,
        perServing,
        formattedPrice: formatMoney(finalPrice, content.intlLocale, content.currency),
        formattedCompareAt: formatMoney(
          tier.compareAtPrice,
          content.intlLocale,
          content.currency,
        ),
        formattedPerServing: formatMoney(
          perServing,
          content.intlLocale,
          content.currency,
        ),
      };
    },
    [content.currency, content.intlLocale, content.purchaseModes.subscribeDiscountPct],
  );

  const selection = React.useMemo(
    () => computeTierPricing(activeTier, subscribe),
    [activeTier, computeTierPricing, subscribe],
  );

  React.useEffect(() => {
    onSelectionChange?.(selection);
  }, [onSelectionChange, selection]);

  const selectorTiers = React.useMemo<TierOption[]>(
    () =>
      content.tiers.map((tier) => ({
        id: tier.id,
        title: tier.title,
        subtitle: tier.supplyLabel,
        quantity: tier.packs,
        servings: tier.servings,
        priceCents: Math.round(tier.oneTimePrice * 100),
        compareAtCents: Math.round(tier.compareAtPrice * 100),
        badge: tier.badge,
        defaultSelected: tier.popular,
        freeGiftLabel:
          tier.bonusGifts.length > 1
            ? `Includes ${tier.bonusGifts.join(" + ")}`
            : undefined,
      })),
    [content.tiers],
  );

  const handleTierAddToCart = React.useCallback(() => {
    onAddToCart?.(selection);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  }, [onAddToCart, selection]);

  const activeImageSrc =
    activeSlide.src ?? `/placeholders/${activeSlide.ratio ?? "portrait-4x5"}.svg`;

  return (
    <CommerceScope>
    <section
      id="offer-box"
      className={`ec-band w-full bg-[var(--ec-bg)] text-[var(--ec-ink)] py-8 md:py-14 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
        {/* Left: Clean 4:5 Media Gallery with Ratio-Locked Placeholders */}
        <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-6">
          <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
            <img
              src={activeImageSrc}
              alt={activeSlide.alt ?? activeSlide.caption}
              className="block aspect-[4/5] w-full object-cover"
            />
          </div>

          <p className="mt-2.5 text-[12px] text-[var(--ec-ink-muted)]">
            <span className="font-semibold text-[var(--ec-ink)]">
              {activeSlide.label}:
            </span>{" "}
            {activeSlide.caption}
          </p>

          {/* Crisp Square Photo Thumbnails */}
          <div
            className="mt-3 grid grid-cols-4 gap-2.5"
            role="tablist"
            aria-label="Product views"
          >
            {content.mediaSlides.map((slide, idx) => {
              const isActive = idx === activeSlideIdx;
              const customThumb = slide.thumbSrc ?? slide.src;
              const hasRealThumb = Boolean(
                customThumb && !customThumb.startsWith("/placeholders/"),
              );
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={slide.label}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[var(--ec-radius-sm)] border bg-[var(--ec-surface-raised)] text-start transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
                    isActive
                      ? "border-2 border-[var(--ec-selected-border)]"
                      : "border-[var(--ec-border)] hover:border-[var(--ec-border-strong)]"
                  }`}
                >
                  {hasRealThumb && customThumb ? (
                    <img
                      src={customThumb}
                      alt=""
                      aria-hidden="true"
                      className="block aspect-square w-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex aspect-square w-full items-center justify-center bg-[var(--ec-surface)] text-[var(--ec-ink-subtle)]"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="82 82 92 92"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M154.1,128h-24.7l17.8,17.8c-4.8,5.1-11.6,8.4-19.1,8.4-14.4,0-26.1-11.7-26.1-26.1h27.5l-19.1-19.1c4.7-4.3,10.9-7,17.8-7,14.4,0,26.1,11.7,26.1,26.1h19.1c0-25-20.2-45.2-45.2-45.2s-45.2,20.2-45.2,45.2,20.2,45.2,45.2,45.2,35.7-12.1,42.2-29.1l-16.1-16.1Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                  )}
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

        {/* Right: Direct-Response Conversion Buy Box */}
        <div className="min-w-0 lg:col-span-6">
          {/* Star Rating + Verified Count */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="ec-stars flex items-center gap-0.5 text-[var(--ec-star-fill)]"
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-[13px] font-semibold text-[var(--ec-ink-muted)]">
              {content.reviewCountLabel}
            </span>
          </div>

          <h1 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
            {content.headline}
          </h1>

          <p className="mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
            {content.subheadline}
          </p>

          {/* Canonical Single-Hue TierSelector Buy Box */}
          <div className="mt-6">
            <CommerceRoot>
              <TierSelector
                tiers={selectorTiers}
                value={selectedTierId}
                onValueChange={setSelectedTierId}
                allowSubscribe
                subscribeDiscountPct={content.purchaseModes.subscribeDiscountPct}
                subscribed={subscribe}
                onSubscribedChange={setSubscribe}
                showUnitPrice
                showCta
                assurances={content.microBadges}
                locale={locale}
                currency={content.currency}
                copy={{
                  addToCart: addedFeedback ? "Added to Order" : content.ctaPrefix,
                  subscribeAndSave: content.purchaseModes.subscribeLabel,
                  cancelAnytime: content.purchaseModes.subscribeSub,
                }}
                onAddToCart={handleTierAddToCart}
              />
            </CommerceRoot>
          </div>

          {/* Dispatch Status Line */}
          <p className="mt-3 text-center text-[12px] font-medium text-[var(--ec-ink-muted)]">
            {content.ctaUrgencyLine}
          </p>
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default OfferHero01;

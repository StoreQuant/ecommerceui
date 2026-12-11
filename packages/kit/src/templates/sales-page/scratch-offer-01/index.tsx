"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { Check, Copy, Gift, Lock, ShieldCheck, Sparkles, Star } from "lucide-react";
import { computeSavingsPercent, formatMoney } from "../../../i18n/locales";
import { BeforeAfter } from "../../../primitives/before-after";
import { CommerceRoot } from "../../../primitives/commerce-root";
import {
  PrizeCard,
  PrizeCardMedia,
  PrizeCardStatus,
  PrizeCardTitle,
  PrizeCards,
} from "../../../widgets/prize-cards";
import {
  ScratchCard,
  ScratchCardCover,
  ScratchCardDescription,
  ScratchCardReward,
  ScratchCardTitle,
} from "../../../widgets/scratch-card";
import { TierSelector, type TierOption } from "../../../selectors/tier-selector";
import { PromoBar01 } from "../../../sections/announcement/promo-bar-01";
import { StickyMobileCta01 } from "../../../sections/cta/sticky-mobile-cta-01";
import { DrFaq01 } from "../../../sections/faq/dr-faq-01";
import { RiskReversal01 } from "../../../sections/guarantee/risk-reversal-01";
import {
  SCRATCH_OFFER_DEMO,
  type ScratchOfferData,
  type ScratchOfferLocale,
} from "./demo";

export interface ScratchOffer01Props {
  locale?: ScratchOfferLocale;
  data?: ScratchOfferData;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

export function ScratchOffer01({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: ScratchOffer01Props) {
  const page = data ?? SCRATCH_OFFER_DEMO[locale] ?? SCRATCH_OFFER_DEMO.en;
  const defaultTierId =
    page.tiers.find((t) => t.defaultSelected)?.id ?? page.tiers[0]?.id ?? "kit-3";

  const [revealed, setRevealed] = React.useState(false);
  const [flippedPrizes, setFlippedPrizes] = React.useState<string[]>([]);
  const [selectedTierId, setSelectedTierId] = React.useState<string>(defaultTierId);
  const [subscribed, setSubscribed] = React.useState<boolean>(true);
  const [activeSlideIdx, setActiveSlideIdx] = React.useState<number>(0);
  const [copiedCode, setCopiedCode] = React.useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = React.useState<boolean>(false);
  const [selectedReviewTag, setSelectedReviewTag] = React.useState<string>("__all__");

  React.useEffect(() => {
    setSelectedTierId(defaultTierId);
    setSelectedReviewTag("__all__");
  }, [defaultTierId, locale]);

  const scrollToId = React.useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleCopyCode = React.useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(page.scratchCode).catch(() => {});
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  }, [page.scratchCode]);

  const wonPrize = React.useMemo(
    () => page.prizes.find((p) => flippedPrizes.includes(p.id)) ?? page.prizes[0],
    [flippedPrizes, page.prizes],
  );

  const selectorTiers = React.useMemo<TierOption[]>(
    () =>
      page.tiers.map((tier) => ({
        id: tier.id,
        title: tier.title,
        subtitle: tier.subtitle,
        quantity: tier.quantity,
        servings: tier.servings,
        priceCents: revealed ? tier.unlockedPriceCents : tier.standardPriceCents,
        compareAtCents: tier.compareAtCents,
        badge: tier.badge,
        defaultSelected: tier.defaultSelected,
        freeGiftLabel: tier.includesGift
          ? flippedPrizes.length > 0 && wonPrize
            ? `+ ${wonPrize.giftTag}`
            : `+ ${page.prizes[0]?.giftTag ?? ""}`
          : undefined,
      })),
    [flippedPrizes.length, page.prizes, page.tiers, revealed, wonPrize],
  );

  const activeTier =
    page.tiers.find((t) => t.id === selectedTierId) ?? page.tiers[0]!;
  const activeBaseCents = revealed
    ? activeTier.unlockedPriceCents
    : activeTier.standardPriceCents;
  const activeFinalCents = subscribed
    ? Math.round(activeBaseCents * (1 - page.subscribeDiscountPct / 100))
    : activeBaseCents;
  const activeSavingsPct = computeSavingsPercent(
    activeFinalCents,
    activeTier.compareAtCents,
  );

  const stickyData = React.useMemo(() => {
    const saveWord =
      locale === "pt-BR" ? "Economize" : locale === "es" ? "Ahorra" : "Save";
    return {
      ...page.sticky,
      selectedPlanLabel: `${activeTier.title}${revealed ? ` · ${page.scratchCode}` : ""}`,
      priceFormatted: formatMoney(activeFinalCents, locale, page.currency),
      compareAtFormatted: formatMoney(
        activeTier.compareAtCents,
        locale,
        page.currency,
      ),
      savingsBadge:
        activeSavingsPct > 0
          ? `${saveWord} ${activeSavingsPct}%`
          : page.sticky.savingsBadge,
    };
  }, [
    activeFinalCents,
    activeSavingsPct,
    activeTier.compareAtCents,
    activeTier.title,
    locale,
    page.currency,
    page.scratchCode,
    page.sticky,
    revealed,
  ]);

  const activeSlide = page.mediaSlides[activeSlideIdx] ?? page.mediaSlides[0]!;

  const reviewTags = React.useMemo(
    () => Array.from(new Set(page.reviews.map((r) => r.outcomeTag))),
    [page.reviews],
  );
  const visibleReviews =
    selectedReviewTag === "__all__"
      ? page.reviews
      : page.reviews.filter((r) => r.outcomeTag === selectedReviewTag);

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Live Urgency Promo Bar */}
      <PromoBar01
        locale={locale}
        data={page.promo}
        onCtaClick={() => scrollToId("scratch-stage")}
      />

      {/* 2. Restrained Direct-Response Header */}
      <header className="w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] items-center justify-between gap-3 px-[var(--ec-pad-x)] py-3">
          <a
            href="#scratch-stage"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("scratch-stage");
            }}
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--ec-radius-sm)] bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
            >
              <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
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

          <nav
            aria-label="Page sections"
            className="hidden items-center gap-5 lg:flex"
          >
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
              scrollToId("offer-box");
            }}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-4 py-2 font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
          >
            {page.navCtaLabel}
          </a>
        </div>
      </header>

      <main>
        {/* 3. Hero + Centerpiece Interactive Scratch-to-Win & Mystery Prize Stage (bg) */}
        <section
          id="scratch-stage"
          className="ec-band w-full bg-[var(--ec-bg)] py-10 md:py-14"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-[var(--ec-ink-muted)]">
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
                <span>{page.ratingSummary}</span>
              </div>

              <h1 className="mt-3 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-hero)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-hero,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.heroHeadline}
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.heroSubheadline}
              </p>

              <ul
                role="list"
                className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-[var(--ec-ink-muted)]"
              >
                {page.heroProofItems.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dual Interactive Gamification Deck: ScratchCard + 3-Tier PrizeCards */}
            <CommerceRoot className="mt-8">
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                {/* Left: Interactive Canvas ScratchCard */}
                <div className="flex min-w-0 flex-col justify-between rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5 shadow-[var(--ec-shadow-sm)] sm:p-6 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold text-[var(--ec-ink)]">
                        {page.scratchPanelTitle}
                      </h2>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-[var(--ec-radius-badge)] px-2.5 py-0.5 text-[11px] font-bold ${
                          revealed
                            ? "bg-[var(--ec-positive-bg)] text-[var(--ec-positive-fg)]"
                            : "bg-[var(--ec-urgent-bg)] text-[var(--ec-urgent-fg)]"
                        }`}
                      >
                        {revealed ? (
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Lock className="h-3 w-3" aria-hidden="true" />
                        )}
                        {revealed ? page.scratchCode : page.scratchLockedBadge}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--ec-ink-muted)]">
                      {page.scratchPanelHint}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-center">
                    <ScratchCard
                      revealed={revealed}
                      onRevealedChange={setRevealed}
                      threshold={0.42}
                    >
                      <ScratchCardReward aria-label={page.scratchRewardTitle}>
                        <ScratchCardTitle>
                          {page.scratchRewardTitle}
                        </ScratchCardTitle>
                        <ScratchCardDescription>
                          {page.scratchRewardDescription}
                        </ScratchCardDescription>
                        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[var(--ec-radius-sm)] border border-dashed border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-3 py-1.5 font-[family-name:var(--ec-font-mono)] text-[13px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
                          >
                            <span>{page.scratchCode}</span>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="font-[family-name:var(--ec-font-body)] text-[11px] font-semibold tracking-normal">
                              {copiedCode
                                ? page.scratchCopiedLabel
                                : page.scratchCopyLabel}
                            </span>
                          </button>
                          <a
                            href="#offer-box"
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToId("offer-box");
                            }}
                            className="inline-flex min-h-[38px] items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-4 py-1.5 font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
                          >
                            {page.ctaLabel} &rarr;
                          </a>
                        </div>
                      </ScratchCardReward>
                      <ScratchCardCover>
                        {page.scratchCoverLabel}
                      </ScratchCardCover>
                    </ScratchCard>
                  </div>
                </div>

                {/* Right: Interactive 3-Card Mystery PrizeCards */}
                <div className="flex min-w-0 flex-col justify-between rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5 shadow-[var(--ec-shadow-sm)] sm:p-6 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <Gift
                        className="h-4 w-4 shrink-0 text-[var(--ec-brand-ink)]"
                        aria-hidden="true"
                      />
                      <h2 className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold text-[var(--ec-ink)]">
                        {page.prizeDeckHeading}
                      </h2>
                    </div>
                    <p className="text-[13px] text-[var(--ec-ink-muted)]">
                      {page.prizeDeckSub}
                    </p>
                  </div>

                  <div className="mt-4 flex justify-center">
                    <PrizeCards
                      aria-label={page.prizeDeckAriaLabel}
                      columns={3}
                      max={1}
                      value={flippedPrizes}
                      onValueChange={setFlippedPrizes}
                      className="w-full"
                    >
                      {page.prizes.map((prize) => (
                        <PrizeCard
                          key={prize.id}
                          value={prize.id}
                          label={prize.cardLabel}
                          faceDownLabel={prize.faceDownLabel}
                        >
                          <PrizeCardMedia>
                            <img
                              src={prize.imageSrc}
                              alt={prize.imageAlt}
                              className="h-full w-full object-cover"
                            />
                          </PrizeCardMedia>
                          <PrizeCardTitle>{prize.title}</PrizeCardTitle>
                          <PrizeCardStatus>{prize.status}</PrizeCardStatus>
                        </PrizeCard>
                      ))}
                    </PrizeCards>
                  </div>
                </div>
              </div>
            </CommerceRoot>
          </div>
        </section>

        {/* 4. Interactive Offer Buy Box (surface) — 4:5 Gallery + Dynamic TierSelector */}
        <section
          id="offer-box"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-12 md:py-16"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: Ratio-Locked 4:5 Gallery + 1:1 Thumbnails */}
            <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-6">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="block aspect-[4/5] w-full object-cover"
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
                aria-label="Product views"
              >
                {page.mediaSlides.map((slide, idx) => {
                  const isActive = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[var(--ec-radius-sm)] border bg-[var(--ec-surface-raised)] text-start transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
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
                          isActive
                            ? "text-[var(--ec-ink)]"
                            : "text-[var(--ec-ink-muted)]"
                        }`}
                      >
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Promo Status Badge + Canonical TierSelector */}
            <div className="min-w-0 lg:col-span-6">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.buyBoxTitle}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.buyBoxSubtitle}
              </p>

              {/* Dynamic Unlocked Discount Code Strip */}
              <div
                className={`mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[var(--ec-radius-card)] border px-4 py-3 ${
                  revealed
                    ? "border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)]"
                    : "border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      revealed
                        ? "bg-[var(--ec-positive-bg)] text-[var(--ec-positive-fg)]"
                        : "bg-[var(--ec-urgent-bg)] text-[var(--ec-urgent-fg)]"
                    }`}
                  >
                    {revealed ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <p className="min-w-0 text-[13px] font-semibold leading-snug text-[var(--ec-ink)]">
                    {revealed
                      ? page.scratchUnlockedStatus
                      : page.scratchLockedStatus}
                  </p>
                </div>

                {revealed ? (
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--ec-radius-badge)] border border-dashed border-[var(--ec-selected-border)] bg-[var(--ec-surface-raised)] px-3 py-1 font-[family-name:var(--ec-font-mono)] text-[12px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
                  >
                    <span>{page.scratchCode}</span>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span className="font-[family-name:var(--ec-font-body)] text-[11px] font-semibold tracking-normal">
                      {copiedCode
                        ? page.scratchCopiedLabel
                        : page.scratchCopyLabel}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--ec-radius-button)] bg-[var(--ec-brand)] px-3.5 py-1.5 font-[family-name:var(--ec-font-display)] text-[12px] font-bold text-[var(--ec-brand-fg)] transition-colors hover:bg-[var(--ec-brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
                  >
                    {page.scratchQuickUnlockLabel}
                  </button>
                )}
              </div>

              <div className="mt-5">
                <CommerceRoot>
                  <TierSelector
                    tiers={selectorTiers}
                    value={selectedTierId}
                    onValueChange={setSelectedTierId}
                    allowSubscribe
                    subscribeDiscountPct={page.subscribeDiscountPct}
                    subscribed={subscribed}
                    onSubscribedChange={setSubscribed}
                    showUnitPrice
                    showCta
                    assurances={page.assurances}
                    locale={locale}
                    currency={page.currency}
                    copy={{
                      addToCart: addedFeedback
                        ? page.ctaAddedLabel
                        : page.ctaLabel,
                      subscribeAndSave: page.subscribeLabel,
                      cancelAnytime: page.subscribeSub,
                    }}
                    onAddToCart={() => {
                      setAddedFeedback(true);
                      window.setTimeout(() => setAddedFeedback(false), 1800);
                    }}
                  />
                </CommerceRoot>
              </div>

              <p className="mt-3 text-center text-[12px] font-medium text-[var(--ec-ink-muted)]">
                {page.dispatchNote}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Clean 3-Step "How It Works" Horizontal Strip (bg) — landscape-4x3.svg */}
        <section
          id="how-it-works"
          className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.howItWorksTitle}
              </h2>
              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.howItWorksSub}
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {page.howSteps.map((step) => (
                <li
                  key={step.step}
                  className="flex min-w-0 flex-col overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]"
                >
                  <div className="relative overflow-hidden bg-[var(--ec-surface)]">
                    <img
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      className="block aspect-[4/3] w-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 rounded-[var(--ec-radius-badge)] bg-[var(--ec-brand)] px-2.5 py-1 font-[family-name:var(--ec-font-mono)] text-[11px] font-bold text-[var(--ec-brand-fg)]">
                      {step.caption}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-[family-name:var(--ec-font-mono)] text-[12px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                      {step.step}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h3)] font-bold leading-snug text-[var(--ec-ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Before/After Confidence Timeline (dark-surface peak band) */}
        <section
          id="confidence-timeline"
          className="ec-band-dark w-full bg-[var(--ec-dark-surface)] py-14 text-[var(--ec-on-dark)] md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Interactive Before/After Slider */}
              <div className="min-w-0 lg:col-span-6">
                <CommerceRoot>
                  <BeforeAfter
                    beforeSrc="/placeholders/landscape-4x3.svg"
                    afterSrc="/placeholders/landscape-4x3.svg"
                    beforeAlt={page.beforeLabel}
                    afterAlt={page.afterLabel}
                    beforeLabel={page.beforeLabel}
                    afterLabel={page.afterLabel}
                    label={page.beforeAfterAriaLabel}
                    aspectRatio="4 / 3"
                    defaultValue={52}
                  />
                </CommerceRoot>
              </div>

              {/* 3-Stage Confidence Progression */}
              <div className="min-w-0 lg:col-span-6">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-on-dark)]">
                  {page.timelineTitle}
                </h2>
                <p className="mt-3 text-[15px] leading-[var(--ec-leading-body)] text-[var(--ec-dark-muted)]">
                  {page.timelineSub}
                </p>

                <ol className="mt-7 space-y-4">
                  {page.timelineMilestones.map((milestone) => (
                    <li
                      key={milestone.stage}
                      className="rounded-[var(--ec-radius-card)] border border-[var(--ec-on-dark)]/15 bg-[var(--ec-on-dark)]/5 p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-[family-name:var(--ec-font-mono)] text-[11px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-dark-muted)]">
                          {milestone.stage}
                        </span>
                        <span className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-on-dark)] tabular-nums">
                          {milestone.metric}
                        </span>
                      </div>
                      <h3 className="mt-1 font-[family-name:var(--ec-font-display)] text-[16px] font-bold text-[var(--ec-on-dark)]">
                        {milestone.headline}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--ec-dark-muted)]">
                        {milestone.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-7">
                  <a
                    href="#offer-box"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId("offer-box");
                    }}
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[var(--ec-radius-button)] bg-[var(--ec-on-dark)] px-7 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-dark-surface)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
                  >
                    {page.timelineCtaLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Verified Buyer Reviews (surface) — square-1x1.svg buyer frames */}
        <section
          id="verified-reviews"
          className="ec-band-alt w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-1 items-center gap-6 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                  {page.reviewsHeadline}
                </h2>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ec-ink-muted)]">
                  <Check
                    className="h-4 w-4 text-[var(--ec-positive-fg)]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {page.reviewsRecommendLabel}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 border-t border-[var(--ec-border)] pt-4 sm:flex-row sm:items-center sm:gap-5 lg:col-span-3 lg:flex-col lg:items-center lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
                <span className="font-[family-name:var(--ec-font-display)] text-[42px] font-bold leading-none text-[var(--ec-ink)] tabular-nums">
                  {page.reviewsAverage.toFixed(1)}
                </span>
                <div>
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
                  <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                    {page.reviewsCountLabel}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 lg:col-span-4">
                {page.reviewsBreakdown.map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-2.5 text-[12px]"
                  >
                    <span className="w-8 shrink-0 font-semibold text-[var(--ec-ink-muted)] tabular-nums">
                      {row.stars}★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--ec-surface)]">
                      <div
                        className="h-full rounded-full bg-[var(--ec-star-fill)]"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-9 shrink-0 text-end font-[family-name:var(--ec-font-mono)] text-[var(--ec-ink-subtle)] tabular-nums">
                      {row.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcome Filter Tabs */}
            <div
              className="mt-6 flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter verified reviews"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedReviewTag === "__all__"}
                onClick={() => setSelectedReviewTag("__all__")}
                className={`min-h-[40px] cursor-pointer rounded-[var(--ec-radius-badge)] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
                  selectedReviewTag === "__all__"
                    ? "border-[var(--ec-brand)] bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
                    : "border-[var(--ec-border)] bg-[var(--ec-surface-raised)] text-[var(--ec-ink-muted)] hover:border-[var(--ec-border-strong)]"
                }`}
              >
                {page.reviewsAllLabel}
              </button>
              {reviewTags.map((tag) => {
                const active = selectedReviewTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedReviewTag(tag)}
                    className={`min-h-[40px] cursor-pointer rounded-[var(--ec-radius-badge)] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
                      active
                        ? "border-[var(--ec-brand)] bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
                        : "border-[var(--ec-border)] bg-[var(--ec-surface-raised)] text-[var(--ec-ink-muted)] hover:border-[var(--ec-border-strong)]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Verified Review Cards with square-1x1.svg */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]"
                >
                  <div>
                    <img
                      src={review.imageSrc}
                      alt={review.imageAlt}
                      className="block aspect-square w-full border-b border-[var(--ec-border)] object-cover"
                    />
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-0.5 text-[var(--ec-star-fill)]"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {[0, 1, 2, 3, 4].map((i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-current stroke-current"
                            />
                          ))}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--ec-ink-subtle)]">
                          {review.dateLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug text-[var(--ec-ink)]">
                        {review.title}
                      </h3>

                      <blockquote className="mt-2 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                        &ldquo;{review.body}&rdquo;
                      </blockquote>
                    </div>
                  </div>

                  <footer className="flex items-center gap-3 border-t border-[var(--ec-border)] px-5 py-3.5">
                    <img
                      src={review.imageSrc}
                      alt={review.author}
                      className="h-9 w-9 shrink-0 rounded-full border border-[var(--ec-border)] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-1.5">
                        <span className="text-[13px] font-bold text-[var(--ec-ink)]">
                          {review.author}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[var(--ec-positive-fg)]">
                          <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                          {review.verifiedLabel}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[var(--ec-ink-subtle)]">
                        {review.location} &middot; {review.purchasedTier}
                      </p>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. 100% Dry-Guarantee (bg) */}
        <RiskReversal01
          locale={locale}
          data={page.guarantee}
          onCtaClick={() => scrollToId("offer-box")}
        />

        {/* 9. Objection-Handling FAQ (surface) */}
        <DrFaq01
          locale={locale}
          data={page.faq}
          onCtaClick={() => scrollToId("offer-box")}
        />
      </main>

      {/* 10. Compliance Footer (bg) */}
      <footer className="w-full border-t border-[var(--ec-border)] bg-[var(--ec-bg)] py-10 text-center">
        <div className="mx-auto max-w-3xl space-y-2.5 px-[var(--ec-pad-x)]">
          <p className="text-[12px] leading-relaxed text-[var(--ec-ink-subtle)]">
            {page.footerDisclaimer}
          </p>
          <p className="text-[12px] font-semibold text-[var(--ec-ink-muted)]">
            {page.footerCopyright}
          </p>
        </div>
      </footer>

      {/* 11. Live-Synced Sticky CTA Bar */}
      <StickyMobileCta01
        locale={locale}
        data={stickyData}
        mode={stickyMode}
        onCtaClick={() => scrollToId("offer-box")}
      />
    </div>
    </CommerceScope>
  );
}

export default ScratchOffer01;

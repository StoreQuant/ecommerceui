"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { ArrowRight, Check, Minus, ShieldCheck, X } from "lucide-react";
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
  BuyBox,
  type BuyBoxPurchaseMode,
  type BuyBoxSelection,
} from "../../../selectors/buy-box";
import {
  StickyBuyBar,
  StickyBuyBarActions,
  StickyBuyBarContent,
  StickyBuyBarDescription,
  StickyBuyBarMedia,
  StickyBuyBarNote,
  StickyBuyBarTitle,
} from "../../../widgets/sticky-buy-bar";
import {
  VolumeTable,
  VolumeTableGroup,
  VolumeTableHeader,
  VolumeTableLabel,
  VolumeTableOption,
  VolumeTableTier,
  VolumeTableValue,
} from "../../../selectors/volume-table";
import {
  CLINICAL_OFFER_PDP_02_DEMO,
  type ClinicalOfferPdp02Data,
  type ClinicalOfferPdpLocale,
} from "./demo";

export interface ClinicalOfferPdp02Props {
  locale?: ClinicalOfferPdpLocale;
  data?: ClinicalOfferPdp02Data;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

function ComparisonCell({
  state,
  label,
  highlight = false,
}: {
  state: "yes" | "no" | "partial";
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-1">
      {state === "yes" && (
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
      {state === "no" && (
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ec-surface)] text-[var(--ec-ink-subtle)]"
          aria-hidden="true"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.25} />
        </span>
      )}
      {state === "partial" && (
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ec-surface)] text-[var(--ec-ink-muted)]"
          aria-hidden="true"
        >
          <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
      )}
      <span
        className={`text-center text-[11px] font-semibold leading-tight ${
          highlight ? "text-[var(--ec-brand-ink)]" : "text-[var(--ec-ink-muted)]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function ClinicalOfferPdp02({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: ClinicalOfferPdp02Props) {
  const page = data ?? CLINICAL_OFFER_PDP_02_DEMO[locale] ?? CLINICAL_OFFER_PDP_02_DEMO.en;
  const [activeSlideIdx, setActiveSlideIdx] = React.useState(0);
  const [quantity, setQuantity] = React.useState(3);
  const [purchaseMode, setPurchaseMode] = React.useState<BuyBoxPurchaseMode>("subscribe");
  const [addOnChecked, setAddOnChecked] = React.useState(false);
  const [cartNotice, setCartNotice] = React.useState<string | null>(null);

  const activeSlide = page.hero.gallery[activeSlideIdx] ?? page.hero.gallery[0]!;
  const activeQtyOption =
    page.hero.quantities.find((q) => q.quantity === quantity) ??
    page.hero.quantities[page.hero.quantities.length - 1]!;

  const discountFactor =
    purchaseMode === "subscribe" ? 1 - page.hero.subscribeDiscountPct / 100 : 1;
  const baseBoxCents = activeQtyOption.unitPriceCents * activeQtyOption.quantity;
  const effectiveBoxCents = Math.round(baseBoxCents * discountFactor);
  const totalCents = effectiveBoxCents + (addOnChecked ? page.hero.addOn.priceCents : 0);
  const compareAtCents =
    purchaseMode === "subscribe"
      ? baseBoxCents + (addOnChecked ? page.hero.addOn.priceCents : 0)
      : undefined;

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleAddToCart = React.useCallback(
    (selection: BuyBoxSelection) => {
      const unitWord =
        selection.quantity === 1
          ? page.stickyBar.bottleSingular
          : page.stickyBar.bottlePlural;
      const formattedTotal = formatMoney(selection.totalCents, locale, page.currency);
      setCartNotice(
        `${page.hero.addedToastPrefix}: ${selection.quantity} ${unitWord} (${formattedTotal})`,
      );
    },
    [
      locale,
      page.currency,
      page.hero.addedToastPrefix,
      page.stickyBar.bottlePlural,
      page.stickyBar.bottleSingular,
    ],
  );

  const unitWord =
    quantity === 1 ? page.stickyBar.bottleSingular : page.stickyBar.bottlePlural;
  const modeLabel =
    purchaseMode === "subscribe"
      ? page.stickyBar.subscribeTag
      : page.stickyBar.oneTimeTag;

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Slim Top Announcement Strip */}
      <div
        role="region"
        aria-label={page.announcement.highlight}
        className="ec-band-dark w-full bg-[var(--ec-dark-surface)] text-[var(--ec-on-dark)]"
      >
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-[var(--ec-pad-x)] py-2 text-center text-[12px] leading-snug">
          <span className="font-[family-name:var(--ec-font-mono)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-on-dark)]">
            {page.announcement.highlight}
          </span>
          <span aria-hidden="true" className="opacity-40">
            &middot;
          </span>
          <p className="font-medium text-[var(--ec-dark-muted)]">
            {page.announcement.message}
          </p>
          <a
            href="#offer-box"
            onClick={(e) => {
              e.preventDefault();
              scrollToOffer();
            }}
            className="hidden font-semibold text-[var(--ec-on-dark)] underline underline-offset-4 hover:opacity-85 sm:inline"
          >
            {page.announcement.ctaLabel} &rarr;
          </a>
        </div>
      </div>

      {/* 2. Clean Brand Header Bar */}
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

          <nav aria-label="Page sections" className="hidden items-center gap-5 md:flex">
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
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-4 py-2 font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
          >
            {page.navCtaLabel}
          </a>
        </div>
      </header>

      <main>
        {/* 3. Above-the-Fold 2-Column Offer Hero (bg) */}
        <section
          id="offer-box"
          className="ec-band w-full bg-[var(--ec-bg)] py-8 md:py-14"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: 4:5 Ratio-Locked Gallery + 4 Thumbnails */}
            <div className="min-w-0 lg:sticky lg:top-6 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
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
                aria-label="Product gallery"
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

            {/* Right: Verified Rating, Benefit Stack & Canonical BuyBox */}
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <CommerceRoot>
                  <Rating
                    stars={page.hero.ratingScore}
                    count={page.hero.ratingCount}
                    label={page.hero.ratingSrLabel}
                  >
                    {page.hero.ratingScore.toFixed(1)}
                  </Rating>
                </CommerceRoot>
                <span className="inline-flex items-center gap-1 rounded-[var(--ec-radius-badge)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ec-ink-muted)]">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[var(--ec-positive-fg)]"
                    aria-hidden="true"
                  />
                  {page.hero.clinicalTag}
                </span>
              </div>

              <h1 className="mt-3 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.hero.headline}
              </h1>

              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.hero.subheadline}
              </p>

              {/* 3 Concise Clinical Checkmarks */}
              <ul className="mt-4 space-y-2 border-y border-[var(--ec-border)] py-4">
                {page.hero.checkmarks.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] leading-snug text-[var(--ec-ink)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Canonical 3-Tile BuyBox */}
              <div className="mt-5">
                <CommerceRoot>
                  <BuyBox
                    quantities={page.hero.quantities}
                    unitLabel={page.hero.unitLabel}
                    quantity={quantity}
                    onQuantityChange={setQuantity}
                    showDelivery
                    subscribeDiscountPct={page.hero.subscribeDiscountPct}
                    purchaseMode={purchaseMode}
                    onPurchaseModeChange={setPurchaseMode}
                    addOn={page.hero.addOn}
                    addOnChecked={addOnChecked}
                    onAddOnChange={setAddOnChecked}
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

              <p className="mt-3 text-center text-[12px] font-medium text-[var(--ec-ink-subtle)]">
                {page.hero.dispatchNote}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Dark Peak Clinical Trial Metrics Band */}
        <section
          id="clinical-data"
          className="ec-band-dark w-full bg-[var(--ec-dark-surface)] py-14 text-[var(--ec-on-dark)] md:py-20"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-center gap-10 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="font-[family-name:var(--ec-font-mono)] text-[11px] font-semibold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-dark-muted)]">
                {page.clinicalBand.studyTag}
              </p>

              <h2 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)]">
                {page.clinicalBand.headline}
              </h2>

              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-dark-muted)]">
                {page.clinicalBand.subheadline}
              </p>

              <dl className="mt-6 divide-y divide-[var(--ec-on-dark)]/15 rounded-[var(--ec-radius-card)] border border-[var(--ec-on-dark)]/20 bg-[var(--ec-on-dark)]/5 px-4">
                <div className="flex items-center justify-between gap-3 py-3 text-[13px]">
                  <dt className="text-[var(--ec-dark-muted)]">
                    {page.clinicalBand.cohortLabel}
                  </dt>
                  <dd className="text-end font-semibold">{page.clinicalBand.cohortValue}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3 text-[13px]">
                  <dt className="text-[var(--ec-dark-muted)]">
                    {page.clinicalBand.windowLabel}
                  </dt>
                  <dd className="text-end font-semibold">{page.clinicalBand.windowValue}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3 text-[13px]">
                  <dt className="text-[var(--ec-dark-muted)]">
                    {page.clinicalBand.protocolLabel}
                  </dt>
                  <dd className="text-end font-semibold">
                    {page.clinicalBand.protocolValue}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <a
                  href="#offer-box"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToOffer();
                  }}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[var(--ec-radius-button)] bg-[var(--ec-on-dark)] px-6 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] text-[var(--ec-dark-surface)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
                >
                  <span>{page.clinicalBand.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-7">
              {page.clinicalBand.metrics.map((metric) => (
                <article
                  key={metric.headline}
                  className="rounded-[var(--ec-radius-card)] border border-[var(--ec-on-dark)]/20 bg-[var(--ec-on-dark)]/5 p-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-[family-name:var(--ec-font-display)] text-[34px] font-bold leading-none tabular-nums sm:text-[40px]">
                        {metric.percent}%
                      </span>
                      <h3 className="font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug sm:text-[17px]">
                        {metric.headline}
                      </h3>
                    </div>
                    <span className="shrink-0 font-[family-name:var(--ec-font-mono)] text-[11px] font-semibold uppercase text-[var(--ec-dark-muted)]">
                      {metric.timeframe}
                    </span>
                  </div>

                  <div
                    className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--ec-on-dark)]/15"
                    role="progressbar"
                    aria-valuenow={metric.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${metric.percent}% ${metric.headline}`}
                  >
                    <div
                      className="h-full rounded-full bg-[var(--ec-on-dark)]"
                      style={{ width: `${metric.percent}%` }}
                    />
                  </div>

                  <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ec-dark-muted)]">
                    {metric.detail}
                  </p>
                </article>
              ))}

              <p className="pt-1 text-[12px] leading-relaxed text-[var(--ec-dark-muted)]">
                {page.clinicalBand.footnote}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Scientific Advisory & Formulation Split Band (surface) */}
        <section
          id="formulation"
          className="ec-band-alt w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-10 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: 4:3 Researcher Portrait + Credentials */}
            <div className="min-w-0 lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                <img
                  src={page.advisory.researcherImageSrc}
                  alt={page.advisory.researcherImageAlt}
                  className="block aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[var(--ec-border)] p-5">
                  <p className="font-[family-name:var(--ec-font-display)] text-[16px] font-bold text-[var(--ec-ink)]">
                    {page.advisory.researcherName}
                  </p>
                  <p className="mt-0.5 text-[12px] font-semibold text-[var(--ec-brand-ink)]">
                    {page.advisory.researcherCredentials}
                  </p>
                  <blockquote className="mt-3 border-s-2 border-[var(--ec-brand)] ps-3.5 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                    &ldquo;{page.advisory.researcherQuote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Right: Formulation Headline + Transparent Dosage Ledger */}
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.advisory.headline}
              </h2>
              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.advisory.subheadline}
              </p>

              <div className="mt-6 overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--ec-border)] bg-[var(--ec-surface)] px-5 py-3.5">
                  <h3 className="font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-ink)]">
                    {page.advisory.ledgerTitle}
                  </h3>
                  <span className="text-[12px] font-medium text-[var(--ec-ink-subtle)]">
                    {page.advisory.servingNote}
                  </span>
                </div>

                <dl className="divide-y divide-[var(--ec-border)]">
                  {page.advisory.compounds.map((compound) => (
                    <div
                      key={compound.name}
                      className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <div className="min-w-0">
                        <dt className="font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-ink)]">
                          {compound.name}
                        </dt>
                        <dd className="mt-0.5 text-[13px] text-[var(--ec-ink-muted)]">
                          {compound.standardization} &middot; {compound.role}
                        </dd>
                      </div>
                      <dd className="shrink-0 font-[family-name:var(--ec-font-mono)] text-[15px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                        {compound.dose}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Interactive VolumeTable Savings Breakdown (bg) */}
        <section id="savings" className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20">
          <div className="mx-auto w-full max-w-3xl px-[var(--ec-pad-x)]">
            <header className="text-center">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.volumeSection.headline}
              </h2>
              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.volumeSection.subheadline}
              </p>
            </header>

            <div className="mt-8">
              <CommerceRoot>
                <VolumeTable>
                  <VolumeTableHeader>{page.volumeSection.tableHeader}</VolumeTableHeader>
                  <VolumeTableGroup
                    name="protocol-volume"
                    value={String(quantity)}
                    onValueChange={(next) => {
                      const parsed = Number(next);
                      if (Number.isFinite(parsed)) setQuantity(parsed);
                    }}
                  >
                    {page.volumeSection.rows.map((row) => {
                      const displayUnitCents = Math.round(row.unitPriceCents * discountFactor);
                      return (
                        <VolumeTableOption key={row.quantity} value={String(row.quantity)}>
                          <VolumeTableTier>{row.tierLabel}</VolumeTableTier>
                          <VolumeTableValue>
                            {formatMoney(displayUnitCents, locale, page.currency)}{" "}
                            {page.volumeSection.eachLabel}
                          </VolumeTableValue>
                          <VolumeTableLabel tone={row.badgeTone}>
                            {row.badgeText}
                          </VolumeTableLabel>
                        </VolumeTableOption>
                      );
                    })}
                  </VolumeTableGroup>
                </VolumeTable>
              </CommerceRoot>
            </div>

            <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-[13px] font-medium text-[var(--ec-ink-muted)]">
                {page.volumeSection.selectedNote}
              </p>
              <a
                href="#offer-box"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToOffer();
                }}
                className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-6 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] sm:w-auto"
              >
                <span>{page.volumeSection.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 7. 6-Row Us vs. Them Comparison Table (surface) */}
        <section
          id="compare"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <header className="mx-auto max-w-2xl text-center">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.comparison.headline}
              </h2>
              <p className="mt-3 text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.comparison.subheadline}
              </p>
            </header>

            <div className="mt-9 overflow-x-auto pb-1">
              <div className="min-w-[480px] overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="border-b border-[var(--ec-border)]">
                      <th
                        scope="col"
                        className="w-[40%] px-4 py-4 text-start text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-subtle)] sm:px-5"
                      >
                        {page.comparison.featureColLabel}
                      </th>
                      <th
                        scope="col"
                        className="w-[22%] border-x-2 border-t-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-3 py-4 text-center align-bottom sm:px-4"
                      >
                        <div className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)] sm:text-[15px]">
                          {page.comparison.usName}
                        </div>
                        <div className="text-[11px] font-medium text-[var(--ec-ink-muted)]">
                          {page.comparison.usSub}
                        </div>
                      </th>
                      <th
                        scope="col"
                        className="w-[19%] px-3 py-4 text-center align-bottom sm:px-4"
                      >
                        <div className="font-[family-name:var(--ec-font-display)] text-[13px] font-semibold text-[var(--ec-ink)] sm:text-[14px]">
                          {page.comparison.compAName}
                        </div>
                        <div className="text-[11px] text-[var(--ec-ink-subtle)]">
                          {page.comparison.compASub}
                        </div>
                      </th>
                      <th
                        scope="col"
                        className="w-[19%] px-3 py-4 text-center align-bottom sm:px-4"
                      >
                        <div className="font-[family-name:var(--ec-font-display)] text-[13px] font-semibold text-[var(--ec-ink)] sm:text-[14px]">
                          {page.comparison.compBName}
                        </div>
                        <div className="text-[11px] text-[var(--ec-ink-subtle)]">
                          {page.comparison.compBSub}
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.comparison.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-[var(--ec-border)] last:border-b-0"
                      >
                        <th scope="row" className="px-4 py-3.5 text-start font-normal sm:px-5">
                          <div className="text-[14px] font-semibold text-[var(--ec-ink)]">
                            {row.feature}
                          </div>
                          <p className="mt-0.5 text-[12px] text-[var(--ec-ink-muted)]">
                            {row.detail}
                          </p>
                        </th>
                        <td className="border-x-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-3 py-3.5 text-center sm:px-4">
                          <ComparisonCell
                            state={row.us.state}
                            label={row.us.label}
                            highlight
                          />
                        </td>
                        <td className="px-3 py-3.5 text-center sm:px-4">
                          <ComparisonCell state={row.compA.state} label={row.compA.label} />
                        </td>
                        <td className="px-3 py-3.5 text-center sm:px-4">
                          <ComparisonCell state={row.compB.state} label={row.compB.label} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-[var(--ec-border)] bg-[var(--ec-surface)]">
                      <th
                        scope="row"
                        className="px-4 py-4 text-start font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)] sm:px-5"
                      >
                        {page.comparison.dailyCostLabel}
                      </th>
                      <td className="border-x-2 border-b-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-3 py-4 text-center font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                        {formatMoney(page.comparison.usDailyCents, locale, page.currency)}
                        {page.comparison.perDaySuffix}
                      </td>
                      <td className="px-3 py-4 text-center text-[14px] font-medium text-[var(--ec-ink-muted)] tabular-nums">
                        {formatMoney(page.comparison.compADailyCents, locale, page.currency)}
                        {page.comparison.perDaySuffix}
                      </td>
                      <td className="px-3 py-4 text-center text-[14px] font-medium text-[var(--ec-ink-muted)] tabular-nums">
                        {formatMoney(page.comparison.compBDailyCents, locale, page.currency)}
                        {page.comparison.perDaySuffix}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Verified Customer Reviews with square-1x1.svg Avatars (bg) */}
        <section id="reviews" className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--ec-border)] pb-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                  {page.reviews.headline}
                </h2>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ec-ink-muted)]">
                  <Check
                    className="h-4 w-4 text-[var(--ec-positive-fg)]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {page.reviews.recommendLine}
                </p>
              </div>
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
                  {page.reviews.summaryCountLabel}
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
                    <CommerceRoot>
                      <Rating
                        stars={review.rating}
                        size="sm"
                        label={`${review.rating} out of 5 stars`}
                      />
                    </CommerceRoot>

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
                        {review.location} &middot; {review.purchasedPlan}
                      </p>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. 60-Day Clinical Guarantee (surface) */}
        <section
          id="guarantee"
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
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

        {/* 10. FAQ Accordion (bg) */}
        <section id="faq" className="ec-band w-full bg-[var(--ec-bg)] py-14 md:py-20">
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
                <Accordion variant="divided" defaultValue={[page.faq.items[0]?.id ?? "faq-0"]}>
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

      {/* 11. Compliance Footer */}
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

      {/* 12. Canonical Live-Synced StickyBuyBar */}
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
            <StickyBuyBarTitle>{page.stickyBar.productName}</StickyBuyBarTitle>
            <StickyBuyBarDescription>
              {quantity} {unitWord} &middot; {modeLabel}
            </StickyBuyBarDescription>
          </StickyBuyBarContent>
          <StickyBuyBarActions>
            <Button size="md" onClick={scrollToOffer}>
              <ButtonText>{page.stickyBar.ctaLabel}</ButtonText>
              <ButtonPrice
                compare={
                  compareAtCents
                    ? formatMoney(compareAtCents, locale, page.currency)
                    : undefined
                }
              >
                {formatMoney(totalCents, locale, page.currency)}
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

export default ClinicalOfferPdp02;

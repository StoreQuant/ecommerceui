"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Star,
  ThumbsUp,
} from "lucide-react";
import { CommerceRoot } from "../../../primitives/commerce-root";
import { TierSelector } from "../../../selectors/tier-selector";
import { RiskReversal01 } from "../../../sections/guarantee/risk-reversal-01";
import { StickyMobileCta01 } from "../../../sections/cta/sticky-mobile-cta-01";
import {
  EDITORIAL_STORY_DEMO,
  type AdvertorialLocale,
  type EditorialStoryData,
} from "./demo";

export interface EditorialStory01Props {
  locale?: AdvertorialLocale;
  data?: EditorialStoryData;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

export function EditorialStory01({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: EditorialStory01Props) {
  const page = data ?? EDITORIAL_STORY_DEMO[locale] ?? EDITORIAL_STORY_DEMO.en;
  const [likedIds, setLikedIds] = React.useState<Record<string, boolean>>({});
  const [cartNotice, setCartNotice] = React.useState<string | null>(null);

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const toggleLike = React.useCallback((id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleAddToCart = React.useCallback(
    ({ tier }: { tier: { title: string } }) => {
      setCartNotice(`${tier.title} — ${page.endOffer.addedMessage}`);
    },
    [page.endOffer.addedMessage],
  );

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Subtle Advertorial Disclosure Strip */}
      <div className="w-full border-b border-[var(--ec-border)] bg-[var(--ec-surface)] py-1.5 text-center">
        <p className="px-[var(--ec-pad-x)] text-[11px] font-semibold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-subtle)]">
          {page.disclosureTag}
        </p>
      </div>

      {/* 2. Publication Masthead */}
      <header className="w-full border-b border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] py-4 md:py-5">
        <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] flex-col items-center justify-between gap-2 px-[var(--ec-pad-x)] text-center sm:flex-row sm:text-start">
          <div>
            <span className="block font-[family-name:var(--ec-font-display)] text-[20px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink)] md:text-[22px]">
              {page.mastheadName}
            </span>
            <span className="text-[12px] text-[var(--ec-ink-muted)]">
              {page.mastheadSub}
            </span>
          </div>
          <span className="rounded-[var(--ec-radius-badge)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--ec-ink-muted)]">
            {page.readMeta}
          </span>
        </div>
      </header>

      <main>
        {/* 3. Two-Column Editorial Reading Layout (64ch column + 320px sticky offer rail) */}
        <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-10 px-[var(--ec-pad-x)] py-8 md:py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          {/* Primary Editorial Narrative Column */}
          <article className="min-w-0">
            <div className="max-w-[64ch]">
              <p className="text-[12px] font-semibold text-[var(--ec-brand-ink)]">
                {page.breadcrumb}
              </p>

              <h1 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h1)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h1,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {page.headlinePrefix}{" "}
                <span className="text-[var(--ec-accent-ink)]">
                  {page.headlineAccent}
                </span>
              </h1>

              <p className="mt-4 text-[length:var(--ec-text-lead)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {page.deck}
              </p>

              {/* Author Byline with Real Editorial Portrait Avatar */}
              <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-[var(--ec-border)] py-3.5">
                <img
                  src={page.authorAvatarSrc}
                  alt={page.authorName}
                  className="aspect-square h-11 w-11 shrink-0 rounded-full border border-[var(--ec-border)] object-cover"
                  loading="eager"
                />
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-[var(--ec-ink)]">
                    {page.authorName}
                  </p>
                  <p className="text-[12px] text-[var(--ec-ink-muted)]">
                    {page.authorCredentials}
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Hero Photograph (Sunlit Ritual Pour) */}
            <figure className="mt-6 overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
              <img
                src={page.heroImage.src}
                alt={page.heroImage.alt}
                className="aspect-[16/9] w-full object-cover"
                loading="eager"
              />
              <figcaption className="border-t border-[var(--ec-border)] bg-[var(--ec-surface-raised)] px-4 py-3 text-[12px] leading-relaxed text-[var(--ec-ink-muted)]">
                {page.heroImage.caption}
              </figcaption>
            </figure>

            {/* Opening Editorial Chapters */}
            <div className="mt-8 max-w-[64ch] space-y-6">
              {page.openingChapters.map((chapter) => (
                <section key={chapter.heading} className="space-y-4">
                  <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]">
                    {chapter.heading}
                  </h2>
                  {chapter.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 24)}
                      className="text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink)]"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* 4. Problem Split Editorial Band (Symptom Strips on Left + Window Portrait on Right) */}
            <section
              aria-labelledby="problem-split-heading"
              className="mt-10 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="min-w-0 md:col-span-7">
                  <p className="text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-savings-fg)]">
                    {page.problemSplit.kicker}
                  </p>
                  <h2
                    id="problem-split-heading"
                    className="mt-1.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]"
                  >
                    {page.problemSplit.heading}
                  </h2>

                  <ul className="mt-5 space-y-2.5">
                    {page.problemSplit.symptoms.map((symptom) => (
                      <li
                        key={symptom}
                        className="flex items-center gap-3 rounded-[var(--ec-radius-sm)] border border-[var(--ec-savings-fg)]/25 bg-[var(--ec-savings-bg)] px-3.5 py-2.5 text-[14px] font-medium leading-snug text-[var(--ec-ink)]"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0 text-[var(--ec-savings-fg)]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                    <strong className="font-bold text-[var(--ec-ink)]">
                      {page.problemSplit.takeawayBold}
                    </strong>{" "}
                    {page.problemSplit.takeawayRest}
                  </p>
                </div>

                <div className="min-w-0 md:col-span-5">
                  <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
                    <img
                      src={page.problemSplit.imageSrc}
                      alt={page.problemSplit.imageAlt}
                      className="aspect-[4/5] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Solution Split Editorial Band (Sunlit Ritual Photo on Left + Positive Benefit Strips on Right) */}
            <section
              aria-labelledby="solution-split-heading"
              className="mt-6 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="order-2 min-w-0 md:order-1 md:col-span-5">
                  <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                    <img
                      src={page.solutionSplit.imageSrc}
                      alt={page.solutionSplit.imageAlt}
                      className="aspect-[4/5] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="order-1 min-w-0 md:order-2 md:col-span-7">
                  <p className="text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-positive-fg)]">
                    {page.solutionSplit.kicker}
                  </p>
                  <h2
                    id="solution-split-heading"
                    className="mt-1.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]"
                  >
                    {page.solutionSplit.heading}
                  </h2>

                  <ul className="mt-5 space-y-2.5">
                    {page.solutionSplit.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-3 rounded-[var(--ec-radius-sm)] border border-[var(--ec-positive-fg)]/25 bg-[var(--ec-positive-bg)] px-3.5 py-2.5 text-[14px] font-medium leading-snug text-[var(--ec-ink)]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-[13px] leading-relaxed text-[var(--ec-ink-muted)]">
                    <strong className="font-bold text-[var(--ec-ink)]">
                      {page.solutionSplit.takeawayBold}
                    </strong>{" "}
                    {page.solutionSplit.takeawayRest}
                  </p>
                </div>
              </div>
            </section>

            {/* Closing Editorial Mechanism & Back-Label Chapters */}
            <div className="mt-10 max-w-[64ch] space-y-8">
              {page.closingChapters.map((chapter) => (
                <section key={chapter.heading} className="space-y-4">
                  <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]">
                    {chapter.heading}
                  </h2>
                  {chapter.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 24)}
                      className="text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink)]"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              {/* Clinical Proof Pull Quote */}
              <blockquote className="rounded-[var(--ec-radius-card)] border-s-4 border-[var(--ec-brand)] bg-[var(--ec-brand-subtle)] px-5 py-5">
                <p className="font-[family-name:var(--ec-font-display)] text-[18px] font-bold leading-snug text-[var(--ec-ink)] md:text-[20px]">
                  {page.clinicalQuote.quote}
                </p>
                <footer className="mt-3 text-[13px] font-semibold text-[var(--ec-brand-ink)]">
                  {page.clinicalQuote.attribution}
                  <span className="font-normal text-[var(--ec-ink-muted)]">
                    {" "}
                    — {page.clinicalQuote.credentials}
                  </span>
                </footer>
              </blockquote>
            </div>

            {/* Clinical Perception Study Band */}
            <section className="ec-band-dark mt-10 rounded-[var(--ec-radius-card)] bg-[var(--ec-dark-surface)] p-6 text-[var(--ec-on-dark)] md:p-8">
              <span className="inline-flex rounded-[var(--ec-radius-badge)] bg-[var(--ec-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-accent-fg)]">
                {page.studyBox.badge}
              </span>
              <h3 className="mt-3 font-[family-name:var(--ec-font-display)] text-[22px] font-bold leading-snug">
                {page.studyBox.title}
              </h3>
              <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-[var(--ec-dark-muted)]">
                {page.studyBox.body}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {page.studyBox.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-dark-muted)]/25 bg-[var(--ec-on-dark)]/5 p-4"
                  >
                    <span className="font-[family-name:var(--ec-font-display)] text-[32px] font-bold leading-none tabular-nums">
                      {m.value}
                    </span>
                    <p className="mt-1.5 text-[12px] leading-snug text-[var(--ec-dark-muted)]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Sleek 320px Sticky Right Offer Rail Card */}
          <aside className="min-w-0 lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-selected-border)] bg-[var(--ec-surface-raised)] shadow-[var(--ec-shadow-md)]">
              <div className="bg-[var(--ec-brand)] px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-fg)]">
                {page.stickyCard.badge}
              </div>

              <div className="p-5">
                {/* Real Studio Product Photography */}
                <div className="overflow-hidden rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                  <img
                    src={page.stickyCard.productImageSrc}
                    alt={page.stickyCard.productImageAlt}
                    className="aspect-[4/3] w-full object-cover"
                    loading="eager"
                  />
                </div>

                <h2 className="mt-4 font-[family-name:var(--ec-font-display)] text-[19px] font-bold leading-tight text-[var(--ec-ink)]">
                  {page.stickyCard.productName}
                </h2>

                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ec-ink-muted)]">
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
                  <span>{page.stickyCard.rating}</span>
                </p>

                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span className="font-[family-name:var(--ec-font-display)] text-[20px] font-bold text-[var(--ec-price)] tabular-nums">
                    {page.stickyCard.priceLine}
                  </span>
                  <span className="text-[12px] text-[var(--ec-compare-at)] line-through tabular-nums">
                    {page.stickyCard.compareAtLine}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[var(--ec-border)] pt-4 text-[13px] text-[var(--ec-ink-muted)]">
                  {page.stickyCard.perks.map((perk) => (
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
                  className="ec-btn mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-5 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))]"
                >
                  <span>{page.stickyCard.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[var(--ec-ink-muted)]">
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0 text-[var(--ec-positive-fg)]"
                    aria-hidden="true"
                  />
                  <span>{page.stickyCard.guaranteeNote}</span>
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* 6. End-of-Article Conversion Box with Canonical TierSelector */}
        <section
          id="offer-box"
          className="w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-14 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-start gap-8 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
            {/* Left: Studio Product & Ritual Visuals */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] shadow-[var(--ec-shadow-sm)]">
                <img
                  src={page.endOffer.productImageSrc}
                  alt={page.endOffer.productImageAlt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                <div className="overflow-hidden rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] sm:col-span-5">
                  <img
                    src={page.endOffer.lifestyleImageSrc}
                    alt={page.endOffer.lifestyleImageAlt}
                    className="aspect-[3/2] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <ul className="space-y-2 sm:col-span-7">
                  {page.endOffer.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-[13px] font-medium text-[var(--ec-ink-muted)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ec-positive-fg)]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Canonical TierSelector Offer Column */}
            <div className="min-w-0 lg:col-span-6">
              <span className="inline-flex rounded-[var(--ec-radius-badge)] bg-[var(--ec-brand-subtle)] px-3 py-1 text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-brand-ink)]">
                {page.endOffer.badge}
              </span>

              <h2 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]">
                {page.endOffer.title}
              </h2>

              <p className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ec-ink-muted)]">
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
                <span>{page.endOffer.ratingLine}</span>
              </p>

              <p className="mt-2 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                {page.endOffer.subtitle}
              </p>

              <div className="mt-6">
                <CommerceRoot>
                  <TierSelector
                    tiers={page.endOffer.tiers}
                    allowSubscribe
                    subscribeDiscountPct={15}
                    defaultSubscribed
                    showUnitPrice
                    showCta
                    locale={locale}
                    currency={page.currency}
                    assurances={page.endOffer.assurances}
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

        {/* 7. Authentic Reader Comments Section with Real Portrait Avatars */}
        <section className="w-full bg-[var(--ec-bg)] py-12 md:py-16">
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="max-w-3xl">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] text-[var(--ec-ink)]">
                {page.commentsTitle}
              </h2>

              <div className="mt-6 space-y-4">
                {page.comments.map((comment) => {
                  const isLiked = Boolean(likedIds[comment.id]);
                  const likeCount = comment.likes + (isLiked ? 1 : 0);
                  return (
                    <article
                      key={comment.id}
                      className="rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={comment.avatarSrc}
                            alt={comment.author}
                            className="aspect-square h-10 w-10 shrink-0 rounded-full border border-[var(--ec-border)] object-cover"
                            loading="lazy"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-bold text-[var(--ec-ink)]">
                              {comment.author}
                            </p>
                            <p className="text-[11px] font-semibold text-[var(--ec-positive-fg)]">
                              {comment.verifiedLabel}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-[12px] text-[var(--ec-ink-subtle)]">
                          {comment.timeAgo}
                        </span>
                      </div>

                      <p className="mt-3 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                        {comment.body}
                      </p>

                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => toggleLike(comment.id)}
                          aria-pressed={isLiked}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ec-radius-badge)] border px-2.5 py-1 text-[12px] font-semibold tabular-nums transition-colors ${
                            isLiked
                              ? "border-[var(--ec-brand)] bg-[var(--ec-brand-subtle)] text-[var(--ec-brand-ink)]"
                              : "border-[var(--ec-border)] bg-[var(--ec-surface)] text-[var(--ec-ink-muted)] hover:border-[var(--ec-border-strong)]"
                          }`}
                        >
                          <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {page.helpfulLabel} ({likeCount})
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Risk-Reversal Guarantee */}
        <RiskReversal01 locale={locale} onCtaClick={scrollToOffer} />
      </main>

      <footer className="w-full border-t border-[var(--ec-border)] bg-[var(--ec-surface)] py-8 text-center">
        <p className="mx-auto max-w-3xl px-[var(--ec-pad-x)] text-[11px] font-medium text-[var(--ec-ink-subtle)]">
          {page.disclaimer}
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

export default EditorialStory01;

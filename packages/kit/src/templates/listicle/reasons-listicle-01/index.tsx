"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { PromoBar01 } from "../../../sections/announcement/promo-bar-01";
import { UsVsThem01 } from "../../../sections/comparison/us-vs-them-01";
import {
  OfferHero01,
  type OfferSelectionState,
} from "../../../sections/hero/offer-hero-01";
import { RiskReversal01 } from "../../../sections/guarantee/risk-reversal-01";
import { StickyMobileCta01 } from "../../../sections/cta/sticky-mobile-cta-01";
import {
  REASONS_LISTICLE_DEMO,
  type ListicleLocale,
  type ReasonsListicleData,
} from "./demo";

export interface ReasonsListicle01Props {
  locale?: ListicleLocale;
  data?: ReasonsListicleData;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

function AuthorAvatar({ src, name }: { src?: string; name: string }) {
  const isRealPhoto = Boolean(src && !src.startsWith("/placeholders/"));
  if (isRealPhoto && src) {
    return (
      <img
        src={src}
        alt={name}
        width={42}
        height={42}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ec-border)] bg-[var(--ec-surface)] text-[var(--ec-ink-muted)]"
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
  );
}

export function ReasonsListicle01({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: ReasonsListicle01Props) {
  const page = data ?? REASONS_LISTICLE_DEMO[locale] ?? REASONS_LISTICLE_DEMO.en;
  const [selection, setSelection] = React.useState<OfferSelectionState | null>(null);

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const stickyData = React.useMemo(() => {
    if (!selection) return page.sticky;
    const saveWord = locale === "pt-BR" ? "Economize" : locale === "es" ? "Ahorra" : "Save";
    return {
      ...page.sticky,
      selectedPlanLabel: `${selection.tier.title} (${selection.tier.supplyLabel})`,
      priceFormatted: selection.formattedPrice,
      compareAtFormatted: selection.formattedCompareAt,
      savingsBadge: `${saveWord} ${selection.savingsPct}%`,
    };
  }, [locale, page.sticky, selection]);

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Slim Dark Promo Bar with Live Countdown */}
      <PromoBar01 locale={locale} data={page.promo} onCtaClick={scrollToOffer} />

      <main>
        {/* 2. Editorial Listicle Hero (listicle-01 parity) */}
        <article className="mx-auto w-full max-w-[880px] px-[var(--ec-pad-x)] pt-10 pb-14 md:pt-14 md:pb-20">
          <header>
            <h1 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-hero)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-hero,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
              {page.headlineStart}
              <em className="not-italic text-[var(--ec-brand-ink)]">
                {page.headlineHighlight}
              </em>
              {page.headlineEnd}
            </h1>

            {/* Compact Editorial Byline (Avatar mark fallback, no stale calendar dates) */}
            <div className="mt-5 flex items-center gap-3">
              <AuthorAvatar src={page.authorAvatarSrc} name={page.authorName} />
              <div className="min-w-0 leading-snug">
                <p className="text-[13px] font-bold text-[var(--ec-ink)]">
                  {page.bylineLead} {page.authorName}
                </p>
                <p className="text-[12px] text-[var(--ec-ink-subtle)]">
                  {page.updatedLabel} &middot; {page.readTimeLabel}
                </p>
              </div>
            </div>

            {/* Punchy 2-Line Summary Lead */}
            <p className="mt-5 text-[15px] leading-[1.65] text-[var(--ec-ink-muted)] sm:text-[16px]">
              <strong className="font-bold text-[var(--ec-ink)]">
                {page.summaryLabel}
              </strong>{" "}
              {page.summaryText}
            </p>
          </header>

          {/* 3. Numbered Editorial Reason Rows (1. through 6.) */}
          <ol className="mt-10 space-y-12 md:mt-12 md:space-y-14">
            {page.reasons.map((reason, idx) => {
              const imgSrc = reason.imageSrc ?? "/placeholders/square-1x1.svg";
              return (
                <React.Fragment key={reason.number}>
                  <li className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-9">
                    {/* Left: Ratio-Locked 1:1 Media Frame with Signature Bottom Caption Strip */}
                    <div className="min-w-0 md:col-span-5">
                      <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
                        <img
                          src={imgSrc}
                          alt={reason.imageAlt ?? reason.headline}
                          className="block aspect-square w-full object-cover"
                        />
                        <div className="bg-[var(--ec-brand)] px-4 py-2.5 text-center font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-brand-fg)]">
                          {reason.captionLabel}
                        </div>
                      </div>
                    </div>

                    {/* Right: Numbered Reason Heading + Tight 3-Line DR Copy + Underlined Jump Link */}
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

                  {/* Mid-Article Conversion Interstitial After Reason 3 */}
                  {idx === 2 && (
                    <li className="list-none">
                      <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-5 sm:flex-row sm:items-center sm:p-6">
                        <div className="min-w-0">
                          <p className="font-[family-name:var(--ec-font-display)] text-[17px] font-bold leading-snug text-[var(--ec-ink)]">
                            {page.midCtaHeadline}
                          </p>
                          <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                            {page.midCtaSub}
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
                          {page.midCtaLabel}
                        </a>
                      </div>
                    </li>
                  )}
                </React.Fragment>
              );
            })}
          </ol>
        </article>

        {/* 4. Cup-by-Cup Comparison Band (surface) */}
        <UsVsThem01
          locale={locale}
          data={page.comparison}
          onCtaClick={scrollToOffer}
          className="ec-band-alt bg-[var(--ec-surface)] border-y border-[var(--ec-border)]"
        />

        {/* 5. Reader Offer Buy Box (bg) — 4:5 Media Gallery + Single-Hue TierSelector */}
        <section className="w-full bg-[var(--ec-bg)] pt-14">
          <div className="mx-auto max-w-2xl px-[var(--ec-pad-x)] text-center">
            <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] text-[var(--ec-ink)]">
              {page.offerIntroHeadline}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ec-ink-muted)]">
              {page.offerIntroSub}
            </p>
          </div>
          <OfferHero01
            locale={locale}
            data={page.offer}
            onSelectionChange={setSelection}
          />
        </section>

        {/* 6. 60-Day Empty-Bag Guarantee (surface) */}
        <RiskReversal01
          locale={locale}
          data={page.guarantee}
          onCtaClick={scrollToOffer}
          className="ec-band-alt bg-[var(--ec-surface)] border-t border-[var(--ec-border)]"
        />
      </main>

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

      {/* 7. Live-Synced Sticky CTA Bar */}
      <StickyMobileCta01
        locale={locale}
        data={stickyData}
        mode={stickyMode}
        onCtaClick={scrollToOffer}
      />
    </div>
    </CommerceScope>
  );
}

export default ReasonsListicle01;

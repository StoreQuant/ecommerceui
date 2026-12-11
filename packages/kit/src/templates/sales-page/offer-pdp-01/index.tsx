"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { PromoBar01 } from "../../../sections/announcement/promo-bar-01";
import {
  OfferHero01,
  type OfferSelectionState,
} from "../../../sections/hero/offer-hero-01";
import { ClinicalStats01 } from "../../../sections/results/clinical-stats-01";
import { BenefitChecklist01 } from "../../../sections/features/benefit-checklist-01";
import { IngredientGrid01 } from "../../../sections/ingredients/ingredient-grid-01";
import { UsVsThem01 } from "../../../sections/comparison/us-vs-them-01";
import { UgcProofWall01 } from "../../../sections/reviews/ugc-proof-wall-01";
import { RiskReversal01 } from "../../../sections/guarantee/risk-reversal-01";
import { DrFaq01 } from "../../../sections/faq/dr-faq-01";
import { StickyMobileCta01 } from "../../../sections/cta/sticky-mobile-cta-01";
import { STICKY_MOBILE_CTA_DEMO } from "../../../sections/cta/sticky-mobile-cta-01/demo";
import {
  OFFER_PDP_TEMPLATE_DEMO,
  type OfferPdpLocale,
  type OfferPdpTemplateData,
} from "./demo";

export interface OfferPdp01Props {
  locale?: OfferPdpLocale;
  data?: OfferPdpTemplateData;
  stickyMode?: "sticky" | "fixed" | "inline";
  className?: string;
}

export function OfferPdp01({
  locale = "en",
  data,
  stickyMode = "sticky",
  className = "",
}: OfferPdp01Props) {
  const page = data ?? OFFER_PDP_TEMPLATE_DEMO[locale] ?? OFFER_PDP_TEMPLATE_DEMO.en;
  const stickyBase = STICKY_MOBILE_CTA_DEMO[locale] ?? STICKY_MOBILE_CTA_DEMO.en;
  const [selection, setSelection] = React.useState<OfferSelectionState | null>(null);

  const scrollToOffer = React.useCallback(() => {
    const el = document.getElementById("offer-box");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const stickyData = React.useMemo(() => {
    if (!selection) return stickyBase;
    const saveWord = locale === "pt-BR" ? "Economize" : locale === "es" ? "Ahorra" : "Save";
    return {
      ...stickyBase,
      selectedPlanLabel: `${selection.tier.title} (${selection.tier.supplyLabel})`,
      priceFormatted: selection.formattedPrice,
      compareAtFormatted: selection.formattedCompareAt,
      savingsBadge: `${saveWord} ${selection.savingsPct}%`,
    };
  }, [locale, selection, stickyBase]);

  return (
    <CommerceScope>
    <div
      className={`min-h-screen w-full bg-[var(--ec-bg)] text-[var(--ec-ink)] font-[family-name:var(--ec-font-body)] ${className}`}
    >
      {/* 1. Slim Dark Urgency Promo Bar */}
      <PromoBar01 locale={locale} onCtaClick={scrollToOffer} />

      {/* 2. Restrained Direct-Response Storefront Header */}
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
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-4 py-2 font-[family-name:var(--ec-font-display)] text-[13px] font-bold text-[var(--ec-cta-fg)] transition-colors hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
          >
            {page.navCtaLabel}
          </a>
        </div>
      </header>

      <main>
        {/* 3. DR Offer Hero (bg) — 4:5 Ratio-Locked Gallery + Single-Hue TierSelector */}
        <OfferHero01
          locale={locale}
          onSelectionChange={setSelection}
        />

        {/* 4. Quiet Press & Authority Strip (surface) */}
        <section
          aria-label={page.pressTitle}
          className="ec-band-alt w-full border-y border-[var(--ec-border)] bg-[var(--ec-surface)] py-8"
        >
          <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:divide-x md:divide-[var(--ec-border)]">
              {page.pressLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="text-center md:px-4"
                >
                  <p className="font-[family-name:var(--ec-font-display)] text-[12px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink)]">
                    {logo.name}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[var(--ec-ink-muted)]">
                    &ldquo;{logo.quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Split Benefit Checklist (bg) — 4:5 Media + Hairline Checklist */}
        <BenefitChecklist01 locale={locale} onCtaClick={scrollToOffer} />

        {/* 6. Clinical Results Dark Peak Band (dark-surface) */}
        <ClinicalStats01
          locale={locale}
          variant="dark"
          onCtaClick={scrollToOffer}
        />

        {/* 7. Clinical Formula Split & Dosage Ledger (surface) */}
        <IngredientGrid01 locale={locale} />

        {/* 8. Us vs. Them Comparison Matrix (bg) */}
        <UsVsThem01 locale={locale} onCtaClick={scrollToOffer} />

        {/* 9. Verified Buyer Proof Wall (surface) */}
        <UgcProofWall01 locale={locale} />

        {/* 10. 60-Night Risk-Reversal Guarantee (bg) */}
        <RiskReversal01 locale={locale} onCtaClick={scrollToOffer} />

        {/* 11. Objection-Handling FAQ Accordion (surface) */}
        <DrFaq01 locale={locale} onCtaClick={scrollToOffer} />
      </main>

      {/* 12. Compliance Footer (bg) */}
      <footer className="w-full border-t border-[var(--ec-border)] bg-[var(--ec-bg)] py-10 text-center">
        <div className="mx-auto max-w-3xl space-y-3 px-[var(--ec-pad-x)]">
          <p className="text-[12px] leading-relaxed text-[var(--ec-ink-subtle)]">
            {page.footerDisclaimer}
          </p>
          <p className="text-[12px] font-semibold text-[var(--ec-ink-muted)]">
            {page.footerCopyright}
          </p>
        </div>
      </footer>

      {/* 13. Live-Synced Sticky CTA Bar */}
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

export default OfferPdp01;

"use client";

import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  STICKY_MOBILE_CTA_DEMO,
  type StickyCtaLocale,
  type StickyMobileCtaData,
} from "./demo";

export interface StickyMobileCta01Props {
  data?: StickyMobileCtaData;
  locale?: StickyCtaLocale;
  /** "sticky" works cleanly inside both full pages and scrollable preview containers; "fixed" pins to viewport bottom; "inline" renders standalone. */
  mode?: "sticky" | "fixed" | "inline";
  onCtaClick?: () => void;
  className?: string;
}

export function StickyMobileCta01({
  data,
  locale = "en",
  mode = "sticky",
  onCtaClick,
  className = "",
}: StickyMobileCta01Props) {
  const content = data ?? STICKY_MOBILE_CTA_DEMO[locale] ?? STICKY_MOBILE_CTA_DEMO.en;

  const positionClass =
    mode === "fixed"
      ? "fixed inset-x-0 bottom-0 z-40"
      : mode === "sticky"
        ? "sticky bottom-0 z-30"
        : "relative";

  return (
    <CommerceScope>
    <aside
      aria-label="Quick checkout bar"
      className={`ec-sticky-bar ${positionClass} w-full border-t border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] text-[var(--ec-ink)] shadow-[var(--ec-shadow-md)] ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] items-center justify-between gap-3 px-[var(--ec-pad-x)] py-3">
        {/* Product & Rating Info */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="truncate font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)] sm:text-[15px]">
              {content.productName}
            </span>
            <span className="hidden items-center gap-1 text-[12px] font-semibold text-[var(--ec-ink-muted)] sm:inline-flex">
              <span className="text-[var(--ec-star-fill)]" aria-hidden="true">
                ★★★★★
              </span>
              {content.rating}
            </span>
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px]">
            <span className="font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-price)] tabular-nums">
              {content.priceFormatted}
            </span>
            <span className="text-[var(--ec-compare-at)] line-through tabular-nums">
              {content.compareAtFormatted}
            </span>
            <span className="rounded-[var(--ec-radius-badge)] bg-[var(--ec-savings-bg)] px-2 py-0.5 text-[11px] font-bold text-[var(--ec-savings-fg)] tabular-nums">
              {content.savingsBadge}
            </span>
            <span className="hidden text-[var(--ec-ink-muted)] md:inline">
              &middot; {content.selectedPlanLabel}
            </span>
          </div>
        </div>

        {/* Right CTA & Guarantee */}
        <div className="flex shrink-0 flex-col items-end gap-0.5">
          <a
            href={content.ctaHref}
            onClick={
              onCtaClick
                ? (e) => {
                    e.preventDefault();
                    onCtaClick();
                  }
                : undefined
            }
            className="ec-btn ec-btn-compact inline-flex min-h-[46px] items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-4 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors duration-[var(--ec-duration-fast)] hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:px-6 sm:text-[15px]"
          >
            {content.ctaLabel}
          </a>
          <span className="hidden text-[11px] font-semibold text-[var(--ec-positive-fg)] sm:inline">
            {content.guaranteeMicro}
          </span>
        </div>
      </div>
    </aside>
    </CommerceScope>
  );
}

export default StickyMobileCta01;

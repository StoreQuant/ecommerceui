"use client";

import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  RISK_REVERSAL_DEMO,
  type RiskReversalData,
  type RiskReversalLocale,
} from "./demo";

export interface RiskReversal01Props {
  data?: RiskReversalData;
  locale?: RiskReversalLocale;
  onCtaClick?: () => void;
  className?: string;
}

export function RiskReversal01({
  data,
  locale = "en",
  onCtaClick,
  className = "",
}: RiskReversal01Props) {
  const content = data ?? RISK_REVERSAL_DEMO[locale] ?? RISK_REVERSAL_DEMO.en;

  return (
    <CommerceScope>
    <section
      id="guarantee"
      className={`ec-band w-full bg-[var(--ec-bg)] text-[var(--ec-ink)] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
        <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border-strong)] bg-[var(--ec-surface-raised)] p-6 md:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Clean Architectural Guarantee Lockup */}
            <div className="lg:col-span-3">
              <div className="flex flex-col items-center justify-center rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)] px-5 py-7 text-center">
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--ec-brand-ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
                <span className="mt-2 font-[family-name:var(--ec-font-display)] text-[44px] font-bold leading-none text-[var(--ec-ink)] tabular-nums">
                  {content.sealDays}
                </span>
                <span className="mt-1.5 font-[family-name:var(--ec-font-mono)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-muted)]">
                  {content.sealSub}
                </span>
              </div>
            </div>

            {/* Guarantee Copy & 3-Step Strip */}
            <div className="min-w-0 lg:col-span-9">
              <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
                {content.headline}
              </h2>
              <p className="mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
                {content.body}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {content.steps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-[var(--ec-radius-sm)] border border-[var(--ec-border)] bg-[var(--ec-surface)] p-4"
                  >
                    <span className="font-[family-name:var(--ec-font-mono)] text-[11px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                      {s.step}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]">
                      {s.title}
                    </h3>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ec-ink-muted)]">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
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
                  className="ec-btn inline-flex min-h-[52px] w-full items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-7 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors duration-[var(--ec-duration-fast)] hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
                >
                  {content.ctaLabel}
                </a>
                <p className="text-[13px] font-medium text-[var(--ec-ink-muted)]">
                  {content.supportNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default RiskReversal01;

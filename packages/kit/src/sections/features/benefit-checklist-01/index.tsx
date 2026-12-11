"use client";

import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  BENEFIT_CHECKLIST_DEMO,
  type BenefitChecklistData,
  type BenefitChecklistLocale,
} from "./demo";

export interface BenefitChecklist01Props {
  data?: BenefitChecklistData;
  locale?: BenefitChecklistLocale;
  reverse?: boolean;
  onCtaClick?: () => void;
  className?: string;
}

export function BenefitChecklist01({
  data,
  locale = "en",
  reverse = false,
  onCtaClick,
  className = "",
}: BenefitChecklist01Props) {
  const content = data ?? BENEFIT_CHECKLIST_DEMO[locale] ?? BENEFIT_CHECKLIST_DEMO.en;
  const mediaSrc = content.imageSrc ?? "/placeholders/portrait-4x5.svg";

  return (
    <CommerceScope>
    <section
      id="key-benefits"
      className={`ec-band w-full bg-[var(--ec-bg)] text-[var(--ec-ink)] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-center gap-10 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-14">
        {/* Ratio-Locked Media Slot + Quiet 3-Step Timeline Strip */}
        <div
          className={`min-w-0 lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface)]">
            <img
              src={mediaSrc}
              alt={content.imageAlt ?? content.visualTitle}
              className="block aspect-[4/5] w-full object-cover"
            />
            <div className="grid grid-cols-3 divide-x divide-[var(--ec-border)] border-t border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
              {content.visualMetrics.map((metric) => (
                <div key={metric.label} className="px-3 py-3 text-center">
                  <p className="font-[family-name:var(--ec-font-mono)] text-[11px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-[12px] font-medium leading-tight text-[var(--ec-ink-muted)]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Checklist Content Column */}
        <div
          className={`min-w-0 lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`}
        >
          <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
            {content.headline}
          </h2>
          <p className="mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
            {content.subheadline}
          </p>

          <ul className="mt-7 divide-y divide-[var(--ec-border)] border-y border-[var(--ec-border)]">
            {content.benefits.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3.5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug text-[var(--ec-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-5">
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
              {content.reassuranceLine}
            </p>
          </div>
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default BenefitChecklist01;

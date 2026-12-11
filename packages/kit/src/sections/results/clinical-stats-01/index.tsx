"use client";

import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  CLINICAL_STATS_DEMO,
  type ClinicalStatsData,
  type ClinicalStatsLocale,
} from "./demo";

export interface ClinicalStats01Props {
  data?: ClinicalStatsData;
  locale?: ClinicalStatsLocale;
  variant?: "dark" | "light";
  onCtaClick?: () => void;
  className?: string;
}

export function ClinicalStats01({
  data,
  locale = "en",
  variant = "dark",
  onCtaClick,
  className = "",
}: ClinicalStats01Props) {
  const content = data ?? CLINICAL_STATS_DEMO[locale] ?? CLINICAL_STATS_DEMO.en;
  const isDark = variant === "dark";

  return (
    <CommerceScope>
    <section
      id="clinical-results"
      className={`${
        isDark
          ? "ec-band-dark bg-[var(--ec-dark-surface)] text-[var(--ec-on-dark)]"
          : "ec-band bg-[var(--ec-bg)] text-[var(--ec-ink)]"
      } w-full py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-[var(--ec-page-max)] grid-cols-1 items-center gap-10 px-[var(--ec-pad-x)] lg:grid-cols-12 lg:gap-12">
        {/* Left: Study Framing & Metadata */}
        <div className="min-w-0 lg:col-span-5">
          <p
            className={`font-[family-name:var(--ec-font-mono)] text-[12px] font-semibold uppercase tracking-[var(--ec-tracking-caps)] ${
              isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-brand-ink)]"
            }`}
          >
            {content.studyBadge}
          </p>

          <h2 className="mt-2.5 font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)]">
            {content.headline}
          </h2>

          <p
            className={`mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] ${
              isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-muted)]"
            }`}
          >
            {content.subheadline}
          </p>

          <dl
            className={`mt-6 divide-y rounded-[var(--ec-radius-card)] border px-4 ${
              isDark
                ? "divide-[var(--ec-on-dark)]/15 border-[var(--ec-on-dark)]/20 bg-[var(--ec-on-dark)]/5"
                : "divide-[var(--ec-border)] border-[var(--ec-border)] bg-[var(--ec-surface)]"
            }`}
          >
            <div className="flex items-center justify-between gap-3 py-3 text-[13px]">
              <dt className={isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-subtle)]"}>
                Cohort
              </dt>
              <dd className="font-semibold text-end">{content.studyMeta.participants}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 text-[13px]">
              <dt className={isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-subtle)]"}>
                Window
              </dt>
              <dd className="font-semibold text-end">{content.studyMeta.duration}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 text-[13px]">
              <dt className={isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-subtle)]"}>
                Protocol
              </dt>
              <dd className="font-semibold text-end">{content.studyMeta.methodology}</dd>
            </div>
          </dl>

          {content.ctaLabel && (
            <div className="mt-6">
              <a
                href={content.ctaHref ?? "#offer-box"}
                onClick={
                  onCtaClick
                    ? (e) => {
                        e.preventDefault();
                        onCtaClick();
                      }
                    : undefined
                }
                className={`inline-flex min-h-[52px] w-full items-center justify-center rounded-[var(--ec-radius-button)] px-6 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] transition-opacity duration-[var(--ec-duration-fast)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto ${
                  isDark
                    ? "bg-[var(--ec-on-dark)] text-[var(--ec-dark-surface)]"
                    : "[background:var(--ec-cta-fill,var(--ec-cta-bg))] text-[var(--ec-cta-fg)]"
                }`}
              >
                {content.ctaLabel}
              </a>
            </div>
          )}
        </div>

        {/* Right: Outcome Stat Bars */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {content.stats.map((stat) => (
            <article
              key={stat.headline}
              className={`rounded-[var(--ec-radius-card)] border p-5 ${
                isDark
                  ? "border-[var(--ec-on-dark)]/20 bg-[var(--ec-on-dark)]/5"
                  : "border-[var(--ec-border)] bg-[var(--ec-surface-raised)]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--ec-font-display)] text-[34px] font-bold leading-none tabular-nums sm:text-[40px]">
                    {stat.percent}%
                  </span>
                  <h3 className="font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug sm:text-[17px]">
                    {stat.headline}
                  </h3>
                </div>
                <span
                  className={`shrink-0 font-[family-name:var(--ec-font-mono)] text-[11px] font-semibold uppercase ${
                    isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-subtle)]"
                  }`}
                >
                  {stat.timeframe}
                </span>
              </div>

              <div
                className={`mt-3 h-2 w-full overflow-hidden rounded-full ${
                  isDark ? "bg-[var(--ec-on-dark)]/15" : "bg-[var(--ec-surface)]"
                }`}
                role="progressbar"
                aria-valuenow={stat.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${stat.percent}% ${stat.headline}`}
              >
                <div
                  className={`h-full rounded-full ${
                    isDark ? "bg-[var(--ec-on-dark)]" : "bg-[var(--ec-brand)]"
                  }`}
                  style={{ width: `${stat.percent}%` }}
                />
              </div>

              <p
                className={`mt-2.5 text-[14px] leading-relaxed ${
                  isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-muted)]"
                }`}
              >
                {stat.detail}
              </p>
            </article>
          ))}

          <p
            className={`pt-1 text-[12px] leading-relaxed ${
              isDark ? "text-[var(--ec-dark-muted)]" : "text-[var(--ec-ink-subtle)]"
            }`}
          >
            {content.footnote}
          </p>
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default ClinicalStats01;

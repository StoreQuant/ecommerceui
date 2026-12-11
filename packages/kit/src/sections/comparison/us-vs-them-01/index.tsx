"use client";

import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  US_VS_THEM_DEMO,
  type ComparisonCellState,
  type UsVsThemData,
  type UsVsThemLocale,
} from "./demo";

export interface UsVsThem01Props {
  data?: UsVsThemData;
  locale?: UsVsThemLocale;
  onCtaClick?: () => void;
  className?: string;
}

function StatusCell({
  state,
  label,
  highlight = false,
}: {
  state: ComparisonCellState;
  label?: string;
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
          aria-label="Included"
        >
          <svg
            aria-hidden="true"
            width="13"
            height="13"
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
      )}
      {state === "no" && (
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ec-surface)] text-[var(--ec-ink-subtle)]"
          aria-label="Not included"
        >
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </span>
      )}
      {state === "partial" && (
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ec-surface)] text-[var(--ec-ink-muted)]"
          aria-label="Partial"
        >
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      )}
      {label && (
        <span
          className={`text-[11px] font-semibold leading-tight text-center ${
            highlight ? "text-[var(--ec-brand-ink)]" : "text-[var(--ec-ink-muted)]"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

export function UsVsThem01({
  data,
  locale = "en",
  onCtaClick,
  className = "",
}: UsVsThem01Props) {
  const content = data ?? US_VS_THEM_DEMO[locale] ?? US_VS_THEM_DEMO.en;

  return (
    <CommerceScope>
    <section
      id="comparison-matrix"
      className={`ec-band w-full bg-[var(--ec-bg)] text-[var(--ec-ink)] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
        <header className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
            {content.headline}
          </h2>
          <p className="mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
            {content.subheadline}
          </p>
        </header>

        {/* Horizontal scroll wrapper keeps 390px viewports overflow-free */}
        <div className="mt-9 overflow-x-auto pb-1">
          <div className="min-w-[460px] overflow-hidden rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)]">
            <table className="w-full border-collapse text-start">
              <thead>
                <tr className="border-b border-[var(--ec-border)]">
                  <th
                    scope="col"
                    className="w-[40%] px-3.5 py-4 text-start text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-ink-subtle)] sm:px-5"
                  >
                    {content.columns.featureLabel}
                  </th>
                  <th
                    scope="col"
                    className="w-[22%] border-x-2 border-t-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-2.5 py-4 text-center align-bottom sm:px-4"
                  >
                    <div className="font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)] sm:text-[15px]">
                      {content.columns.usName}
                    </div>
                    <div className="text-[11px] font-medium text-[var(--ec-ink-muted)] sm:text-[12px]">
                      {content.columns.usSub}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="w-[19%] px-2.5 py-4 text-center align-bottom sm:px-4"
                  >
                    <div className="font-[family-name:var(--ec-font-display)] text-[13px] font-semibold text-[var(--ec-ink)] sm:text-[14px]">
                      {content.columns.competitorAName}
                    </div>
                    <div className="text-[11px] text-[var(--ec-ink-subtle)] sm:text-[12px]">
                      {content.columns.competitorASub}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="w-[19%] px-2.5 py-4 text-center align-bottom sm:px-4"
                  >
                    <div className="font-[family-name:var(--ec-font-display)] text-[13px] font-semibold text-[var(--ec-ink)] sm:text-[14px]">
                      {content.columns.competitorBName}
                    </div>
                    <div className="text-[11px] text-[var(--ec-ink-subtle)] sm:text-[12px]">
                      {content.columns.competitorBSub}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {content.rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-[var(--ec-border)] last:border-b-0"
                  >
                    <th scope="row" className="px-5 py-3.5 text-start font-normal">
                      <div className="text-[14px] font-semibold text-[var(--ec-ink)] sm:text-[15px]">
                        {row.feature}
                      </div>
                      {row.detail && (
                        <p className="mt-0.5 text-[12px] text-[var(--ec-ink-muted)]">
                          {row.detail}
                        </p>
                      )}
                    </th>
                    <td className="border-x-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-4 py-3.5 text-center">
                      <StatusCell state={row.us.state} label={row.us.label} highlight />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusCell
                        state={row.competitorA.state}
                        label={row.competitorA.label}
                      />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusCell
                        state={row.competitorB.state}
                        label={row.competitorB.label}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[var(--ec-border)] bg-[var(--ec-surface)]">
                  <th
                    scope="row"
                    className="px-5 py-4 text-start font-[family-name:var(--ec-font-display)] text-[14px] font-bold text-[var(--ec-ink)]"
                  >
                    {content.priceSummary.label}
                  </th>
                  <td className="border-x-2 border-b-2 border-[var(--ec-selected-border)] bg-[var(--ec-brand-subtle)] px-4 py-4 text-center font-[family-name:var(--ec-font-display)] text-[15px] font-bold text-[var(--ec-brand-ink)] tabular-nums">
                    {content.priceSummary.usPrice}
                  </td>
                  <td className="px-4 py-4 text-center text-[14px] font-medium text-[var(--ec-ink-muted)] tabular-nums">
                    {content.priceSummary.competitorAPrice}
                  </td>
                  <td className="px-4 py-4 text-center text-[14px] font-medium text-[var(--ec-ink-muted)] tabular-nums">
                    {content.priceSummary.competitorBPrice}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center">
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
            className="ec-btn inline-flex min-h-[52px] w-full max-w-sm items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-6 py-3 font-[family-name:var(--ec-font-display)] text-[15px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] shadow-[var(--ec-shadow-sm)] transition-colors duration-[var(--ec-duration-fast)] hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
          >
            {content.ctaLabel}
          </a>
          <p className="text-[13px] font-medium text-[var(--ec-ink-muted)]">
            {content.guaranteeNote}
          </p>
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default UsVsThem01;

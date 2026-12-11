"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import {
  UGC_PROOF_WALL_DEMO,
  type UgcProofWallData,
  type UgcProofWallLocale,
} from "./demo";

export interface UgcProofWall01Props {
  data?: UgcProofWallData;
  locale?: UgcProofWallLocale;
  className?: string;
}

function AvatarBadge({ src, author }: { src?: string; author: string }) {
  const isRealPhoto = Boolean(src && !src.startsWith("/placeholders/"));
  if (isRealPhoto && src) {
    return (
      <img
        src={src}
        alt={author}
        width={40}
        height={40}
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

function FractionalStars({
  rating,
  size = 15,
  uid,
}: {
  rating: number;
  size?: number;
  uid: string;
}) {
  return (
    <span
      className="ec-stars inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fillRatio = Math.max(0, Math.min(1, rating - index));
        const clipId = `ec-star-${uid}-${index}`;
        return (
          <svg
            key={index}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={24 * fillRatio} height="24" />
              </clipPath>
            </defs>
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill="var(--ec-star-empty)"
            />
            {fillRatio > 0 && (
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="var(--ec-star-fill)"
                clipPath={`url(#${clipId})`}
              />
            )}
          </svg>
        );
      })}
    </span>
  );
}

export function UgcProofWall01({
  data,
  locale = "en",
  className = "",
}: UgcProofWall01Props) {
  const content = data ?? UGC_PROOF_WALL_DEMO[locale] ?? UGC_PROOF_WALL_DEMO.en;
  const [selectedTag, setSelectedTag] = React.useState<string>("__all__");

  React.useEffect(() => {
    setSelectedTag("__all__");
  }, [content]);

  const uniqueTags = React.useMemo(
    () => Array.from(new Set(content.reviews.map((r) => r.outcomeTag))),
    [content.reviews],
  );

  const visibleReviews =
    selectedTag === "__all__"
      ? content.reviews
      : content.reviews.filter((r) => r.outcomeTag === selectedTag);

  return (
    <CommerceScope>
    <section
      id="verified-reviews"
      className={`ec-band-alt w-full bg-[var(--ec-surface)] text-[var(--ec-ink)] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-[var(--ec-page-max)] px-[var(--ec-pad-x)]">
        {/* Top Summary Header Bar */}
        <div className="grid grid-cols-1 items-center gap-6 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
              {content.headline}
            </h2>
            <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ec-ink-muted)]">
              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--ec-positive-fg)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {content.recommendPctLabel}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 border-t border-[var(--ec-border)] pt-4 sm:flex-row sm:items-center sm:gap-5 lg:col-span-3 lg:flex-col lg:items-center lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
            <span className="font-[family-name:var(--ec-font-display)] text-[42px] font-bold leading-none text-[var(--ec-ink)] tabular-nums">
              {content.averageScore.toFixed(1)}
            </span>
            <div>
              <FractionalStars rating={content.averageScore} size={17} uid="summary" />
              <p className="mt-1 text-[13px] text-[var(--ec-ink-muted)]">
                {content.totalReviewsLabel}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 lg:col-span-4">
            {content.ratingBreakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-2.5 text-[12px]">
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

        {/* Outcome Filter Pills */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter reviews by outcome"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTag === "__all__"}
            onClick={() => setSelectedTag("__all__")}
            className={`min-h-[38px] cursor-pointer rounded-[var(--ec-radius-badge)] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
              selectedTag === "__all__"
                ? "border-[var(--ec-brand)] bg-[var(--ec-brand)] text-[var(--ec-brand-fg)]"
                : "border-[var(--ec-border)] bg-[var(--ec-surface-raised)] text-[var(--ec-ink-muted)] hover:border-[var(--ec-border-strong)]"
            }`}
          >
            {content.allFilterLabel}
          </button>
          {uniqueTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTag(tag)}
                className={`min-h-[38px] cursor-pointer rounded-[var(--ec-radius-badge)] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-[var(--ec-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] ${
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

        {/* Verified Buyer Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <FractionalStars rating={review.rating} size={14} uid={review.id} />
                  <span className="text-[11px] font-semibold text-[var(--ec-ink-subtle)]">
                    {review.dateLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug text-[var(--ec-ink)]">
                  {review.title}
                </h3>

                <blockquote className="mt-2 font-[family-name:var(--ec-font-body)] text-[14px] leading-relaxed text-[var(--ec-ink-muted)]">
                  &ldquo;{review.body}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-5 flex items-center gap-3 border-t border-[var(--ec-border)] pt-3.5">
                <AvatarBadge src={review.avatarSrc} author={review.author} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-1.5">
                    <span className="text-[13px] font-bold text-[var(--ec-ink)]">
                      {review.author}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[var(--ec-positive-fg)]">
                      <svg
                        aria-hidden="true"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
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
    </CommerceScope>
  );
}

export default UgcProofWall01;

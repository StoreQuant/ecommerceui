"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { PROMO_BAR_DEMO, type PromoBarData, type PromoBarLocale } from "./demo";

export interface PromoBar01Props {
  data?: PromoBarData;
  locale?: PromoBarLocale;
  onCtaClick?: () => void;
  className?: string;
}

function splitClock(totalSeconds: number): { hrs: string; mins: string; secs: string } {
  const safe = Math.max(0, totalSeconds);
  const hrs = String(Math.floor(safe / 3600)).padStart(2, "0");
  const mins = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return { hrs, mins, secs };
}

export function PromoBar01({
  data,
  locale = "en",
  onCtaClick,
  className = "",
}: PromoBar01Props) {
  const content = data ?? PROMO_BAR_DEMO[locale] ?? PROMO_BAR_DEMO.en;
  const [secondsLeft, setSecondsLeft] = React.useState(content.initialSeconds);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setSecondsLeft(content.initialSeconds);
  }, [content.initialSeconds]);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : content.initialSeconds));
    }, 1000);
    return () => window.clearInterval(id);
  }, [content.initialSeconds]);

  const handleCopy = React.useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(content.code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, [content.code]);

  const clock = splitClock(secondsLeft);

  return (
    <CommerceScope>
    <div
      role="region"
      aria-label={content.eyebrow}
      className={`w-full [--_fg:var(--ec-promo-fg,var(--ec-on-dark))] [background:var(--ec-promo-bg,var(--ec-dark-surface))] text-[var(--_fg)] ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[var(--ec-page-max)] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-[var(--ec-pad-x)] py-2.5 text-center font-[family-name:var(--ec-font-body)] text-[12px] leading-snug sm:text-[13px]">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span className="font-[family-name:var(--ec-font-display)] text-[11px] font-bold uppercase tracking-[var(--ec-tracking-caps)] text-[var(--ec-promo-title,var(--_fg))] sm:text-[12px]">
            {content.eyebrow}
          </span>
          <span aria-hidden="true" className="opacity-40">
            &middot;
          </span>
          <p className="font-medium text-[var(--ec-promo-fg,var(--ec-dark-muted))]">
            {content.message}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2.5">
          <time
            aria-live="off"
            aria-label={`${content.timerLabel} ${clock.hrs}:${clock.mins}:${clock.secs}`}
            className="inline-flex items-center gap-1 rounded-[var(--ec-radius-sm)] border border-[var(--_fg)]/40 px-2 py-0.5 font-[family-name:var(--ec-font-mono)] text-[12px] font-bold text-[var(--_fg)] tabular-nums"
          >
            <span>{clock.hrs}</span>
            <span>:</span>
            <span>{clock.mins}</span>
            <span>:</span>
            <span>{clock.secs}</span>
          </time>

          <button
            type="button"
            onClick={handleCopy}
            className="relative inline-flex min-h-[28px] cursor-pointer items-center before:absolute before:inset-x-0 before:inset-y-[min(0px,calc((100%-44px)/2))] before:content-[''] gap-1.5 rounded-[var(--ec-radius-sm)] border border-dashed border-[var(--_fg)]/40 px-2 py-0.5 text-[11px] font-bold tracking-[var(--ec-tracking-caps)] text-[var(--_fg)] transition-opacity duration-[var(--ec-duration-fast)] hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)]"
            aria-label={`${content.codeLabel}: ${content.code}`}
          >
            <span className="font-[family-name:var(--ec-font-mono)] uppercase">
              {copied ? content.copiedLabel : content.code}
            </span>
          </button>

          {content.ctaLabel && (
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
              className="hidden items-center gap-1 text-[12px] font-semibold text-[var(--_fg)] underline underline-offset-4 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:inline-flex"
            >
              {content.ctaLabel}
              <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </div>
      </div>
    </div>
    </CommerceScope>
  );
}

export default PromoBar01;

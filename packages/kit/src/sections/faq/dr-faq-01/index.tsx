"use client";

import * as React from "react";
import { CommerceScope } from "../../../primitives/_lib/scope";
import "../../../styles/ec-theme.tokens.css";
import "../../../styles/ec-roles.css";
import { DR_FAQ_DEMO, type DrFaqData, type DrFaqLocale } from "./demo";

export interface DrFaq01Props {
  data?: DrFaqData;
  locale?: DrFaqLocale;
  onCtaClick?: () => void;
  className?: string;
}

export function DrFaq01({
  data,
  locale = "en",
  onCtaClick,
  className = "",
}: DrFaq01Props) {
  const content = data ?? DR_FAQ_DEMO[locale] ?? DR_FAQ_DEMO.en;
  const [openId, setOpenId] = React.useState<string | null>(
    content.items[0]?.id ?? null,
  );

  React.useEffect(() => {
    setOpenId(content.items[0]?.id ?? null);
  }, [content.items]);

  return (
    <CommerceScope>
    <section
      id="faq"
      className={`ec-band-alt w-full bg-[var(--ec-surface)] text-[var(--ec-ink)] py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-3xl px-[var(--ec-pad-x)]">
        <header className="text-center">
          <h2 className="font-[family-name:var(--ec-font-display)] text-[length:var(--ec-text-h2)] font-[var(--ec-weight-display)] leading-[var(--ec-leading-h2,var(--ec-leading-display))] tracking-[var(--ec-tracking-display)] text-[var(--ec-ink)]">
            {content.headline}
          </h2>
          <p className="mt-3 font-[family-name:var(--ec-font-body)] text-[length:var(--ec-text-body)] leading-[var(--ec-leading-body)] text-[var(--ec-ink-muted)]">
            {content.subheadline}
          </p>
        </header>

        <div className="mt-9 divide-y divide-[var(--ec-border)] border-y border-[var(--ec-border)] bg-[var(--ec-surface-raised)] rounded-[var(--ec-radius-card)] border-x">
          {content.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `ec-faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-[var(--ec-surface)]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ec-ring)]"
                  >
                    <span className="font-[family-name:var(--ec-font-display)] text-[16px] font-bold leading-snug text-[var(--ec-ink)]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center text-[var(--ec-ink-muted)] transition-transform duration-[var(--ec-duration-fast)] ${
                        isOpen ? "rotate-180 text-[var(--ec-ink)]" : ""
                      }`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-5 font-[family-name:var(--ec-font-body)] text-[15px] leading-relaxed text-[var(--ec-ink-muted)]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[var(--ec-radius-card)] border border-[var(--ec-border)] bg-[var(--ec-surface-raised)] p-5 text-center sm:flex-row sm:text-start">
          <p className="font-[family-name:var(--ec-font-display)] text-[16px] font-bold text-[var(--ec-ink)]">
            {content.bottomPrompt}
          </p>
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
            className="ec-btn inline-flex min-h-[48px] w-full shrink-0 items-center justify-center rounded-[var(--ec-radius-button)] [background:var(--ec-cta-fill,var(--ec-cta-bg))] px-6 py-2.5 font-[family-name:var(--ec-font-display)] text-[14px] font-[var(--ec-weight-display)] text-[var(--ec-cta-fg)] transition-colors duration-[var(--ec-duration-fast)] hover:[background:var(--ec-cta-fill-hover,var(--ec-cta-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ec-ring)] sm:w-auto"
          >
            {content.ctaLabel}
          </a>
        </div>
      </div>
    </section>
    </CommerceScope>
  );
}

export default DrFaq01;

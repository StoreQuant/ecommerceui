"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { computeSavingsPercent, formatMoney, getCopy, interpolate, type CommerceCopy, type SupportedLocale } from "../i18n/locales";
import { ArrowRightIcon } from "../primitives/_lib/icons";
import { CommerceScope } from "../primitives/_lib/scope";
import "./pack-size-grid.css";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import { AnimatedPrice, Price, PriceAmount, PriceCompare, PriceNote, PriceSavings, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "./selector";

export interface PackGridOption {
  id: string;
  title: string;
  subtitle?: string;
  quantity: number;
  unitLabel?: string;
  priceCents: number;
  compareAtCents?: number;
  badge?: string;
  media?: ReactNode;
  perks?: readonly string[];
  soldOut?: boolean;
  defaultSelected?: boolean;
}

export interface PackSizeGridProps extends Omit<ComponentProps<"div">, "onSelect"> {
  options: readonly PackGridOption[];
  columns?: 2 | 3;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  showRadio?: boolean;
  showCta?: boolean;
  locale?: SupportedLocale | string;
  currency?: string;
  copy?: Partial<CommerceCopy>;
  onAddToCart?: (option: PackGridOption) => void | Promise<void>;
}

/**
 * 2-col or 3-col visual pack-size / bundle grid with shared subgrid row alignment,
 * per-unit breakdown, top-center edge label, restrained inline savings, and xl arrow CTA.
 */
export function PackSizeGrid({
  options,
  columns = 3,
  value: controlledValue,
  defaultValue,
  onValueChange,
  showRadio = false,
  showCta = true,
  locale = "en",
  currency,
  copy: copyOverrides,
  onAddToCart,
  className,
  ...props
}: PackSizeGridProps) {
  const c = getCopy(locale, copyOverrides);
  const initialId =
    defaultValue ??
    options.find((o) => o.defaultSelected && !o.soldOut)?.id ??
    options.find((o) => !o.soldOut)?.id ??
    options[0]?.id ??
    "";
  const [internalId, setInternalId] = useState(initialId);
  const [submitting, setSubmitting] = useState(false);

  const selectedId = controlledValue ?? internalId;
  const setSelectedId = (next: string) => {
    if (controlledValue === undefined) setInternalId(next);
    onValueChange?.(next);
  };

  const active = options.find((o) => o.id === selectedId) ?? options[0];

  async function handleCta() {
    if (!active || active.soldOut || !onAddToCart) return;
    setSubmitting(true);
    try {
      await onAddToCart(active);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CommerceScope>
      <div data-slot="pack-size-grid" part="pack-size-grid" className={className} {...props}>
      <SelectorGroup
        layout="grid"
        columns={columns}
        aria-label={c.choosePackSize}
        value={selectedId}
        onValueChange={setSelectedId}
      >
        {options.map((opt) => {
          const savePct = computeSavingsPercent(opt.priceCents, opt.compareAtCents);
          const unitCents = opt.quantity > 0 ? Math.round(opt.priceCents / opt.quantity) : opt.priceCents;

          return (
            <SelectorCard
              key={opt.id}
              value={opt.id}
              orientation="column"
              size={columns === 3 ? "sm" : "md"}
              disabled={opt.soldOut}
            >
              <SelectorCardIndicator hidden={!showRadio} />
              {opt.media ? (
                <SelectorCardMedia layout="full">{opt.media}</SelectorCardMedia>
              ) : null}
              <SelectorCardContent justify="center">
                <SelectorCardTitle>{opt.title}</SelectorCardTitle>
                {opt.subtitle || savePct > 0 ? (
                  <SelectorCardDescription>
                    {opt.subtitle}
                    {savePct > 0 ? (
                      <PriceSavings>{interpolate(c.savePct, { pct: savePct })}</PriceSavings>
                    ) : null}
                  </SelectorCardDescription>
                ) : null}
              </SelectorCardContent>
              <SelectorCardAside>
                <Price variant="display" size="sm" layout="stacked" align="center">
                  {opt.compareAtCents ? (
                    <PriceCompare label={c.compareAtLabel}>
                      {formatMoney(opt.compareAtCents, locale, currency)}
                    </PriceCompare>
                  ) : null}
                  <PriceAmount>
                    {formatMoney(unitCents, locale, currency)}
                    {opt.unitLabel ? <PriceSuffix>/{opt.unitLabel}</PriceSuffix> : null}
                  </PriceAmount>
                  <PriceNote>
                    {c.total}: {formatMoney(opt.priceCents, locale, currency)}
                  </PriceNote>
                </Price>
              </SelectorCardAside>
              {opt.perks && opt.perks.length > 0 ? (
                <SelectorCardFeatures data-pack-perks="">
                  {opt.perks.map((perk) => (
                    <SelectorCardFeature key={perk}>{perk}</SelectorCardFeature>
                  ))}
                </SelectorCardFeatures>
              ) : null}
              {opt.soldOut ? (
                <SelectorCardLabel position="top-center" variant="neutral">
                  {c.soldOut}
                </SelectorCardLabel>
              ) : opt.badge ? (
                <SelectorCardLabel position="top-center">{opt.badge}</SelectorCardLabel>
              ) : null}
            </SelectorCard>
          );
        })}
      </SelectorGroup>

      {showCta && active ? (
        <Button
          type="button"
          block
          size="xl"
          loading={submitting}
          disabled={active.soldOut}
          onClick={handleCta}
        >
          <ButtonText>{active.soldOut ? c.soldOut : c.addToCart}</ButtonText>
          {!active.soldOut ? (
            <ButtonPrice
              compare={active.compareAtCents ? formatMoney(active.compareAtCents, locale, currency) : undefined}
              compareLabel={c.compareAtLabel}
            >
              <AnimatedPrice value={formatMoney(active.priceCents, locale, currency)} />
            </ButtonPrice>
          ) : null}
          {!active.soldOut ? (
            <ButtonIcon position="end">
              <ArrowRightIcon />
            </ButtonIcon>
          ) : null}
        </Button>
      ) : null}
    </div>
    </CommerceScope>
  );
}

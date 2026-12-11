"use client";

import { useState, type ComponentProps } from "react";
import { formatMoney, getCopy, interpolate, type CommerceCopy, type SupportedLocale } from "../i18n/locales";
import { CommerceScope } from "../primitives/_lib/scope";
import "./subscribe-and-save.css";
import { Badge } from "../primitives/badge";
import { IncludedList, IncludedListItem } from "../primitives/included-list";
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "./selector";

export type PurchaseMode = "subscribe" | "one-time";

export interface DeliveryInterval {
  days: number;
  label?: string;
}

export interface SubscribeAndSaveProps extends Omit<ComponentProps<"div">, "onChange"> {
  /** Base one-time price in cents. */
  basePriceCents: number;
  /** Subscription discount percentage (default 20). */
  discountPct?: number;
  mode?: PurchaseMode;
  defaultMode?: PurchaseMode;
  onModeChange?: (mode: PurchaseMode) => void;
  intervals?: readonly DeliveryInterval[];
  intervalDays?: number;
  defaultIntervalDays?: number;
  onIntervalChange?: (days: number) => void;
  /** Expandable perks shown when Subscribe & Save is selected. */
  perks?: readonly string[];
  /** Optional supporting line shown under the One-time purchase title. */
  oneTimeDescription?: string;
  locale?: SupportedLocale | string;
  currency?: string;
  copy?: Partial<CommerceCopy>;
}

const DEFAULT_INTERVALS: readonly DeliveryInterval[] = [
  { days: 30 },
  { days: 60 },
  { days: 90 },
];

/**
 * Dual Subscription vs One-Time card switcher with delivery interval dropdown,
 * expandable subscriber perks checklist, and live price delta.
 */
export function SubscribeAndSave({
  basePriceCents,
  discountPct = 20,
  mode: controlledMode,
  defaultMode = "subscribe",
  onModeChange,
  intervals = DEFAULT_INTERVALS,
  intervalDays: controlledDays,
  defaultIntervalDays,
  onIntervalChange,
  perks,
  oneTimeDescription,
  locale = "en",
  currency,
  copy: copyOverrides,
  className,
  ...props
}: SubscribeAndSaveProps) {
  const c = getCopy(locale, copyOverrides);
  const [internalMode, setInternalMode] = useState<PurchaseMode>(defaultMode);
  const [internalDays, setInternalDays] = useState<number>(defaultIntervalDays ?? intervals[0]?.days ?? 30);

  const activeMode = controlledMode ?? internalMode;
  const activeDays = controlledDays ?? internalDays;

  const setMode = (next: string) => {
    const typed = (next === "one-time" ? "one-time" : "subscribe") as PurchaseMode;
    if (controlledMode === undefined) setInternalMode(typed);
    onModeChange?.(typed);
  };

  const setDays = (next: string | null) => {
    if (!next) return;
    const parsed = Number(next);
    if (!Number.isFinite(parsed)) return;
    if (controlledDays === undefined) setInternalDays(parsed);
    onIntervalChange?.(parsed);
  };

  const subPriceCents = Math.round(basePriceCents * (1 - discountPct / 100));
  const perkList = perks ?? [
    interpolate(c.savePct, { pct: discountPct }),
    c.freeShipping,
    c.skipOrPauseAnytime,
  ];

  const intervalLabel = (item: DeliveryInterval) =>
    item.label ?? interpolate(c.deliverEveryDays, { n: item.days });

  return (
    <CommerceScope>
      <div data-slot="subscribe-and-save" part="subscribe-and-save" className={className} {...props}>
      <SelectorGroup
        aria-label={c.subscribeAndSave}
        value={activeMode}
        onValueChange={setMode}
      >
        <SelectorCard value="subscribe">
          <SelectorCardIndicator />
          <SelectorCardContent>
            <SelectorCardTitle>
              {c.subscribeAndSave}
              {discountPct > 0 ? (
                <Badge variant="solid" size="sm">
                  {interpolate(c.savePct, { pct: discountPct })}
                </Badge>
              ) : null}
            </SelectorCardTitle>
            <SelectorCardDescription>{c.cancelAnytime}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardAside align="start">
            <Price layout="stacked" align="end">
              <PriceCompare label={c.compareAtLabel}>
                {formatMoney(basePriceCents, locale, currency)}
              </PriceCompare>
              <PriceAmount>{formatMoney(subPriceCents, locale, currency)}</PriceAmount>
            </Price>
          </SelectorCardAside>
          <SelectorCardExtra reveal="selected">
            <div data-slot="subscribe-and-save-details" part="subscribe-and-save-details" data-cui-interactive>
              <div data-slot="subscribe-and-save-frequency" part="subscribe-and-save-frequency">
                <span data-slot="subscribe-and-save-label" part="subscribe-and-save-label">
                  {c.deliveryFrequency}
                </span>
                <VariantSelect value={String(activeDays)} onValueChange={setDays}>
                  <VariantSelectTrigger size="sm" aria-label={c.deliveryFrequency}>
                    <VariantSelectValue>
                      {intervalLabel(intervals.find((i) => i.days === activeDays) ?? intervals[0]!)}
                    </VariantSelectValue>
                    <VariantSelectIcon />
                  </VariantSelectTrigger>
                  <VariantSelectContent>
                    {intervals.map((item) => (
                      <VariantSelectItem key={item.days} value={String(item.days)}>
                        <VariantSelectOption>
                          <VariantSelectName>{intervalLabel(item)}</VariantSelectName>
                        </VariantSelectOption>
                      </VariantSelectItem>
                    ))}
                  </VariantSelectContent>
                </VariantSelect>
              </div>
              {perkList.length > 0 ? (
                <IncludedList>
                  {perkList.map((perk) => (
                    <IncludedListItem key={perk}>{perk}</IncludedListItem>
                  ))}
                </IncludedList>
              ) : null}
            </div>
          </SelectorCardExtra>
        </SelectorCard>

        <SelectorCard value="one-time">
          <SelectorCardIndicator />
          <SelectorCardContent>
            <SelectorCardTitle>{c.oneTimePurchase}</SelectorCardTitle>
            {oneTimeDescription ? (
              <SelectorCardDescription>{oneTimeDescription}</SelectorCardDescription>
            ) : null}
          </SelectorCardContent>
          <SelectorCardAside align={oneTimeDescription ? "start" : undefined}>
            <Price align="end">
              <PriceAmount>{formatMoney(basePriceCents, locale, currency)}</PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      </SelectorGroup>
    </div>
    </CommerceScope>
  );
}

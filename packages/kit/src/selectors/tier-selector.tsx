"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { computeSavingsPercent, formatMoney, getCopy, interpolate, type CommerceCopy, type SupportedLocale } from "../i18n/locales";
import { ArrowRightIcon, CheckIcon } from "../primitives/_lib/icons";
import { CommerceScope } from "../primitives/_lib/scope";
import "./tier-selector.css";
import { Badge } from "../primitives/badge";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import { Switch } from "../primitives/switch";
import { AnimatedPrice, Price, PriceAmount, PriceCompare, PriceGroup, PriceSavings, PriceUnit } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFooter,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "./selector";

export interface TierOption {
  id: string;
  title: string;
  subtitle?: string;
  quantity: number;
  servings?: number;
  priceCents: number;
  compareAtCents?: number;
  badge?: string;
  freeGiftLabel?: string;
  soldOut?: boolean;
  defaultSelected?: boolean;
  media?: ReactNode;
}

export interface TierSelectorProps extends Omit<ComponentProps<"form">, "onSubmit"> {
  tiers: readonly TierOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (tierId: string) => void;
  /** Optional Subscribe & Save toggle above the tier list. */
  allowSubscribe?: boolean;
  subscribeDiscountPct?: number;
  subscribed?: boolean;
  defaultSubscribed?: boolean;
  onSubscribedChange?: (subscribed: boolean) => void;
  /** Show per-unit / per-serving pricing on each tier card. */
  showUnitPrice?: boolean;
  /** Render the built-in Add to Cart CTA & trust assurances. */
  showCta?: boolean;
  loading?: boolean;
  assurances?: readonly string[];
  locale?: SupportedLocale | string;
  currency?: string;
  copy?: Partial<CommerceCopy>;
  onAddToCart?: (selection: { tier: TierOption; subscribed: boolean; finalPriceCents: number }) => void | Promise<void>;
}

/**
 * 3-tier DTC stacked supply/pack selector with edge label, inline savings copy,
 * unit pricing, full-width footer gift strip, optional Subscribe & Save toggle,
 * and full-width xl CTA with animated total & trailing arrow.
 */
export function TierSelector({
  tiers,
  value: controlledValue,
  defaultValue,
  onValueChange,
  allowSubscribe = false,
  subscribeDiscountPct = 20,
  subscribed: controlledSubscribed,
  defaultSubscribed = true,
  onSubscribedChange,
  showUnitPrice = true,
  showCta = true,
  loading = false,
  assurances,
  locale = "en",
  currency,
  copy: copyOverrides,
  onAddToCart,
  className,
  ...formProps
}: TierSelectorProps) {
  const c = getCopy(locale, copyOverrides);
  const initialId =
    defaultValue ??
    tiers.find((t) => t.defaultSelected && !t.soldOut)?.id ??
    tiers.find((t) => !t.soldOut)?.id ??
    tiers[0]?.id ??
    "";

  const [internalId, setInternalId] = useState(initialId);
  const [internalSub, setInternalSub] = useState(defaultSubscribed);
  const [submitting, setSubmitting] = useState(false);

  const selectedId = controlledValue ?? internalId;
  const isSubscribed = allowSubscribe ? (controlledSubscribed ?? internalSub) : false;

  const setSelectedId = (next: string) => {
    if (controlledValue === undefined) setInternalId(next);
    onValueChange?.(next);
  };

  const setIsSubscribed = (next: boolean) => {
    if (controlledSubscribed === undefined) setInternalSub(next);
    onSubscribedChange?.(next);
  };

  const discountFactor = isSubscribed ? 1 - subscribeDiscountPct / 100 : 1;
  const effectivePrice = (tier: TierOption) => Math.round(tier.priceCents * discountFactor);
  const effectiveCompare = (tier: TierOption) => {
    const baseCompare = tier.compareAtCents ?? (isSubscribed ? tier.priceCents : undefined);
    return baseCompare && baseCompare > effectivePrice(tier) ? baseCompare : undefined;
  };

  const activeTier = tiers.find((t) => t.id === selectedId) ?? tiers[0];
  const activePrice = activeTier ? effectivePrice(activeTier) : 0;
  const activeCompare = activeTier ? effectiveCompare(activeTier) : undefined;
  const uniformRows = tiers.every((t) => !t.freeGiftLabel);

  const trustItems = assurances ?? [c.guarantee30Day, c.freeShipping];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeTier || activeTier.soldOut || !onAddToCart) return;
    setSubmitting(true);
    try {
      await onAddToCart({ tier: activeTier, subscribed: isSubscribed, finalPriceCents: activePrice });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CommerceScope>
      <form
        data-slot="tier-selector"
        part="tier-selector"
      className={className}
      onSubmit={handleSubmit}
      {...formProps}
    >
      {allowSubscribe ? (
        <div data-slot="tier-selector-subscribe" part="tier-selector-subscribe">
          <div data-slot="tier-selector-subscribe-copy" part="tier-selector-subscribe-copy">
            <span data-slot="tier-selector-subscribe-title" part="tier-selector-subscribe-title">
              {c.subscribeAndSave}
              {subscribeDiscountPct > 0 ? (
                <Badge variant="solid" size="sm">
                  {interpolate(c.savePct, { pct: subscribeDiscountPct })}
                </Badge>
              ) : null}
            </span>
            <span data-slot="tier-selector-subscribe-note" part="tier-selector-subscribe-note">
              {c.cancelAnytime}
            </span>
          </div>
          <Switch
            checked={isSubscribed}
            onCheckedChange={setIsSubscribed}
            aria-label={c.subscribeAndSave}
          />
        </div>
      ) : null}

      <SelectorGroup
        aria-label={c.chooseSupply}
        value={selectedId}
        onValueChange={setSelectedId}
        data-tier-uniform={uniformRows ? "" : undefined}
      >
        {tiers.map((tier) => {
          const priceCents = effectivePrice(tier);
          const compareCents = effectiveCompare(tier);
          const savePct = computeSavingsPercent(priceCents, compareCents);
          const unitDivisor = tier.servings ?? tier.quantity;
          const unitLabel =
            showUnitPrice && unitDivisor > 0
              ? interpolate(tier.servings ? c.perServing : c.perUnit, {
                  price: formatMoney(Math.round(priceCents / unitDivisor), locale, currency),
                })
              : null;

          return (
            <SelectorCard key={tier.id} value={tier.id} disabled={tier.soldOut}>
              <SelectorCardIndicator />
              {tier.media ? <SelectorCardMedia>{tier.media}</SelectorCardMedia> : null}
              <SelectorCardContent>
                <SelectorCardTitle>{tier.title}</SelectorCardTitle>
                {tier.subtitle || savePct > 0 ? (
                  <SelectorCardDescription>
                    {tier.subtitle}
                    {savePct > 0 ? (
                      <PriceSavings>{interpolate(c.savePct, { pct: savePct })}</PriceSavings>
                    ) : null}
                  </SelectorCardDescription>
                ) : null}
              </SelectorCardContent>
              <SelectorCardAside align="start">
                <Price layout="stacked" align="end">
                  <PriceGroup>
                    {compareCents ? (
                      <PriceCompare label={c.compareAtLabel}>
                        {formatMoney(compareCents, locale, currency)}
                      </PriceCompare>
                    ) : null}
                    <PriceAmount>{formatMoney(priceCents, locale, currency)}</PriceAmount>
                  </PriceGroup>
                  {unitLabel ? <PriceUnit>{unitLabel}</PriceUnit> : null}
                </Price>
              </SelectorCardAside>
              {tier.freeGiftLabel ? (
                <SelectorCardFooter variant="muted">
                  <span data-slot="tier-selector-gift" part="tier-selector-gift">
                    <CheckIcon />
                    <span>{tier.freeGiftLabel}</span>
                  </span>
                </SelectorCardFooter>
              ) : null}
              {tier.soldOut ? (
                <SelectorCardLabel variant="neutral">{c.soldOut}</SelectorCardLabel>
              ) : tier.badge ? (
                <SelectorCardLabel>{tier.badge}</SelectorCardLabel>
              ) : null}
            </SelectorCard>
          );
        })}
      </SelectorGroup>

      {showCta && activeTier ? (
        <div data-slot="tier-selector-footer" part="tier-selector-footer">
          <Button
            type="submit"
            block
            size="xl"
            loading={loading || submitting}
            disabled={activeTier.soldOut}
          >
            <ButtonText>{activeTier.soldOut ? c.soldOut : c.addToCart}</ButtonText>
            {!activeTier.soldOut ? (
              <ButtonPrice
                compare={activeCompare ? formatMoney(activeCompare, locale, currency) : undefined}
                compareLabel={c.compareAtLabel}
              >
                <AnimatedPrice value={formatMoney(activePrice, locale, currency)} />
              </ButtonPrice>
            ) : null}
            {!activeTier.soldOut ? (
              <ButtonIcon position="end">
                <ArrowRightIcon />
              </ButtonIcon>
            ) : null}
          </Button>
          {trustItems.length > 0 ? (
            <ul role="list" data-slot="tier-selector-assurances" part="tier-selector-assurances">
              {trustItems.map((line) => (
                <li key={line} data-slot="tier-selector-assurance" part="tier-selector-assurance">
                  <CheckIcon />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </form>
    </CommerceScope>
  );
}

"use client";

import { useRef, useState, type ReactElement, type ReactNode } from "react";
import { CommerceScope } from "../primitives/_lib/scope";
import "./upsell-cart-drawer.css";
import {
  computeSavingsPercent,
  formatMoney,
  getCopy,
  interpolate,
  resolveLocale,
  type CommerceCopy,
  type SupportedLocale,
} from "../i18n/locales";
import { ArrowRightIcon } from "../primitives/_lib/icons";
import { Badge } from "../primitives/badge";
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from "../primitives/bottom-sheet";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import {
  FreeShippingProgress,
  FreeShippingProgressIcon,
  FreeShippingProgressMessage,
  FreeShippingProgressMeter,
} from "../primitives/free-shipping-progress";
import { AnimatedPrice, Price, PriceAmount, PriceCompare, PriceLabel } from "../primitives/price";
import {
  RewardProgress,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressStep,
} from "../primitives/reward-progress";

export interface CartLineItem {
  id: string;
  title: string;
  variant?: string;
  quantity: number;
  unitPriceCents: number;
  compareAtUnitCents?: number;
  media?: ReactNode;
}

export interface CartUpsellItem {
  id: string;
  title: string;
  subtitle?: string;
  priceCents: number;
  compareAtCents?: number;
  media?: ReactNode;
}

export interface CartMilestone {
  thresholdCents: number;
  label: string;
}

export interface UpsellCartDrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Optional trigger element to open the drawer. */
  trigger?: ReactNode;
  items: readonly CartLineItem[];
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemoveItem?: (id: string) => void;
  upsells?: readonly CartUpsellItem[];
  onAddUpsell?: (upsell: CartUpsellItem) => void;
  /** Free shipping threshold in cents (default 7500 = $75). */
  freeShippingThresholdCents?: number;
  /** Optional multi-milestone rewards (e.g., Free Shipping at $50 + Free Gift at $100). */
  milestones?: readonly CartMilestone[];
  locale?: SupportedLocale | string;
  currency?: string;
  copy?: Partial<CommerceCopy>;
  onCheckout?: (summary: { subtotalCents: number; savingsCents: number; itemCount: number }) => void | Promise<void>;
}

const ITEM_COUNT_LABELS: Record<SupportedLocale, { one: string; many: string }> = {
  en: { one: "1 item", many: "{n} items" },
  "pt-BR": { one: "1 item", many: "{n} itens" },
  es: { one: "1 artículo", many: "{n} artículos" },
  de: { one: "1 Artikel", many: "{n} Artikel" },
  fr: { one: "1 article", many: "{n} articles" },
};

/**
 * Slide-up DTC cart sheet with free-shipping or milestone progress bar,
 * accessible Item rows with QuantitySteppers, 1-click order bumps, live subtotal/savings
 * math, and full-width xl checkout CTA.
 */
/**
 * A milestone's status in the drawer's meter. The meter draws `current` as reached, so `current` is the highest stop
 * the subtotal has reached; stops below it are `complete` and stops above it `upcoming`. Thresholds run low to high.
 */
export function cartMilestoneStatus(subtotalCents: number, thresholdsCents: readonly number[], index: number) {
  const threshold = thresholdsCents[index];
  if (threshold === undefined || subtotalCents < threshold) return "upcoming";
  const next = thresholdsCents[index + 1];
  return next !== undefined && subtotalCents >= next ? "complete" : "current";
}

export function UpsellCartDrawer({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  items,
  onQuantityChange,
  onRemoveItem,
  upsells = [],
  onAddUpsell,
  freeShippingThresholdCents = 7500,
  milestones,
  locale = "en",
  currency,
  copy: copyOverrides,
  onCheckout,
}: UpsellCartDrawerProps) {
  const c = getCopy(locale, copyOverrides);
  const countLabels = ITEM_COUNT_LABELS[resolveLocale(locale)];
  const [checkingOut, setCheckingOut] = useState(false);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  const compareSubtotalCents = items.reduce(
    (sum, item) => sum + (item.compareAtUnitCents ?? item.unitPriceCents) * item.quantity,
    0,
  );
  const savingsCents = Math.max(0, compareSubtotalCents - subtotalCents);

  const freeShippingUnlocked = subtotalCents >= freeShippingThresholdCents;
  const shippingRemaining = Math.max(0, freeShippingThresholdCents - subtotalCents);

  const itemIds = new Set(items.map((i) => i.id));
  const availableUpsells = upsells.filter((u) => !itemIds.has(u.id));

  const itemSummary =
    itemCount === 0
      ? c.emptyCart
      : itemCount === 1
        ? countLabels.one
        : interpolate(countLabels.many, { n: itemCount });

  function handleRemove(id: string) {
    const idx = items.findIndex((item) => item.id === id);
    const neighbour = items[idx + 1] ?? items[idx - 1];
    if (neighbour) rowRefs.current[neighbour.id]?.focus();
    onRemoveItem?.(id);
  }

  async function handleCheckout() {
    if (items.length === 0 || !onCheckout) return;
    setCheckingOut(true);
    try {
      await onCheckout({ subtotalCents, savingsCents, itemCount });
    } finally {
      setCheckingOut(false);
    }
  }

  return (
    <CommerceScope>
      <BottomSheet open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? <BottomSheetTrigger render={trigger as ReactElement} /> : null}
      <BottomSheetContent closeLabel={c.close} handle data-upsell-cart="">
        <BottomSheetHeader>
          <BottomSheetTitle>{c.yourCart}</BottomSheetTitle>
          <BottomSheetDescription>{itemSummary}</BottomSheetDescription>
        </BottomSheetHeader>

        <BottomSheetBody>
          <div data-slot="upsell-cart-stack" part="upsell-cart-stack">
            {milestones && milestones.length > 0 ? (
              <div data-slot="upsell-cart-milestones" part="upsell-cart-milestones">
                <RewardProgress
                  layout="meter"
                  value={subtotalCents}
                  stops={milestones.map((m) => m.thresholdCents)}
                  aria-label={c.unlockReward}
                >
                  {milestones.map((m, idx) => {
                    const status = cartMilestoneStatus(subtotalCents, milestones.map((stop) => stop.thresholdCents), idx);
                    return (
                      <RewardProgressStep key={m.thresholdCents} status={status}>
                        <RewardProgressLabel>{m.label}</RewardProgressLabel>
                        <RewardProgressMarker />
                      </RewardProgressStep>
                    );
                  })}
                </RewardProgress>
              </div>
            ) : (
              <FreeShippingProgress variant="card" unlocked={freeShippingUnlocked}>
                <div data-slot="upsell-cart-shipping-row" part="upsell-cart-shipping-row">
                  <FreeShippingProgressIcon />
                  <FreeShippingProgressMessage>
                    {freeShippingUnlocked
                      ? c.freeShippingUnlocked
                      : interpolate(c.freeShippingRemaining, {
                          amount: formatMoney(shippingRemaining, locale, currency),
                        })}
                  </FreeShippingProgressMessage>
                </div>
                <FreeShippingProgressMeter
                  value={Math.min(subtotalCents, freeShippingThresholdCents)}
                  max={freeShippingThresholdCents}
                  aria-label={c.freeShipping}
                />
              </FreeShippingProgress>
            )}

            {items.length > 0 ? (
              <ItemGroup aria-label={c.yourCart}>
                {items.map((item) => {
                  const lineTotal = item.unitPriceCents * item.quantity;
                  const lineCompare =
                    item.compareAtUnitCents && item.compareAtUnitCents > item.unitPriceCents
                      ? item.compareAtUnitCents * item.quantity
                      : undefined;
                  return (
                    <Item
                      key={item.id}
                      tabIndex={-1}
                      ref={(node) => {
                        rowRefs.current[item.id] = node;
                      }}
                    >
                      {item.media ? <ItemMedia>{item.media}</ItemMedia> : null}
                      <ItemContent>
                        <ItemTitle>{item.title}</ItemTitle>
                        {item.variant ? <ItemDescription>{item.variant}</ItemDescription> : null}
                      </ItemContent>
                      <ItemActions>
                        <Price layout="stacked" align="end">
                          {lineCompare ? (
                            <PriceCompare label={c.compareAtLabel}>
                              {formatMoney(lineCompare, locale, currency)}
                            </PriceCompare>
                          ) : null}
                          <PriceAmount>{formatMoney(lineTotal, locale, currency)}</PriceAmount>
                        </Price>
                      </ItemActions>
                      <ItemFooter>
                        <QuantityStepper
                          size="sm"
                          label={item.title}
                          value={item.quantity}
                          min={onRemoveItem ? 1 : 0}
                          onValueChange={(qty) => {
                            if (qty <= 0) handleRemove(item.id);
                            else onQuantityChange?.(item.id, qty);
                          }}
                        />
                        {onRemoveItem ? (
                          <Button
                            type="button"
                            variant="link"
                            size="sm"
                            onClick={() => handleRemove(item.id)}
                          >
                            {c.remove}
                          </Button>
                        ) : null}
                      </ItemFooter>
                    </Item>
                  );
                })}
              </ItemGroup>
            ) : null}

            {availableUpsells.length > 0 ? (
              <div data-slot="upsell-cart-bumps" part="upsell-cart-bumps">
                <div data-slot="upsell-cart-bumps-heading" part="upsell-cart-bumps-heading">
                  {c.addToOrder}
                </div>
                <ItemGroup aria-label={c.addToOrder}>
                  {availableUpsells.map((upsell) => {
                    const pct = computeSavingsPercent(upsell.priceCents, upsell.compareAtCents);
                    return (
                      <Item key={upsell.id} size="sm" variant="outline">
                        {upsell.media ? <ItemMedia>{upsell.media}</ItemMedia> : null}
                        <ItemContent>
                          <ItemTitle>
                            {upsell.title}
                            {pct > 0 ? (
                              <Badge variant="sale" size="sm">
                                {interpolate(c.savePct, { pct })}
                              </Badge>
                            ) : null}
                          </ItemTitle>
                          {upsell.subtitle ? <ItemDescription>{upsell.subtitle}</ItemDescription> : null}
                          <Price size="sm">
                            {upsell.compareAtCents ? (
                              <PriceCompare label={c.compareAtLabel}>
                                {formatMoney(upsell.compareAtCents, locale, currency)}
                              </PriceCompare>
                            ) : null}
                            <PriceAmount>{formatMoney(upsell.priceCents, locale, currency)}</PriceAmount>
                          </Price>
                        </ItemContent>
                        <ItemActions>
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() => onAddUpsell?.(upsell)}
                          >
                            + {c.add}
                          </Button>
                        </ItemActions>
                      </Item>
                    );
                  })}
                </ItemGroup>
              </div>
            ) : null}
          </div>
        </BottomSheetBody>

        <BottomSheetFooter>
          {items.length > 0 ? (
            <div data-slot="upsell-cart-summary" part="upsell-cart-summary">
              {savingsCents > 0 ? (
                <div data-slot="upsell-cart-row" part="upsell-cart-row" data-emphasis="positive">
                  <span>{c.discount}</span>
                  <span>-{formatMoney(savingsCents, locale, currency)}</span>
                </div>
              ) : null}
              <div data-slot="upsell-cart-row" part="upsell-cart-row">
                <span>{c.shipping}</span>
                <span>{freeShippingUnlocked ? c.free : "—"}</span>
              </div>
              <div data-slot="upsell-cart-subtotal" part="upsell-cart-subtotal">
                <Price variant="display" align="between">
                  <PriceLabel emphasis="strong">{c.subtotal}</PriceLabel>
                  <PriceAmount>{formatMoney(subtotalCents, locale, currency)}</PriceAmount>
                </Price>
              </div>
              <Button
                type="button"
                block
                size="xl"
                loading={checkingOut}
                onClick={handleCheckout}
              >
                <ButtonText>{c.checkout}</ButtonText>
                <ButtonPrice
                  compare={savingsCents > 0 ? formatMoney(compareSubtotalCents, locale, currency) : undefined}
                  compareLabel={c.compareAtLabel}
                >
                  <AnimatedPrice value={formatMoney(subtotalCents, locale, currency)} />
                </ButtonPrice>
                <ButtonIcon position="end">
                  <ArrowRightIcon />
                </ButtonIcon>
              </Button>
            </div>
          ) : (
            <BottomSheetClose render={<Button variant="secondary" size="xl" block />}>
              {c.close}
            </BottomSheetClose>
          )}
        </BottomSheetFooter>
      </BottomSheetContent>
    </BottomSheet>
    </CommerceScope>
  );
}

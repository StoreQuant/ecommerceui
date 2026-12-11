"use client";

import { useState, type ComponentProps, type FormEvent } from "react";
import { CommerceScope } from "../primitives/_lib/scope";
import "./buy-box.css";
import {
  formatMoney,
  getCopy,
  interpolate,
  resolveLocale,
  type CommerceCopy,
  type SupportedLocale,
} from "../i18n/locales";
import { ArrowRightIcon, CheckIcon } from "../primitives/_lib/icons";
import { Badge } from "../primitives/badge";
import { Button, ButtonIcon, ButtonPrice, ButtonText } from "../primitives/button";
import { AnimatedPrice, Price, PriceAmount, PriceCompare, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "./selector";

export type BuyBoxPurchaseMode = "subscribe" | "once";

export interface BuyBoxQuantityOption {
  /** Number of units (e.g. 1, 2, 3). */
  quantity: number;
  /** Optional custom tile title (defaults to localized "{n} bag" / "{n} bags"). */
  title?: string;
  /** Base one-time unit price in cents before subscription discount. */
  unitPriceCents: number;
  /** Optional floating top-center edge label (e.g. "Best deal"). */
  badge?: string;
  soldOut?: boolean;
}

export interface BuyBoxAddOn {
  id: string;
  title: string;
  description?: string;
  /** One-time add-on price in cents. */
  priceCents: number;
}

export interface BuyBoxSelection {
  quantity: number;
  purchaseMode: BuyBoxPurchaseMode;
  addOnIncluded: boolean;
  unitPriceCents: number;
  subtotalCents: number;
  compareAtCents?: number;
  totalCents: number;
}

export interface BuyBoxProps extends Omit<ComponentProps<"form">, "onSubmit"> {
  /** Quantity tile options (defaults to 1, 2, 3 bags). */
  quantities?: readonly BuyBoxQuantityOption[];
  /** Unit suffix shown after per-unit price (defaults to localized "bag"). */
  unitLabel?: string;
  quantity?: number;
  defaultQuantity?: number;
  onQuantityChange?: (quantity: number) => void;
  /** Delivery cadence radio group (Subscribe vs Buy once). */
  showDelivery?: boolean;
  subscribeDiscountPct?: number;
  purchaseMode?: BuyBoxPurchaseMode;
  defaultPurchaseMode?: BuyBoxPurchaseMode;
  onPurchaseModeChange?: (mode: BuyBoxPurchaseMode) => void;
  /** Optional checkbox add-on card ("Add to your order"). Pass `null` to omit. */
  addOn?: BuyBoxAddOn | null;
  addOnChecked?: boolean;
  defaultAddOnChecked?: boolean;
  onAddOnChange?: (checked: boolean) => void;
  /** Optional trust assurances rendered beneath the primary CTA. */
  assurances?: readonly string[];
  loading?: boolean;
  locale?: SupportedLocale | string;
  currency?: string;
  copy?: Partial<CommerceCopy>;
  onAddToCart?: (selection: BuyBoxSelection) => void | Promise<void>;
}

interface BuyBoxLocaleStrings {
  delivery: string;
  subscribe: string;
  subscribeDescription: string;
  buyOnce: string;
  buyOnceDescription: string;
  bestDeal: string;
  unitSingular: string;
  unitPlural: string;
  defaultAddOnTitle: string;
  defaultAddOnDescription: string;
}

const BUY_BOX_STRINGS: Record<SupportedLocale, BuyBoxLocaleStrings> = {
  en: {
    delivery: "Delivery",
    subscribe: "Subscribe",
    subscribeDescription: "Every month. Cancel\u00A0anytime.",
    buyOnce: "Buy once",
    buyOnceDescription: "One delivery. No\u00A0subscription.",
    bestDeal: "Best deal",
    unitSingular: "bag",
    unitPlural: "bags",
    defaultAddOnTitle: "Coconut creamer",
    defaultAddOnDescription: "One-time purchase",
  },
  "pt-BR": {
    delivery: "Entrega",
    subscribe: "Assinar",
    subscribeDescription: "Todo mês. Cancele\u00A0quando\u00A0quiser.",
    buyOnce: "Compra única",
    buyOnceDescription: "Uma entrega. Sem\u00A0assinatura.",
    bestDeal: "Melhor oferta",
    unitSingular: "pacote",
    unitPlural: "pacotes",
    defaultAddOnTitle: "Creme de coco",
    defaultAddOnDescription: "Compra avulsa",
  },
  es: {
    delivery: "Entrega",
    subscribe: "Suscripción",
    subscribeDescription: "Cada mes. Cancela\u00A0cuando\u00A0quieras.",
    buyOnce: "Compra única",
    buyOnceDescription: "Un envío. Sin\u00A0suscripción.",
    bestDeal: "Mejor oferta",
    unitSingular: "bolsa",
    unitPlural: "bolsas",
    defaultAddOnTitle: "Crema de coco",
    defaultAddOnDescription: "Compra única",
  },
  de: {
    delivery: "Lieferung",
    subscribe: "Abonnieren",
    subscribeDescription: "Monatlich. Jederzeit\u00A0kündbar.",
    buyOnce: "Einmalig kaufen",
    buyOnceDescription: "Eine Lieferung. Kein\u00A0Abo.",
    bestDeal: "Top-Angebot",
    unitSingular: "Beutel",
    unitPlural: "Beutel",
    defaultAddOnTitle: "Kokos-Creamer",
    defaultAddOnDescription: "Einmaliger Kauf",
  },
  fr: {
    delivery: "Livraison",
    subscribe: "S'abonner",
    subscribeDescription: "Chaque mois. Annulez\u00A0à\u00A0tout\u00A0moment.",
    buyOnce: "Achat unique",
    buyOnceDescription: "Une livraison. Sans\u00A0abonnement.",
    bestDeal: "Meilleure offre",
    unitSingular: "sachet",
    unitPlural: "sachets",
    defaultAddOnTitle: "Crème de coco",
    defaultAddOnDescription: "Achat unique",
  },
};

function buildDefaultQuantities(bestDealLabel: string): readonly BuyBoxQuantityOption[] {
  return [
    { quantity: 1, unitPriceCents: 3595 },
    { quantity: 2, unitPriceCents: 2995 },
    { quantity: 3, unitPriceCents: 2495, badge: bestDealLabel },
  ];
}

/**
 * Canonical direct-response Buy Box: 3-tile horizontal quantity selector,
 * stacked Subscribe vs Buy Once delivery cards, optional checkbox order bump,
 * and full-width xl Add to Cart CTA with live animated total & trailing arrow.
 */
export function BuyBox({
  quantities: quantitiesProp,
  unitLabel,
  quantity: controlledQuantity,
  defaultQuantity,
  onQuantityChange,
  showDelivery = true,
  subscribeDiscountPct = 20,
  purchaseMode: controlledMode,
  defaultPurchaseMode = "subscribe",
  onPurchaseModeChange,
  addOn: addOnProp,
  addOnChecked: controlledAddOn,
  defaultAddOnChecked = false,
  onAddOnChange,
  assurances,
  loading = false,
  locale = "en",
  currency,
  copy: copyOverrides,
  onAddToCart,
  className,
  ...formProps
}: BuyBoxProps) {
  const resolvedLocale = resolveLocale(locale);
  const c = getCopy(locale, copyOverrides);
  const local = BUY_BOX_STRINGS[resolvedLocale];

  const quantities = quantitiesProp ?? buildDefaultQuantities(local.bestDeal);
  const resolvedAddOn: BuyBoxAddOn | null =
    addOnProp === undefined
      ? {
          id: "addon-default",
          title: local.defaultAddOnTitle,
          description: local.defaultAddOnDescription,
          priceCents: 800,
        }
      : addOnProp;

  const fallbackQuantity =
    defaultQuantity ??
    quantities[1]?.quantity ??
    quantities.find((q) => !q.soldOut)?.quantity ??
    quantities[0]?.quantity ??
    1;

  const [internalQuantity, setInternalQuantity] = useState<number>(fallbackQuantity);
  const [internalMode, setInternalMode] = useState<BuyBoxPurchaseMode>(defaultPurchaseMode);
  const [internalAddOn, setInternalAddOn] = useState<boolean>(defaultAddOnChecked);
  const [submitting, setSubmitting] = useState(false);

  const selectedQuantity = controlledQuantity ?? internalQuantity;
  const activeMode: BuyBoxPurchaseMode = showDelivery ? (controlledMode ?? internalMode) : "once";
  const isAddOnChecked = resolvedAddOn ? (controlledAddOn ?? internalAddOn) : false;

  const setQuantity = (nextValue: string) => {
    const parsed = Number(nextValue);
    if (!Number.isFinite(parsed)) return;
    if (controlledQuantity === undefined) setInternalQuantity(parsed);
    onQuantityChange?.(parsed);
  };

  const setMode = (nextValue: string) => {
    const typed: BuyBoxPurchaseMode = nextValue === "once" ? "once" : "subscribe";
    if (controlledMode === undefined) setInternalMode(typed);
    onPurchaseModeChange?.(typed);
  };

  const setAddOnChecked = (checked: boolean) => {
    if (controlledAddOn === undefined) setInternalAddOn(checked);
    onAddOnChange?.(checked);
  };

  const activeOption =
    quantities.find((q) => q.quantity === selectedQuantity) ?? quantities[0];
  const discountFactor = activeMode === "subscribe" ? 1 - subscribeDiscountPct / 100 : 1;
  const baseBoxCents = activeOption ? activeOption.unitPriceCents * activeOption.quantity : 0;
  const subscribedBoxCents = Math.round(baseBoxCents * (1 - subscribeDiscountPct / 100));
  const effectiveBoxCents = activeMode === "subscribe" ? subscribedBoxCents : baseBoxCents;
  const addOnCents = resolvedAddOn && isAddOnChecked ? resolvedAddOn.priceCents : 0;
  const finalTotalCents = effectiveBoxCents + addOnCents;
  const compareTotalCents =
    activeMode === "subscribe" && subscribeDiscountPct > 0
      ? baseBoxCents + addOnCents
      : undefined;

  const suffixUnit = unitLabel ?? local.unitSingular;
  const columns = quantities.length === 2 ? 2 : quantities.length >= 4 ? 4 : 3;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeOption || activeOption.soldOut || !onAddToCart) return;
    setSubmitting(true);
    try {
      await onAddToCart({
        quantity: activeOption.quantity,
        purchaseMode: activeMode,
        addOnIncluded: isAddOnChecked,
        unitPriceCents: Math.round(activeOption.unitPriceCents * discountFactor),
        subtotalCents: effectiveBoxCents,
        compareAtCents: compareTotalCents,
        totalCents: finalTotalCents,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CommerceScope>
      <form
        data-slot="buy-box"
        part="buy-box"
      className={className}
      onSubmit={handleSubmit}
      {...formProps}
    >
      <fieldset data-slot="buy-box-section" part="buy-box-section">
        <legend data-slot="buy-box-legend" part="buy-box-legend">
          {c.quantity}
        </legend>
        <SelectorGroup
          name="quantity"
          value={String(selectedQuantity)}
          onValueChange={setQuantity}
          layout="grid"
          columns={columns}
          data-buy-box-tiles=""
        >
          {quantities.map((opt) => {
            const tileTitle =
              opt.title ??
              `${opt.quantity} ${opt.quantity === 1 ? (unitLabel ?? local.unitSingular) : (unitLabel ? `${unitLabel}s` : local.unitPlural)}`;
            const tileUnitCents = Math.round(opt.unitPriceCents * discountFactor);
            return (
              <SelectorCard
                key={opt.quantity}
                value={String(opt.quantity)}
                orientation="column"
                disabled={opt.soldOut}
              >
                <SelectorCardIndicator hidden />
                <SelectorCardContent justify="center">
                  <SelectorCardTitle>{tileTitle}</SelectorCardTitle>
                </SelectorCardContent>
                <SelectorCardAside>
                  <Price variant="display" size="sm" align="center">
                    <PriceAmount>
                      {formatMoney(tileUnitCents, locale, currency)}
                      <PriceSuffix>/{suffixUnit}</PriceSuffix>
                    </PriceAmount>
                  </Price>
                </SelectorCardAside>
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
      </fieldset>

      {showDelivery ? (
        <fieldset data-slot="buy-box-section" part="buy-box-section">
          <legend data-slot="buy-box-legend" part="buy-box-legend">
            {local.delivery}
          </legend>
          <SelectorGroup name="purchase" value={activeMode} onValueChange={setMode}>
            <SelectorCard value="subscribe">
              <SelectorCardIndicator />
              <SelectorCardContent>
                <SelectorCardTitle>
                  {local.subscribe}
                  {subscribeDiscountPct > 0 ? (
                    <Badge variant="solid" size="sm">
                      {interpolate(c.savePct, { pct: subscribeDiscountPct })}
                    </Badge>
                  ) : null}
                </SelectorCardTitle>
                <SelectorCardDescription>{local.subscribeDescription}</SelectorCardDescription>
              </SelectorCardContent>
              <SelectorCardAside>
                <Price layout="stacked" align="end">
                  {subscribeDiscountPct > 0 ? (
                    <PriceCompare label={c.compareAtLabel}>
                      {formatMoney(baseBoxCents, locale, currency)}
                    </PriceCompare>
                  ) : null}
                  <PriceAmount>{formatMoney(subscribedBoxCents, locale, currency)}</PriceAmount>
                </Price>
              </SelectorCardAside>
            </SelectorCard>

            <SelectorCard value="once">
              <SelectorCardIndicator />
              <SelectorCardContent>
                <SelectorCardTitle>{local.buyOnce}</SelectorCardTitle>
                <SelectorCardDescription>{local.buyOnceDescription}</SelectorCardDescription>
              </SelectorCardContent>
              <SelectorCardAside>
                <Price align="end">
                  <PriceAmount>{formatMoney(baseBoxCents, locale, currency)}</PriceAmount>
                </Price>
              </SelectorCardAside>
            </SelectorCard>
          </SelectorGroup>
        </fieldset>
      ) : null}

      {resolvedAddOn ? (
        <fieldset data-slot="buy-box-section" part="buy-box-section">
          <legend data-slot="buy-box-legend" part="buy-box-legend">
            {c.addToOrder}
          </legend>
          <SelectorCard
            type="checkbox"
            name="addon"
            value={resolvedAddOn.id}
            checked={isAddOnChecked}
            onCheckedChange={setAddOnChecked}
          >
            <SelectorCardIndicator />
            <SelectorCardContent>
              <SelectorCardTitle>{resolvedAddOn.title}</SelectorCardTitle>
              {resolvedAddOn.description ? (
                <SelectorCardDescription>{resolvedAddOn.description}</SelectorCardDescription>
              ) : null}
            </SelectorCardContent>
            <SelectorCardAside>
              <Price align="end">
                <PriceAmount>+{formatMoney(resolvedAddOn.priceCents, locale, currency)}</PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCard>
        </fieldset>
      ) : null}

      <div data-slot="buy-box-footer" part="buy-box-footer">
        <Button
          type="submit"
          block
          size="xl"
          loading={loading || submitting}
          disabled={activeOption?.soldOut}
        >
          <ButtonText>{activeOption?.soldOut ? c.soldOut : c.addToCart}</ButtonText>
          {!activeOption?.soldOut ? (
            <ButtonPrice
              compare={compareTotalCents ? formatMoney(compareTotalCents, locale, currency) : undefined}
              compareLabel={c.compareAtLabel}
            >
              <AnimatedPrice value={formatMoney(finalTotalCents, locale, currency)} />
            </ButtonPrice>
          ) : null}
          {!activeOption?.soldOut ? (
            <ButtonIcon position="end">
              <ArrowRightIcon />
            </ButtonIcon>
          ) : null}
        </Button>

        {assurances && assurances.length > 0 ? (
          <ul role="list" data-slot="buy-box-assurances" part="buy-box-assurances">
            {assurances.map((text) => (
              <li key={text} data-slot="buy-box-assurance" part="buy-box-assurance">
                <CheckIcon />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </form>
    </CommerceScope>
  );
}

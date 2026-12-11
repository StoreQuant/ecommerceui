"use client";

import { useId, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { formatMoney, getCopy, interpolate, type CommerceCopy, type SupportedLocale } from "../i18n/locales";
import { CommerceScope } from "../primitives/_lib/scope";
import "./bundle-builder.css";
import { Button, ButtonCounter, ButtonDescription, ButtonPrice, ButtonText } from "../primitives/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";
import { Item, ItemActions, ItemContent, ItemGroup, ItemInfo, ItemMedia, ItemTag, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Rating } from "../primitives/rating";
import { AnimatedPrice } from "../primitives/price";
import {
  RewardProgress,
  RewardProgressBadge,
  RewardProgressLabel,
  RewardProgressMarker,
  RewardProgressNote,
  RewardProgressStep,
} from "../primitives/reward-progress";

export interface BundleSku {
  id: string;
  name: string;
  description?: string;
  tag?: string;
  rating?: number;
  reviewCount?: string;
  details?: ReactNode;
  media?: ReactNode;
  soldOut?: boolean;
}

export interface BundleTierStop {
  minItems: number;
  unitPriceCents: number;
  badge?: string;
  label?: string;
}

export interface BundleBuilderProps extends Omit<ComponentProps<"form">, "onSubmit"> {
  items: readonly BundleSku[];
  tiers: readonly BundleTierStop[];
  initialCounts?: Record<string, number>;
  layout?: "grid" | "list";
  columns?: 2 | 3;
  heading?: string;
  locale?: SupportedLocale | string;
  currency?: string;
  copy?: Partial<CommerceCopy>;
  onAddBundle?: (selection: {
    counts: Record<string, number>;
    totalItems: number;
    unitPriceCents: number;
    totalCents: number;
  }) => void | Promise<void>;
}

function formatReviewCount(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  return trimmed.startsWith("(") && trimmed.endsWith(")") ? trimmed : `(${trimmed})`;
}

/** Splits "{price} / unit" around "/" with a <wbr> so narrow phone meter columns break cleanly under the price. */
function renderUnitNote(formatted: string): ReactNode {
  const slashIndex = formatted.indexOf("/");
  if (slashIndex <= 0) return formatted;
  const before = formatted.slice(0, slashIndex).trimEnd();
  const after = `/${formatted.slice(slashIndex + 1).trimStart()}`;
  return (
    <>
      {before}
      <wbr />
      {after}
    </>
  );
}

/**
 * Multi-SKU "Build Your Box" selector with live tier unlock meter,
 * quantity clamping up to max capacity, and dynamic savings CTA.
 */
export function BundleBuilder({
  items,
  tiers,
  initialCounts = {},
  layout = "grid",
  columns = 3,
  heading,
  locale = "en",
  currency,
  copy: copyOverrides,
  onAddBundle,
  className,
  ...formProps
}: BundleBuilderProps) {
  const c = getCopy(locale, copyOverrides);
  const headingId = useId();
  const [counts, setCounts] = useState<Record<string, number>>(initialCounts);
  const [submitting, setSubmitting] = useState(false);

  const sortedTiers = [...tiers].sort((a, b) => a.minItems - b.minItems);
  const minRequired = sortedTiers[0]?.minItems ?? 1;
  const maxCapacity = sortedTiers[sortedTiers.length - 1]?.minItems ?? 12;

  const totalItems = Object.values(counts).reduce((sum, qty) => sum + qty, 0);
  const reachedTier = sortedTiers.filter((t) => t.minItems <= totalItems).at(-1);
  const nextTier = sortedTiers.find((t) => t.minItems > totalItems);
  const baseUnitCents = sortedTiers[0]?.unitPriceCents ?? 0;
  const activeUnitCents = (reachedTier ?? sortedTiers[0])?.unitPriceCents ?? 0;

  const ready = totalItems >= minRequired;
  const full = totalItems >= maxCapacity;
  const totalCents = totalItems * activeUnitCents;
  const compareCents = activeUnitCents < baseUnitCents ? totalItems * baseUnitCents : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || !onAddBundle) return;
    setSubmitting(true);
    try {
      await onAddBundle({ counts, totalItems, unitPriceCents: activeUnitCents, totalCents });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CommerceScope>
      <form
        data-slot="bundle-builder"
        part="bundle-builder"
      className={className}
      onSubmit={handleSubmit}
      {...formProps}
    >
      <div data-slot="bundle-builder-header" part="bundle-builder-header">
        <div data-slot="bundle-builder-heading-row" part="bundle-builder-heading-row">
          <span id={headingId} data-slot="bundle-builder-title" part="bundle-builder-title">
            {heading ?? c.buildYourBox}
          </span>
          <span role="status" data-slot="bundle-builder-count" part="bundle-builder-count">
            {interpolate(c.itemsSelected, { count: totalItems, total: maxCapacity })}
          </span>
        </div>

        <RewardProgress
          layout="meter"
          value={totalItems}
          stops={sortedTiers.map((t) => t.minItems)}
          aria-label={heading ?? c.buildYourBox}
        >
          {sortedTiers.map((tier) => (
            <RewardProgressStep
              key={tier.minItems}
              status={tier === reachedTier ? "current" : tier.minItems < totalItems ? "complete" : "upcoming"}
            >
              {tier.badge ? <RewardProgressBadge>{tier.badge}</RewardProgressBadge> : null}
              <RewardProgressLabel>{tier.label ?? `${tier.minItems}`}</RewardProgressLabel>
              <RewardProgressMarker />
              <RewardProgressNote>
                {renderUnitNote(
                  interpolate(c.perUnit, { price: formatMoney(tier.unitPriceCents, locale, currency) }),
                )}
              </RewardProgressNote>
            </RewardProgressStep>
          ))}
        </RewardProgress>
      </div>

      <ItemGroup
        layout={layout}
        columns={layout === "grid" ? columns : undefined}
        aria-labelledby={headingId}
      >
        {items.map((sku) => {
          const count = counts[sku.id] ?? 0;
          const maxForSku = count + Math.max(0, maxCapacity - totalItems);
          const reviewBadge = formatReviewCount(sku.reviewCount);
          const detailsDialog = sku.details ? (
            <Dialog>
              <DialogTrigger render={<ItemInfo label={`${sku.name}`} />} />
              <DialogContent closeLabel={c.close}>
                <DialogHeader>
                  <DialogTitle>{sku.name}</DialogTitle>
                  {sku.description ? <DialogDescription>{sku.description}</DialogDescription> : null}
                </DialogHeader>
                <DialogBody>{sku.details}</DialogBody>
              </DialogContent>
            </Dialog>
          ) : null;

          return (
            <Item key={sku.id} selected={count > 0} disabled={sku.soldOut}>
              {sku.tag ? <ItemTag>{sku.tag}</ItemTag> : null}
              {sku.media ? (
                <ItemMedia>
                  {sku.media}
                  {detailsDialog}
                </ItemMedia>
              ) : null}
              <ItemContent>
                <ItemTitle>
                  {sku.name}
                  {!sku.media ? detailsDialog : null}
                </ItemTitle>
                {sku.rating !== undefined ? (
                  <Rating
                    size="sm"
                    count={reviewBadge}
                    label={`${sku.rating.toFixed(1)} / 5`}
                  >
                    {sku.rating.toFixed(1)}
                  </Rating>
                ) : null}
              </ItemContent>
              <ItemActions>
                <QuantityStepper
                  variant="add"
                  size="sm"
                  label={sku.name}
                  name={sku.id}
                  value={count}
                  max={maxForSku}
                  limitDescription={c.boxFull}
                  disabled={sku.soldOut}
                  addLabel={sku.soldOut ? c.soldOut : full && count === 0 ? c.boxFull : c.add}
                  onValueChange={(next) => setCounts((prev) => ({ ...prev, [sku.id]: next }))}
                />
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>

      <Button type="submit" block size="xl" inactive={!ready} loading={submitting}>
        <ButtonText>
          {ready
            ? c.addToCart
            : totalItems === 0
              ? interpolate(c.chooseAtLeast, { n: minRequired })
              : interpolate(c.addMoreToUnlock, {
                  n: minRequired - totalItems,
                  reward: interpolate(c.perUnit, {
                    price: formatMoney(baseUnitCents, locale, currency),
                  }),
                })}
          {ready ? (
            <ButtonDescription>
              {nextTier
                ? interpolate(c.addMoreToUnlock, {
                    n: nextTier.minItems - totalItems,
                    reward: interpolate(c.perUnit, {
                      price: formatMoney(nextTier.unitPriceCents, locale, currency),
                    }),
                  })
                : c.boxFull}
            </ButtonDescription>
          ) : null}
        </ButtonText>
        {ready ? (
          <ButtonPrice
            compare={compareCents ? formatMoney(compareCents, locale, currency) : undefined}
            compareLabel={c.compareAtLabel}
          >
            <AnimatedPrice value={formatMoney(totalCents, locale, currency)} />
          </ButtonPrice>
        ) : (
          <ButtonCounter
            position="end"
            label={interpolate(c.itemsSelected, { count: totalItems, total: minRequired })}
          >
            {totalItems}/{minRequired}
          </ButtonCounter>
        )}
      </Button>
    </form>
    </CommerceScope>
  );
}

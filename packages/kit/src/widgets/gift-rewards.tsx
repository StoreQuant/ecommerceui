"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { Button } from "../primitives/button";
import { useEntered } from "../primitives/_lib/changes";
import { CommerceScope } from "../primitives/_lib/scope";
import "./gift-rewards.css";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogEyebrow,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
} from "../primitives/dialog";
import { Gift, GiftInfo, GiftList, GiftMedia, GiftStatus, GiftTitle } from "./gift";
import { CheckIcon, LockIcon } from "../primitives/_lib/icons";

export type GiftReward = {
  key: string;
  label: string;
  description: string;
  /** Formatted value, such as "$24.95 value". */
  value: string;
  status: string;
  unlocked: boolean;
  media?: ReactNode;
  /** What the shopper must do, or confirmation that the gift is included. */
  eligibility: string;
  valueNote?: string | undefined;
};

/** Anything else (`className`, `id`, `style`, a data attribute) goes to the root `<div>`. */
export type GiftRewardsProps = Omit<ComponentProps<"div">, "children"> & {
  gifts: readonly GiftReward[];
  hint?: string | undefined;
  label?: string | undefined;
  eyebrow?: string | undefined;
  closeLabel?: string | undefined;
  /** The words on the dialog's button, which only closes it. Default “Got it”. */
  dismissLabel?: string | undefined;
  /** @deprecated The earlier name of `dismissLabel`, read when `dismissLabel` is not given. */
  continueLabel?: string | undefined;
  detailsLabel?: string | undefined;
};

/**
 * Block: a gift grid whose tiles open their details. Composed from `GiftList`, `Gift` and
 * `Dialog`; it holds no thresholds, purchase types or currency rules.
 */
export function GiftRewards({
  gifts,
  hint,
  label = "Rewards",
  eyebrow = "Gift details",
  closeLabel = "Close gift details",
  dismissLabel,
  continueLabel,
  detailsLabel = "View details",
  className,
  ...props
}: GiftRewardsProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const active = activeKey === null ? undefined : gifts.find((item) => item.key === activeKey);
  // The last gift opened stays in the popup while the dialog animates closed, even once it has left `gifts`.
  const [gift, setGift] = useState<GiftReward | undefined>(undefined);
  if (active && active !== gift) setGift(active);
  // A gift that leaves `gifts` while it is open closes its dialog for good: a gift with that key coming back later
  // does not reopen it without a click.
  if (activeKey !== null && !active) setActiveKey(null);
  // Gifts that unlock together reveal one after another, in list order.
  const newlyUnlocked = useEntered(gifts.filter((g) => g.unlocked).map((g) => g.key));
  return (
    <CommerceScope>
      <div data-slot="gift-rewards" part="gift-rewards" className={className} {...props}>
      {hint ? (
        <p data-slot="gift-rewards-hint" part="gift-rewards-hint" role="status">
          {hint}
        </p>
      ) : null}
      <GiftList aria-label={label}>
        {gifts.map((item) => (
          <Gift
            key={item.key}
            unlocked={item.unlocked}
            revealDelay={Math.max(0, newlyUnlocked.indexOf(item.key))}
            aria-haspopup="dialog"
            aria-label={`${item.label}, ${item.status}. ${detailsLabel}`}
            onClick={() => setActiveKey(item.key)}
          >
            <GiftMedia>{item.media}</GiftMedia>
            <GiftInfo />
            <GiftTitle>{item.label}</GiftTitle>
            <GiftStatus>{item.status}</GiftStatus>
          </Gift>
        ))}
      </GiftList>
      <Dialog open={!!active} onOpenChange={(open) => (open ? undefined : setActiveKey(null))}>
        <DialogContent closeLabel={closeLabel}>
          {gift ? (
            <>
              {gift.media ? <DialogMedia>{gift.media}</DialogMedia> : null}
              <DialogHeader>
                <DialogEyebrow>{eyebrow}</DialogEyebrow>
                <DialogTitle>{gift.label}</DialogTitle>
                <DialogDescription>{gift.description}</DialogDescription>
              </DialogHeader>
              <DialogBody>
                <div data-slot="gift-rewards-value" part="gift-rewards-value" data-unlocked={gift.unlocked || undefined}>
                  <span data-slot="gift-rewards-value-amount" part="gift-rewards-value-amount">{gift.value}</span>
                  {gift.valueNote ? (
                    <strong data-slot="gift-rewards-value-note" part="gift-rewards-value-note">{gift.valueNote}</strong>
                  ) : null}
                </div>
                <p data-slot="gift-rewards-eligibility" part="gift-rewards-eligibility" data-unlocked={gift.unlocked || undefined}>
                  {gift.unlocked ? <CheckIcon /> : <LockIcon />}
                  <span>{gift.eligibility}</span>
                </p>
              </DialogBody>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary" />}>{dismissLabel ?? continueLabel ?? "Got it"}</DialogClose>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
    </CommerceScope>
  );
}

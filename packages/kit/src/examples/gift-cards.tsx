"use client";

import { Button } from "../primitives/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogEyebrow,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../primitives/dialog";
import {
  Gift,
  GiftBadge,
  GiftInfo,
  GiftList,
  GiftMedia,
  GiftStatus,
  GiftTitle,
  type GiftBadgeProps,
} from "../widgets/gift";
import { useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const previews = [
  { label: "Full badge", props: { badge: "full" } },
  { label: "Top badge", props: { badge: "top" } },
  { label: "Bottom badge", props: { badge: "bottom" } },
  { label: "No badge", props: { badge: "none" } },
  { label: "Four, square", props: { badge: "top", count: 4, media: "square" } },
];

// Each gift unlocks one bag later than the one before it, and the order holds one bag: only the first is unlocked.
const gifts = [
  { name: "Recipe cards", price: 995, about: "Twelve ways to brew a better cup." },
  { name: "Shaker bottle", price: 1295, about: "Leak-proof, dishwasher safe, 600 ml." },
  { name: "Insulated tumbler", price: 2495, about: "Keeps coffee hot for six hours." },
  { name: "Travel tin", price: 795, about: "Holds a week of servings and fits a jacket pocket." },
];

/** Dashed gift cards with free badges that open a details dialog on click. */
export default function GiftCards({
  badge = "full",
  count = 3,
  media = "landscape",
}: {
  badge?: GiftBadgeProps["position"] | "none";
  count?: number;
  media?: "square" | "landscape";
}) {
  const [open, setOpen] = useState(false);
  // The last gift opened stays in the dialog while it closes.
  const [shown, setShown] = useState(0);
  const gift = gifts[shown]!;
  const hint = (index: number) => `${index + 1}+ bags`;
  return (
    <div style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <GiftList variant="card" media={media} aria-label="Free gifts with your order">
        {gifts.slice(0, count).map((item, index) => {
          const unlocked = index === 0;
          return (
            <Gift
              key={item.name}
              unlocked={unlocked}
              aria-haspopup="dialog"
              aria-label={`${item.name}, ${unlocked ? `free, usually ${money(item.price)}` : `unlocks with ${hint(index)}`}. View details`}
              onClick={() => {
                setShown(index);
                setOpen(true);
              }}
            >
              <GiftTitle>{item.name}</GiftTitle>
              {badge !== "none" ? (
                <GiftBadge position={badge} compare={money(item.price)}>
                  Free
                </GiftBadge>
              ) : null}
              <GiftMedia>
                <Placeholder ratio={media === "square" ? "square-1x1" : "landscape-3x2"} />
              </GiftMedia>
              <GiftInfo />
              {unlocked ? null : <GiftStatus>{hint(index)}</GiftStatus>}
            </Gift>
          );
        })}
      </GiftList>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent closeLabel="Close gift details">
          <DialogHeader>
            <DialogEyebrow>{shown === 0 ? "Free with your order" : `Unlocks with ${hint(shown)}`}</DialogEyebrow>
            <DialogTitle>{gift.name}</DialogTitle>
            <DialogDescription>
              {gift.about} Usually {money(gift.price)}.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Got it</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

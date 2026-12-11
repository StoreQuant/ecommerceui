"use client";

import { QuantityStepper } from "../primitives/quantity-stepper";
import {
  Gift,
  GiftBadge,
  GiftChoice,
  GiftList,
  GiftMedia,
  GiftPanel,
  GiftStatus,
  GiftTitle,
  type GiftListProps,
} from "../widgets/gift";
import { useId, useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const ownsForm = true;

export const previews = [
  { label: "Up to two", props: { max: 2 } },
  { label: "One gift", props: { max: 1 } },
  { label: "Cards", props: { max: 2, look: "card" } },
  { label: "List", props: { max: 2, look: "list" } },
];

const gifts = [
  { value: "recipes", name: "Recipe cards", price: 995, min: 1 },
  { value: "mystery", name: "Mystery gift", price: 1495, min: 2 },
  { value: "shaker", name: "Shaker bottle", price: 1295, min: 2 },
  { value: "tumbler", name: "Insulated tumbler", price: 2495, min: 3 },
];

/**
 * Free gifts the shopper chooses among those the order has unlocked; the form submits `gift=<value>` per choice.
 * The stepper stands in for the product page's own quantity: take a bag out and a chosen gift that locks is dropped.
 */
export default function GiftChoiceExample({ max = 2, look = "tile" }: { max?: number; look?: GiftListProps["variant"] }) {
  const [bags, setBags] = useState(2);
  const [chosen, setChosen] = useState<string[]>(["recipes"]);
  const id = useId();
  const full = max > 1 && chosen.length >= max;
  const list = (
    <GiftList variant={look}>
      {gifts.map((gift) => {
        const unlocked = bags >= gift.min;
        const picked = chosen.includes(gift.value);
        // Why a gift cannot be taken right now: the order is too small, or the limit is reached.
        const reason = !unlocked ? `${gift.min}+ bags` : full && !picked ? "Limit reached" : null;
        const title = <GiftTitle>{gift.name}</GiftTitle>;
        const art = (
          <GiftMedia>
            <Placeholder ratio={look === "list" ? "square-1x1" : "landscape-3x2"} />
          </GiftMedia>
        );
        const price = (
          <GiftBadge position="top" compare={money(gift.price)}>
            Free
          </GiftBadge>
        );
        // The parts are read in this order, so the name comes first; a card places each part itself, wherever it is
        // written.
        return (
          <Gift key={gift.value} value={gift.value} unlocked={unlocked}>
            {look === "card" ? (
              <>
                {title}
                {price}
                {art}
                {reason ? <GiftStatus>{reason}</GiftStatus> : null}
              </>
            ) : look === "list" ? (
              <>
                {art}
                {title}
                {reason ? <GiftStatus>{reason}</GiftStatus> : price}
              </>
            ) : (
              <>
                {art}
                {title}
                <GiftStatus>{reason ?? (picked ? "Chosen" : "Free")}</GiftStatus>
              </>
            )}
          </Gift>
        );
      })}
    </GiftList>
  );
  return (
    <form style={{ display: "grid", gap: "var(--cui-space-4)" }} onSubmit={(event) => event.preventDefault()}>
      <div style={{ display: "grid", gap: "var(--cui-space-3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "var(--cui-space-3)" }}>
          <span id={`${id}-label`} style={{ fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-semibold)" }}>
            {max === 1 ? "Choose a free gift" : `Choose up to ${max} free gifts`}
          </span>
          <span role="status" style={{ flex: "none", fontSize: "var(--cui-text-xs)", color: "var(--cui-muted-foreground)" }}>
            {chosen.length} of {max} chosen
          </span>
        </div>
        <GiftChoice name="gift" max={max} value={chosen} onValueChange={setChosen} aria-labelledby={`${id}-label`}>
          {look === "list" ? <GiftPanel>{list}</GiftPanel> : list}
        </GiftChoice>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--cui-space-3)" }}>
        <label htmlFor={`${id}-bags`} style={{ fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-medium)" }}>
          Bags in your order
        </label>
        <QuantityStepper id={`${id}-bags`} label="Bags" name="quantity" value={bags} min={1} max={3} onValueChange={setBags} />
      </div>
    </form>
  );
}

"use client";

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
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemInfo,
  ItemMedia,
  ItemTag,
  ItemTitle,
} from "../primitives/item";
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
import { useId, useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const ownsForm = true;

type Product = {
  handle: string;
  name: string;
  description: string;
  rating: string;
  reviews: string;
  nutrition: string;
  allergens: string;
  tag?: string;
  soldOut?: boolean;
};

const PRODUCTS: Product[] = [
  {
    handle: "cherry-pie",
    name: "Cherry Pie",
    description: "Tart cherries, buttery crust",
    rating: "4.8",
    reviews: "8,242",
    nutrition: "12 g protein, 6 g fiber and 190 calories a bar.",
    allergens: "Contains milk, wheat and almonds.",
    tag: "Best seller",
  },
  {
    handle: "cookies-cream",
    name: "Cookies & Cream",
    description: "Cocoa cookie, sweet cream",
    rating: "4.7",
    reviews: "5,310",
    nutrition: "12 g protein, 5 g fiber and 200 calories a bar.",
    allergens: "Contains milk, wheat and soy.",
  },
  {
    handle: "cinnamon-roll",
    name: "Cinnamon Roll",
    description: "Brown sugar and cinnamon swirl",
    rating: "4.6",
    reviews: "3,184",
    nutrition: "11 g protein, 6 g fiber and 190 calories a bar.",
    allergens: "Contains milk and wheat.",
  },
  {
    handle: "maple-pecan",
    name: "Maple Pecan",
    description: "Maple syrup, roasted pecans",
    rating: "4.6",
    reviews: "1,938",
    nutrition: "11 g protein, 5 g fiber and 210 calories a bar.",
    allergens: "Contains milk, wheat and pecans.",
    soldOut: true,
  },
];

// What a bar costs by how many the box holds. The first tier is the smallest box sold and the last is a full one.
const TIERS = [
  { bars: 4, each: 325 },
  { bars: 8, each: 295 },
  { bars: 12, each: 275, badge: "Best deal" },
];
const SMALLEST = 4;
const FULL = 12;

const STARTED: Record<string, number> = { "cherry-pie": 3, "cinnamon-roll": 2 };
const FILLED: Record<string, number> = { "cherry-pie": 6, "cookies-cream": 4, "cinnamon-roll": 2 };

export const previews = [
  { label: "Empty box", props: { box: {} } },
  { label: "5 bars", props: { box: STARTED } },
  { label: "Full box", props: { box: FILLED } },
];

// The line over the box: its name at the start and how full it is at the end, on one baseline.
const heading = { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--cui-space-3)" } as const;
const title = { fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-bold)" } as const;
const filled = { color: "var(--cui-muted-foreground)", fontSize: "var(--cui-text-sm)" } as const;

const bars = (count: number) => (count === 1 ? "bar" : "bars");

/** A build-your-box list with a price ladder, per-flavor steppers, detail dialogs and an animated buy button. */
export default function BundleBuilderList({ box = {} }: { box?: Record<string, number> }) {
  const [counts, setCounts] = useState(box);
  const name = useId();
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  // The tier the box has reached sets the price of every bar in it; before the first tier a bar costs that tier's price.
  const reached = TIERS.filter((tier) => tier.bars <= total).at(-1);
  const next = TIERS.find((tier) => tier.bars > total);
  const each = (reached ?? TIERS[0]!).each;
  const ready = total >= SMALLEST;
  const full = total >= FULL;
  return (
    <form style={{ display: "grid", gap: "var(--cui-space-4)" }} onSubmit={(event) => event.preventDefault()}>
      <div style={{ display: "grid", gap: "var(--cui-space-2)" }}>
        <div style={heading}>
          <span id={name} style={title}>
            Build your box
          </span>
          <span role="status" style={filled}>
            {total} of {FULL} bars
          </span>
        </div>
        <RewardProgress layout="meter" value={total} stops={TIERS.map((tier) => tier.bars)} aria-label="Price per bar">
          {TIERS.map((tier) => (
            <RewardProgressStep key={tier.bars} status={tier === reached ? "current" : tier.bars < total ? "complete" : "upcoming"}>
              {tier.badge ? <RewardProgressBadge>{tier.badge}</RewardProgressBadge> : null}
              <RewardProgressLabel>{tier.bars} bars</RewardProgressLabel>
              <RewardProgressMarker />
              {/* The wbr is where a column narrower than the price breaks the line: the unit drops under the amount. */}
              <RewardProgressNote>
                {money(tier.each, 2)}
                <wbr />
                /bar
              </RewardProgressNote>
            </RewardProgressStep>
          ))}
        </RewardProgress>
      </div>
      <ItemGroup aria-labelledby={name}>
        {PRODUCTS.map((product) => {
          const count = counts[product.handle] ?? 0;
          return (
            <Item key={product.handle} selected={count > 0} disabled={product.soldOut}>
              {product.tag ? <ItemTag>{product.tag}</ItemTag> : null}
              <ItemMedia variant="flush">
                <Placeholder />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>
                  {product.name}
                  <Dialog>
                    <DialogTrigger render={<ItemInfo label={`${product.name} details`} />} />
                    <DialogContent closeLabel="Close details">
                      <DialogHeader>
                        <DialogTitle>{product.name}</DialogTitle>
                        <DialogDescription>{product.description}</DialogDescription>
                      </DialogHeader>
                      <DialogBody>
                        <div>{product.nutrition}</div>
                        <div>{product.allergens}</div>
                      </DialogBody>
                    </DialogContent>
                  </Dialog>
                </ItemTitle>
                <ItemDescription>{product.description}</ItemDescription>
                <Rating size="sm" count={`(${product.reviews})`} label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
                  {product.rating}
                </Rating>
              </ItemContent>
              <ItemActions>
                {/* A flavor can take what it holds and what the box still has room for, so the box never passes 12. */}
                <QuantityStepper
                  variant="add"
                  size="sm"
                  label={product.name}
                  name={product.handle}
                  value={count}
                  max={count + FULL - total}
                  limitDescription="The box is full. Remove a bar to add another."
                  disabled={product.soldOut}
                  addLabel={product.soldOut ? "Sold out" : full && count === 0 ? "Box full" : "Add"}
                  onValueChange={(value) => setCounts({ ...counts, [product.handle]: value })}
                />
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
      {/* Below the smallest box the button says what is missing and counts toward it; from there it buys the box. */}
      <Button type="submit" block size="xl" inactive={!ready}>
        <ButtonText>
          {ready ? "Add box to cart" : total === 0 ? `Choose at least ${SMALLEST} bars` : `Add ${SMALLEST - total} more ${bars(SMALLEST - total)}`}
          {ready ? (
            <ButtonDescription>{next ? `Or add ${next.bars - total} more for ${money(next.each, 2)} a bar` : "Your box is full"}</ButtonDescription>
          ) : null}
        </ButtonText>
        {ready ? (
          // The struck-through total is the same bars at the smallest box's price.
          <ButtonPrice compare={each < TIERS[0]!.each ? money(total * TIERS[0]!.each, 2) : undefined}>
            <AnimatedPrice value={money(total * each, 2)} />
          </ButtonPrice>
        ) : (
          <ButtonCounter position="end" label={`${total} of ${SMALLEST} bars chosen`}>
            {total}/{SMALLEST}
          </ButtonCounter>
        )}
      </Button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { Badge } from "../primitives/badge";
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
  ItemActionLabel,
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
import { Placeholder } from "./_lib/placeholder";

const FLAVORS = [
  {
    id: "cherry-pie",
    name: "Cherry Pie",
    status: "Sell-out risk",
    description: "Tart cherries, toasted oat",
    rating: "4.8",
    reviews: "8,242",
    nutrition: "12 g protein, 6 g fiber, 190 calories per bar.",
  },
  {
    id: "cookies-cream",
    name: "Cookies & Cream",
    status: null,
    description: "Cocoa crumble, vanilla cream",
    rating: "4.8",
    reviews: "8,242",
    nutrition: "12 g protein, 5 g fiber, 200 calories per bar.",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    status: null,
    description: "Warm cinnamon, light glaze",
    rating: "4.8",
    reviews: "8,242",
    nutrition: "12 g protein, 6 g fiber, 190 calories per bar.",
  },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "With quantities", props: { initialCounts: { "cherry-pie": 2, "cookies-cream": 1 } } },
  { label: "Sold out", props: { soldOut: "cinnamon-roll" } },
];

/** Multi-quantity flavor list with rotated vertical left-edge ribbons, flush thumbnails, inline status chips, action labels, Add + steppers, and ratings. */
export default function FlavorAddList({
  initialCounts = {},
  soldOut,
}: {
  initialCounts?: Record<string, number>;
  soldOut?: string;
}) {
  const [counts, setCounts] = useState<Record<string, number>>(initialCounts);

  return (
    <ItemGroup aria-label="Choose flavors">
      {FLAVORS.map((flavor) => {
        const disabled = flavor.id === soldOut;
        const count = disabled ? 0 : (counts[flavor.id] ?? 0);
        return (
          <Item key={flavor.id} selected={count > 0} disabled={disabled}>
            <ItemTag position="start-center" variant="sale">
              Best seller
            </ItemTag>
            <ItemMedia variant="flush">
              <Placeholder ratio="square-1x1" />
              <Dialog>
                <DialogTrigger render={<ItemInfo label={`${flavor.name} details`} />} />
                <DialogContent closeLabel="Close details">
                  <DialogHeader>
                    <DialogTitle>{flavor.name}</DialogTitle>
                    <DialogDescription>{flavor.description}</DialogDescription>
                  </DialogHeader>
                  <DialogBody>{flavor.nutrition}</DialogBody>
                </DialogContent>
              </Dialog>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                {flavor.name}
                {flavor.status ? (
                  <Badge variant="info" size="sm" shape="rounded">
                    {flavor.status}
                  </Badge>
                ) : null}
              </ItemTitle>
              <ItemDescription>{flavor.description}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <ItemActionLabel>Best seller</ItemActionLabel>
              <QuantityStepper
                variant="add"
                size="sm"
                addLabel="Add"
                label={flavor.name}
                name={flavor.id}
                value={count}
                min={0}
                max={10}
                disabled={disabled}
                onValueChange={(next) => setCounts((prev) => ({ ...prev, [flavor.id]: next }))}
              />
              <Rating size="sm" count={`(${flavor.reviews})`} label={`Rated ${flavor.rating} out of 5 from ${flavor.reviews} reviews`}>
                {flavor.rating}
              </Rating>
            </ItemActions>
          </Item>
        );
      })}
    </ItemGroup>
  );
}

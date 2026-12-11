"use client";

import { useState } from "react";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";
import { Item, ItemActions, ItemContent, ItemGroup, ItemInfo, ItemMedia, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Placeholder } from "./_lib/placeholder";

const FLAVORS = [
  {
    id: "cherry-pie",
    name: "Cherry Pie",
    summary: "Tart cherry filling layered over a toasted oat base.",
    nutrition: "12 g protein, 6 g fiber, 190 calories per bar.",
  },
  {
    id: "cookies-cream",
    name: "Cookies & Cream",
    summary: "Cocoa cookie crumble folded into sweet vanilla cream.",
    nutrition: "12 g protein, 5 g fiber, 200 calories per bar.",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    summary: "Warm Ceylon cinnamon swirl with a light vanilla glaze.",
    nutrition: "12 g protein, 6 g fiber, 190 calories per bar.",
  },
];

export const previews = [
  { label: "Default", props: {} },
  { label: "With quantities", props: { initialCounts: { "cherry-pie": 2, "cookies-cream": 1 } } },
  { label: "Sold out", props: { soldOut: "cinnamon-roll" } },
];

/** Three-column multi-quantity flavor grid with title above a square photo, corner info trigger, and full-width Add + stepper. */
export default function FlavorAddGrid({
  initialCounts = {},
  soldOut,
}: {
  initialCounts?: Record<string, number>;
  soldOut?: string;
}) {
  const [counts, setCounts] = useState<Record<string, number>>(initialCounts);

  return (
    <ItemGroup layout="grid" columns={3} aria-label="Choose flavors">
      {FLAVORS.map((flavor) => {
        const disabled = flavor.id === soldOut;
        const count = disabled ? 0 : (counts[flavor.id] ?? 0);
        return (
          <Item key={flavor.id} selected={count > 0} disabled={disabled}>
            <ItemContent>
              <ItemTitle>{flavor.name}</ItemTitle>
            </ItemContent>
            <ItemMedia>
              <Placeholder ratio="square-1x1" />
              <Dialog>
                <DialogTrigger render={<ItemInfo label={`${flavor.name} details`} />} />
                <DialogContent closeLabel="Close details">
                  <DialogHeader>
                    <DialogTitle>{flavor.name}</DialogTitle>
                    <DialogDescription>{flavor.summary}</DialogDescription>
                  </DialogHeader>
                  <DialogBody>{flavor.nutrition}</DialogBody>
                </DialogContent>
              </Dialog>
            </ItemMedia>
            <ItemActions>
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
            </ItemActions>
          </Item>
        );
      })}
    </ItemGroup>
  );
}

"use client";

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
  ItemInfo,
  ItemMedia,
  ItemTag,
  ItemTitle,
} from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Rating } from "../primitives/rating";
import { useState } from "react";
import { Placeholder } from "./_lib/placeholder";

// The info button opens what the row has no room for.
function Details() {
  return (
    <Dialog>
      <DialogTrigger render={<ItemInfo label="Cherry Pie details" />} />
      <DialogContent closeLabel="Close details">
        <DialogHeader>
          <DialogTitle>Cherry Pie</DialogTitle>
          <DialogDescription>A soft-baked oat bar with a tart cherry filling and a buttery crust.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div>12 g protein, 6 g fiber and 190 calories a bar.</div>
          <div>Contains milk, wheat and almonds.</div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

/**
 * One bundle-builder row: art flush on the leading edge, a tag on the top edge over the name, the rating as the
 * text's last line and the Add button alone in the actions. The info button follows the name.
 */
export default function ItemFlushTag() {
  const [count, setCount] = useState(0);
  return (
    <Item selected={count > 0}>
      <ItemTag>Best seller</ItemTag>
      <ItemMedia variant="flush">
        <Placeholder ratio="portrait-4x5" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          Cherry Pie
          <Details />
        </ItemTitle>
        <ItemDescription>Tart cherries, buttery crust</ItemDescription>
        <Rating size="sm" count="(8,242)" label="Rated 4.8 out of 5 from 8,242 reviews">
          4.8
        </Rating>
      </ItemContent>
      <ItemActions>
        <QuantityStepper variant="add" size="sm" label="Cherry Pie" name="cherry-pie" value={count} max={10} onValueChange={setCount} />
      </ItemActions>
    </Item>
  );
}

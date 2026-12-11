"use client";

import { Button } from "../primitives/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogEyebrow,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import { useId, useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const ownsForm = true;

// The page's product form keeps the variant in a hidden field. The dialog is portalled out of the form, so its buy
// button names the form with `form`; adding to the cart closes the quick view.
/** A quick-view product dialog with leading media, pricing and an add-to-cart footer. */
export default function DialogProductDetails() {
  const formId = useId();
  const [open, setOpen] = useState(false);
  return (
    <form
      id={formId}
      action="/cart/add"
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
    >
      <input type="hidden" name="id" value="44817263549012" />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Daily Greens details</DialogTrigger>
        <DialogContent closeLabel="Close details">
          <DialogMedia>
            <Placeholder ratio="wide-16x9" />
          </DialogMedia>
          <DialogHeader>
            <DialogEyebrow>Citrus · 30 servings</DialogEyebrow>
            <DialogTitle>Daily Greens</DialogTitle>
            <DialogDescription>Seventy-five whole-food ingredients in one scoop, mixed into water or a smoothie.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Price variant="display">
              <PriceAmount>{money(7900, 2)}</PriceAmount>
              <PriceCompare>{money(9900, 2)}</PriceCompare>
            </Price>
          </DialogBody>
          <DialogFooter>
            <Button type="submit" form={formId} block size="xl">
              Add to cart
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </form>
  );
}

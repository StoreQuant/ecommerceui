"use client";

import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from "../primitives/bottom-sheet";
import { Button } from "../primitives/button";
import { VariantSwatch, VariantSwatchItem, VariantSwatchList } from "../primitives/variant-swatch";
import { useId, useState } from "react";

export const ownsForm = true;

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SOLD_OUT = "XXL";

// The page keeps the chosen size in a hidden field, so the product form has it while the sheet is closed; the sheet's
// swatches only set it. The sheet is portalled out of the form, so its add button names the form with `form`.
/** A bottom sheet for picking a product size and submitting it to the page's product form. */
export default function BottomSheetSizePicker() {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<string | null>(null);
  return (
    <form
      id={formId}
      action="/cart/add"
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
    >
      {size ? <input type="hidden" name="size" value={size} /> : null}
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetTrigger render={<Button variant="outline" />}>{size ? `Size ${size}` : "Choose a size"}</BottomSheetTrigger>
        <BottomSheetContent closeLabel="Close size picker">
          <BottomSheetHeader>
            <BottomSheetTitle>Select size</BottomSheetTitle>
            <BottomSheetDescription>Fits true to size. Free exchanges for 30 days.</BottomSheetDescription>
          </BottomSheetHeader>
          <BottomSheetBody>
            <VariantSwatch value={size} onValueChange={setSize} variant="outline" aria-label="Size">
              <VariantSwatchList columns={3}>
                {SIZES.map((option) => (
                  <VariantSwatchItem key={option} value={option} disabled={option === SOLD_OUT}>
                    {option}
                  </VariantSwatchItem>
                ))}
              </VariantSwatchList>
            </VariantSwatch>
          </BottomSheetBody>
          <BottomSheetFooter>
            <Button type="submit" form={formId} size="xl" block inactive={!size}>
              {size ? `Add size ${size} to cart` : "Select a size"}
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </form>
  );
}

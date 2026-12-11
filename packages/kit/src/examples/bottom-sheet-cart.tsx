"use client";

import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from "../primitives/bottom-sheet";
import { Button } from "../primitives/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Price, PriceAmount, PriceLabel } from "../primitives/price";
import { useId, useRef, useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const ownsForm = true;

const LINES = [
  { key: "daily-greens-citrus", title: "Daily Greens", option: "Citrus", price: 7900 },
  { key: "plant-protein-vanilla", title: "Plant Protein", option: "Vanilla", price: 4900 },
];

// The cart form lives on the page and keeps every line's quantity in a hidden field, so it has them while the sheet
// is closed; the sheet's steppers only set them, and `form` ties its checkout button to the form. A removed line
// submits a quantity of 0, so the cart drops it. Removing a line takes its Remove button away, so focus moves on to
// the line that takes its place, or to "Keep shopping" once the cart is empty.
/** A bottom sheet cart drawer with quantity steppers, line removal and live subtotal. */
export default function BottomSheetCart() {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>({ "daily-greens-citrus": 1, "plant-protein-vanilla": 2 });
  const rows = useRef<Record<string, HTMLDivElement | null>>({});
  const count = (key: string) => counts[key] ?? 0;
  const lines = LINES.filter((line) => count(line.key) > 0);
  const units = lines.reduce((sum, line) => sum + count(line.key), 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * count(line.key), 0);
  const remove = (key: string) => {
    const at = lines.findIndex((line) => line.key === key);
    const neighbour = lines[at + 1] ?? lines[at - 1];
    if (neighbour) rows.current[neighbour.key]?.focus();
    setCounts({ ...counts, [key]: 0 });
  };
  return (
    <form
      id={formId}
      action="/cart"
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
    >
      {LINES.map((line) => (
        <input key={line.key} type="hidden" name={`updates[${line.key}]`} value={count(line.key)} />
      ))}
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetTrigger render={<Button variant="outline" />}>View cart</BottomSheetTrigger>
        <BottomSheetContent handle closeLabel="Close cart">
          <BottomSheetHeader>
            <BottomSheetTitle>Your cart</BottomSheetTitle>
            <BottomSheetDescription>{units === 0 ? "Your cart is empty." : units === 1 ? "1 item" : `${units} items`}</BottomSheetDescription>
          </BottomSheetHeader>
          {lines.length > 0 ? (
            <BottomSheetBody>
              <ItemGroup>
                {lines.map((line) => (
                  <Item
                    key={line.key}
                    tabIndex={-1}
                    ref={(row) => {
                      rows.current[line.key] = row;
                    }}
                  >
                    <ItemMedia>
                      <Placeholder ratio="square-1x1" />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{line.title}</ItemTitle>
                      <ItemDescription>{line.option}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Price>
                        <PriceAmount>{money(line.price * count(line.key), 2)}</PriceAmount>
                      </Price>
                    </ItemActions>
                    <ItemFooter>
                      <QuantityStepper
                        size="sm"
                        label={line.title}
                        min={1}
                        max={6}
                        value={count(line.key)}
                        onValueChange={(value) => setCounts({ ...counts, [line.key]: value })}
                      />
                      <Button variant="link" size="sm" onClick={() => remove(line.key)}>
                        Remove
                      </Button>
                    </ItemFooter>
                  </Item>
                ))}
              </ItemGroup>
            </BottomSheetBody>
          ) : null}
          <BottomSheetFooter>
            {lines.length > 0 ? (
              <>
                <Price variant="display" align="between">
                  <PriceLabel emphasis="strong">Subtotal</PriceLabel>
                  <PriceAmount>{money(subtotal, 2)}</PriceAmount>
                </Price>
                <Button type="submit" form={formId} name="checkout" size="xl" block>
                  Check out
                </Button>
              </>
            ) : (
              <BottomSheetClose render={<Button variant="secondary" size="xl" block autoFocus />}>Keep shopping</BottomSheetClose>
            )}
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </form>
  );
}

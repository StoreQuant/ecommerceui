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
import {
  VariantSelect,
  VariantSelectContent,
  VariantSelectIcon,
  VariantSelectInfo,
  VariantSelectItem,
  VariantSelectName,
  VariantSelectOption,
  VariantSelectTrigger,
  VariantSelectValue,
} from "../primitives/variant-select";
import { useId, useState } from "react";

export const ownsForm = true;

const flavors = [
  { value: "vanilla-bean", label: "Vanilla Bean" },
  { value: "dutch-chocolate", label: "Dutch Chocolate" },
  { value: "salted-caramel", label: "Salted Caramel" },
];

// A quick-add sheet. The sheet is portalled out of the product form, so the select and the add button both name the
// form with `form`; the menu opens over the sheet.
/** A quick-add bottom sheet containing a variant select linked to the outer product form via form id. */
export default function VariantSelectInSheet() {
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
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetTrigger render={<Button variant="secondary" size="lg" />}>Quick add</BottomSheetTrigger>
        <BottomSheetContent closeLabel="Close quick add">
          <BottomSheetHeader>
            <BottomSheetTitle>Daily Protein</BottomSheetTitle>
            <BottomSheetDescription>30 servings a bag. Free shipping on every order.</BottomSheetDescription>
          </BottomSheetHeader>
          <BottomSheetBody>
            <VariantSelect name="flavor" form={formId} defaultValue="vanilla-bean" items={flavors}>
              <VariantSelectTrigger aria-label="Flavor">
                <VariantSelectValue>
                  {(value: string) => (
                    <VariantSelectOption>
                      <VariantSelectInfo>
                        <VariantSelectName>{flavors.find((flavor) => flavor.value === value)?.label}</VariantSelectName>
                      </VariantSelectInfo>
                    </VariantSelectOption>
                  )}
                </VariantSelectValue>
                <VariantSelectIcon />
              </VariantSelectTrigger>
              <VariantSelectContent>
                {flavors.map((flavor) => (
                  <VariantSelectItem key={flavor.value} value={flavor.value} label={flavor.label}>
                    <VariantSelectOption>
                      <VariantSelectInfo>
                        <VariantSelectName>{flavor.label}</VariantSelectName>
                      </VariantSelectInfo>
                    </VariantSelectOption>
                  </VariantSelectItem>
                ))}
              </VariantSelectContent>
            </VariantSelect>
          </BottomSheetBody>
          <BottomSheetFooter>
            <Button type="submit" form={formId} size="xl" block>
              Add to cart
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </form>
  );
}

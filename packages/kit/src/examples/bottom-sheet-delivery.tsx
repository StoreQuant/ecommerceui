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
  SelectorCard,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { useState } from "react";

// A 30-serving tub, so each pace is real arithmetic.
const OPTIONS = [
  { value: "30", title: "Every 30 days", note: "A scoop a day" },
  { value: "45", title: "Every 45 days", note: "Four or five scoops a week" },
  { value: "60", title: "Every 60 days", note: "A scoop every other day" },
];

// The page keeps the saved frequency in a hidden field, so the product form has it while the sheet is closed. The
// sheet edits a draft: Save commits it, and closing any other way leaves the saved one alone.
/** A bottom sheet for choosing a subscription delivery frequency with draft and save state. */
export default function BottomSheetDelivery() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("30");
  const [draft, setDraft] = useState(saved);
  const current = OPTIONS.find((option) => option.value === saved)!;
  return (
    <>
      <input type="hidden" name="frequency" value={saved} />
      <BottomSheet
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(saved);
          setOpen(next);
        }}
      >
        <BottomSheetTrigger render={<Button variant="outline" />}>Delivery: {current.title.toLowerCase()}</BottomSheetTrigger>
        <BottomSheetContent closeLabel="Close delivery options">
          <BottomSheetHeader>
            <BottomSheetTitle>How often?</BottomSheetTitle>
            <BottomSheetDescription>Change or skip a delivery from your account at any time.</BottomSheetDescription>
          </BottomSheetHeader>
          <BottomSheetBody>
            <SelectorGroup value={draft} onValueChange={setDraft} aria-label="Delivery frequency">
              {OPTIONS.map((option) => (
                <SelectorCard key={option.value} value={option.value}>
                  <SelectorCardIndicator />
                  <SelectorCardContent>
                    <SelectorCardTitle>{option.title}</SelectorCardTitle>
                    <SelectorCardDescription>{option.note}</SelectorCardDescription>
                  </SelectorCardContent>
                </SelectorCard>
              ))}
            </SelectorGroup>
          </BottomSheetBody>
          <BottomSheetFooter>
            <BottomSheetClose render={<Button size="xl" block />} onClick={() => setSaved(draft)}>
              Save
            </BottomSheetClose>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
}

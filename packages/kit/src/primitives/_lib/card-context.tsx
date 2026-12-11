"use client";

import { createContext, useContext, type RefObject } from "react";
import { createLabelScope } from "./labels";

export type CardContextValue = {
  type: "radio" | "checkbox";
  value: string | undefined;
  name: string | undefined;
  checked: boolean;
  disabled: boolean;
  setChecked: (checked: boolean) => void;
  label: string | undefined;
  control: RefObject<HTMLElement | null>;
};

export const CardContext = createContext<CardContextValue | null>(null);

export function useCard(part: string): CardContextValue {
  const card = useContext(CardContext);
  if (!card) throw new Error(`<${part}> must be inside <SelectorCard> or <CheckboxCard>.`);
  return card;
}

/** The card's title names its control; its description, aside, features, caption and label describe it. */
export const CardLabels = createLabelScope("SelectorCard", ["SelectorCardTitle"]);

/** A click on these interactive descendants belongs to them, not to the enclosing card. */
export const CARD_INTERACTIVE_SELECTOR =
  "input, button, a, select, textarea, label, summary, dialog, [role=button], [role=link], [role=checkbox], [role=radio], [role=switch], [role=combobox], [role=slider], [role=spinbutton], [role=textbox], [contenteditable], [data-cui-interactive]";

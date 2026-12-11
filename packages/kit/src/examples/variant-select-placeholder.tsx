"use client";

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
import type { CSSProperties } from "react";

const sizes = [
  { value: "s", label: "Women S" },
  { value: "m", label: "Women M" },
  { value: "l", label: "Women L" },
  { value: "xl", label: "Women XL" },
];

export const previews = [
  { label: "Placeholder", props: {} },
  { label: "Invalid", props: { refused: true } },
];

// The store's own message under the trigger, in the color of the trigger's danger boundary.
const message: CSSProperties = {
  marginTop: "var(--cui-space-1-5)",
  color: "var(--cui-danger)",
  fontSize: "var(--cui-text-xs)",
  lineHeight: "var(--cui-variant-select-description-line-height)",
};

// No `defaultValue`: the shopper has to choose, and `required` holds the form until they do. `refused` is the store
// saying it turned an add to cart down: the trigger takes the danger boundary and a message until a size is chosen.
/** A required select with no initial choice, showing its placeholder and invalid refusal state. */
export default function VariantSelectPlaceholder({ refused = false }: { refused?: boolean }) {
  const [size, setSize] = useState<string | null>(null);
  const messageId = useId();
  const invalid = refused && size === null;
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <VariantSelect name="size" required items={sizes} value={size} onValueChange={setSize} invalid={invalid}>
        <VariantSelectTrigger aria-label="Size" aria-describedby={invalid ? messageId : undefined}>
          <VariantSelectValue placeholder="Choose a size">
            {(value: string) => (
              <VariantSelectOption>
                <VariantSelectInfo>
                  <VariantSelectName>{sizes.find((entry) => entry.value === value)?.label}</VariantSelectName>
                </VariantSelectInfo>
              </VariantSelectOption>
            )}
          </VariantSelectValue>
          <VariantSelectIcon />
        </VariantSelectTrigger>
        <VariantSelectContent>
          {sizes.map((entry) => (
            <VariantSelectItem key={entry.value} value={entry.value} label={entry.label}>
              <VariantSelectOption>
                <VariantSelectInfo>
                  <VariantSelectName>{entry.label}</VariantSelectName>
                </VariantSelectInfo>
              </VariantSelectOption>
            </VariantSelectItem>
          ))}
        </VariantSelectContent>
      </VariantSelect>
      {invalid ? (
        <div id={messageId} role="alert" style={message}>
          Choose a size to add this to your cart.
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { type CommerceStyle } from "../primitives/tokens";
import {
  SelectorCard,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";

const MODES = [
  { value: "subscribe", title: "Subscribe & save", icon: true },
  { value: "once", title: "One-time" },
];
const SIZES = [
  { value: "small", title: "Small" },
  { value: "medium", title: "Medium" },
  { value: "large", title: "Large" },
];

// The thumb in the brand's fill, its words on that fill: two roles set on the group.
const BRAND_THUMB = { "--ec-selected-bg": "var(--ec-brand)", "--ec-selected-fg": "var(--ec-brand-fg)" } as CommerceStyle;

export const previews = [
  { label: "Purchase mode", props: {} },
  { label: "Three sizes", props: { three: true } },
  { label: "Brand thumb", props: { brand: true } },
];

/** A pill toggle: one radio group on a track, the chosen option its thumb. Arrow keys move the choice. */
export default function SegmentedPill({ three = false, brand = false }: { three?: boolean; brand?: boolean }) {
  const options = three ? SIZES : MODES;
  const [value, setValue] = useState(options[0]!.value);
  return (
    <SelectorGroup
      aria-label={three ? "Size" : "Purchase mode"}
      name={three ? "size" : "mode"}
      layout="segmented"
      value={value}
      onValueChange={setValue}
      style={brand ? BRAND_THUMB : undefined}
    >
      {options.map((option) => (
        <SelectorCard key={option.value} value={option.value}>
          <SelectorCardIndicator hidden />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>
              {"icon" in option ? <RefreshCw size={14} aria-hidden="true" /> : null}
              {option.title}
            </SelectorCardTitle>
          </SelectorCardContent>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

"use client";

import { useState } from "react";
import { type CommerceStyle } from "../primitives/tokens";
import { SelectorCard, SelectorCardContent, SelectorCardIndicator, SelectorCardTitle, SelectorGroup } from "../selectors/selector";

const MODES = [
  { value: "subscribe", title: "Subscribe & save" },
  { value: "once", title: "One-time" },
];

/**
 * A toggle of its own: the track's edge and inset are the group's tokens, and the colors are the control role a
 * brand.json `roles.control` sets (scoped here), so the option cards below it keep the page's chosen look.
 */
const TOGGLE = {
  "--cui-selector-segment-border": "var(--ec-border-width) solid var(--ec-ink)",
  "--cui-selector-segment-inset": "var(--cui-space-0-5)",
  "--ec-control-track": "var(--ec-bg)",
  "--ec-control-fg": "var(--ec-ink)",
  "--ec-control-thumb": "var(--ec-brand)",
  "--ec-control-thumb-fg": "var(--ec-brand-fg)",
  "--ec-control-thumb-shadow": "none",
} as CommerceStyle;

export const previews = [
  { label: "Small", props: { size: "sm" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Brand toggle", props: { size: "lg", brand: true } },
];

/** `size` on a segmented group: `sm` is compact, `lg` makes the track a 44px control with body-size titles. */
export default function SegmentedLook({ size = "sm", brand = false }: { size?: "sm" | "lg"; brand?: boolean }) {
  const [value, setValue] = useState("subscribe");
  return (
    <div style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <SelectorGroup aria-label="Purchase mode" name="mode" layout="segmented" size={size} value={value} onValueChange={setValue} style={brand ? TOGGLE : undefined}>
        {MODES.map((mode) => (
          <SelectorCard key={mode.value} value={mode.value}>
            <SelectorCardIndicator hidden />
            <SelectorCardContent justify="center">
              <SelectorCardTitle>{mode.title}</SelectorCardTitle>
            </SelectorCardContent>
          </SelectorCard>
        ))}
      </SelectorGroup>
    </div>
  );
}

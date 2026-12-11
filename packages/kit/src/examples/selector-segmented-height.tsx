"use client";

import { useState } from "react";
import { type CommerceStyle } from "../primitives/tokens";
import { SelectorCard, SelectorCardContent, SelectorCardIndicator, SelectorCardTitle, SelectorGroup } from "../selectors/selector";

export const previews = [
  { label: "Tall, ringed thumb", props: {} },
  { label: "Compact", props: { look: "compact" } },
];

/**
 * A toggle's own measurements and its thumb's ring. --cui-selector-segment-height is the least height of each card
 * and --cui-selector-segment-font-size its title size: set either per breakpoint in your own stylesheet for a
 * toggle that grows with the screen. --ec-control-thumb-border (brand.json `roles.control.thumbBorder`) rings the thumb.
 */
const LOOKS = {
  tall: {
    "--cui-selector-segment-height": "calc(var(--ec-space-unit) * 13)",
    "--cui-selector-segment-font-size": "var(--ec-text-body)",
    "--ec-control-thumb": "var(--ec-bg)",
    "--ec-control-thumb-fg": "var(--ec-ink)",
    "--ec-control-thumb-border": "var(--ec-ink)",
    "--ec-control-thumb-shadow": "none",
  },
  compact: {
    "--cui-selector-segment-height": "calc(var(--ec-space-unit) * 7)",
    "--cui-selector-segment-font-size": "var(--ec-text-xs)",
    "--ec-control-thumb-border": "var(--ec-border-strong)",
  },
} satisfies Record<string, CommerceStyle>;

const MODES = [
  { value: "subscribe", title: "Subscribe & save" },
  { value: "once", title: "One-time" },
];

/** A segmented group at a height and a title size of its own, with a ring around the thumb. */
export default function SegmentedHeight({ look = "tall" }: { look?: keyof typeof LOOKS }) {
  const [value, setValue] = useState("subscribe");
  return (
    <div style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <SelectorGroup aria-label="Purchase mode" name="mode" layout="segmented" value={value} onValueChange={setValue} style={LOOKS[look] as CommerceStyle}>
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

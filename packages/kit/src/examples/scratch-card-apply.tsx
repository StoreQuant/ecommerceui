"use client";

import { Button } from "../primitives/button";
import {
  ScratchCard,
  ScratchCardCover,
  ScratchCardDescription,
  ScratchCardReward,
  ScratchCardTitle,
} from "../widgets/scratch-card";
import { useState } from "react";

// What takes the button's place once the offer is applied: the same height and radius, so nothing moves.
const confirmation = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--cui-space-2)",
  minBlockSize: "calc(var(--cui-button-height) * 1.5)",
  padding: "var(--cui-space-1-5) var(--cui-space-6)",
  borderRadius: "var(--cui-radius-button)",
  background: "var(--cui-positive-surface)",
  color: "var(--cui-positive)",
  font: "var(--cui-weight-semibold) var(--cui-text-base) / var(--cui-space-5) var(--cui-font-display)",
  textAlign: "center",
} as const;
const check = { flex: "none", inlineSize: "var(--cui-space-5)", blockSize: "var(--cui-space-5)" } as const;

/** The check beside the confirmation: a storefront brings its own icon set. */
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={check}>
      <path d="M5 12.5 10 17.5 19 7" />
    </svg>
  );
}

/**
 * The reveal unlocks the next step: the button under the card says what it is waiting for, then applies the offer,
 * and a confirmation takes its place once the offer is applied.
 */
export default function ScratchCardApply() {
  const [revealed, setRevealed] = useState(false);
  const [applied, setApplied] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-3)" }}>
      <ScratchCard revealed={revealed} onRevealedChange={setRevealed}>
        <ScratchCardReward>
          <ScratchCardTitle>Free shipping</ScratchCardTitle>
          <ScratchCardDescription>On this order, no minimum</ScratchCardDescription>
        </ScratchCardReward>
        <ScratchCardCover>Scratch to reveal</ScratchCardCover>
      </ScratchCard>
      {/* The status region is there from the start, so the confirmation is announced when it arrives. */}
      <div role="status">
        {applied ? (
          <div style={confirmation}>
            <CheckIcon />
            Free shipping applied
          </div>
        ) : (
          <Button size="xl" block inactive={!revealed} onClick={() => setApplied(true)}>
            {revealed ? "Apply free shipping" : "Scratch the card to unlock"}
          </Button>
        )}
      </div>
    </div>
  );
}

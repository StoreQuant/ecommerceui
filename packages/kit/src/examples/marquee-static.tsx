"use client";

import { Marquee } from "../primitives/marquee";
import { CheckIcon } from "../primitives/_lib/icons";
import { money } from "./_lib/money";

const BENEFITS = [`Free shipping over ${money(5000)}`, "Cancel anytime", "30-day guarantee", "Third-party tested"];

/** `staticFrom="md"`: a drifting strip on a phone, one still, wrapped row from a 768px screen, where every claim fits. */
export default function MarqueeStatic() {
  return (
    <div style={{ width: "100%", padding: "var(--cui-space-2) var(--cui-space-3)", borderRadius: "var(--ec-radius-card)", background: "var(--ec-surface)" }}>
      <Marquee staticFrom="md" speed={30} aria-label="Why customers choose us">
        {BENEFITS.map((benefit) => (
          <span key={benefit} style={{ display: "inline-flex", alignItems: "center", gap: "var(--cui-space-2)", whiteSpace: "nowrap", fontSize: "var(--ec-text-sm)", fontWeight: "var(--cui-weight-medium)" }}>
            <CheckIcon style={{ width: 14, height: 14 }} />
            {benefit}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

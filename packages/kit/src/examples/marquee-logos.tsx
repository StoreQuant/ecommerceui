"use client";

import { Marquee } from "../primitives/marquee";
import { CommerceScope } from "../primitives/_lib/scope";

const OUTLETS = ["Morning Ledger", "Wellness Weekly", "The Daily Plate", "Fit Journal", "Kitchen Notes", "Health Desk"];

/** “As seen in”: outlet names drifting past, pausing under the pointer, the repeat read only once. */
export default function MarqueeLogos({ direction = "forward" }: { direction?: "forward" | "reverse" }) {
  return (
    <CommerceScope>
      <section aria-label="As seen in" style={{ width: "100%", display: "grid", gap: "var(--cui-space-3)" }}>
        <span style={{ fontSize: "var(--cui-text-xs)", color: "var(--cui-muted-foreground)", textAlign: "center", textTransform: "uppercase", letterSpacing: "var(--cui-tracking-wider)" }}>
          As seen in
        </span>
        <Marquee direction={direction}>
          {OUTLETS.map((name) => (
            <span key={name} style={{ fontFamily: "var(--cui-font-display)", fontSize: "var(--cui-text-xl)", fontWeight: "var(--cui-weight-bold)", whiteSpace: "nowrap", color: "var(--cui-muted-foreground)" }}>
              {name}
            </span>
          ))}
        </Marquee>
      </section>
    </CommerceScope>
  );
}

export const previews = [
  { label: "Forward", props: {} },
  { label: "Reverse", props: { direction: "reverse" } },
];

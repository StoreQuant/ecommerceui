"use client";

import { Marquee } from "../primitives/marquee";
import { CheckIcon } from "../primitives/_lib/icons";
import { CommerceScope } from "../primitives/_lib/scope";
import { money } from "./_lib/money";

const BENEFITS = [`Free shipping over ${money(5000)}`, "Cancel anytime", "30-day money-back guarantee", "Third-party tested", "Ships in 24 hours"];

/** A benefits strip on an inverse band: short claims with a check, slower than a logo row so each one can be read. */
export default function MarqueeBenefits() {
  return (
    <CommerceScope>
      <div style={{ width: "100%", padding: "var(--cui-space-2) var(--cui-space-3)", background: "var(--cui-inverse)", color: "var(--cui-inverse-foreground)", borderRadius: "var(--cui-radius-md)" }}>
        <Marquee speed={30} aria-label="Why customers choose us">
          {BENEFITS.map((benefit) => (
            <span key={benefit} style={{ display: "inline-flex", alignItems: "center", gap: "var(--cui-space-2)", whiteSpace: "nowrap", fontSize: "var(--cui-text-sm)", fontWeight: "var(--cui-weight-medium)" }}>
              <CheckIcon style={{ width: 14, height: 14 }} />
              {benefit}
            </span>
          ))}
        </Marquee>
      </div>
    </CommerceScope>
  );
}

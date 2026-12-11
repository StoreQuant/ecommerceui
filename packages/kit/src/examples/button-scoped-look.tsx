import type { CSSProperties } from "react";
import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

/** A band whose buttons wear a hard ink edge and an offset shadow: the CTA roles, scoped to the wrapper. */
const HARD_EDGE = {
  "--ec-cta-border": "var(--ec-ink)",
  "--ec-cta-shadow": "calc(var(--ec-space-unit) * 1) calc(var(--ec-space-unit) * 1) 0 var(--ec-ink)",
  "--ec-cta-weight": "800",
} as CSSProperties;

/** A gradient buy button: the fill is --ec-cta-fill scoped on the wrapper; it starts at the border's outer edge, so no seam. */
const GRADIENT = {
  "--ec-cta-fill": "linear-gradient(90deg, var(--ec-brand), var(--ec-accent))",
  "--ec-cta-fill-hover": "linear-gradient(90deg, var(--ec-brand-hover), var(--ec-accent-hover))",
  "--cui-button-font-size": "var(--ec-text-lead)",
} as CSSProperties;

/**
 * A second button look on one part of a page, set by scoping roles on a wrapper: the edge, shadow and weight reach
 * every boxed variant; `--cui-button-font-size` sets the label size.
 */
export default function ButtonScopedLook() {
  return (
    <ButtonFrame>
      <div style={{ display: "grid", gap: "var(--cui-space-3)", ...HARD_EDGE }}>
        <Button size="xl" block>
          Start my order
        </Button>
        <Button variant="outline" block>
          Compare plans
        </Button>
      </div>
      <div style={GRADIENT}>
        <Button size="xl" block>
          Get 50% off today
        </Button>
      </div>
    </ButtonFrame>
  );
}

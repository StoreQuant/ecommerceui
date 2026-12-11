import { type CommerceStyle } from "../primitives/tokens";
import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

/**
 * A third buy-button tone for one band: the fill, its text and its hover, scoped on the band's wrapper. Clearing
 * --ec-cta-fill keeps a gradient brand from painting over it.
 */
const URGENT_TONE = {
  "--ec-cta-bg": "var(--ec-urgent-fg)",
  "--ec-cta-fg": "var(--ec-urgent-bg)",
  "--ec-cta-hover": "color-mix(in oklab, var(--ec-urgent-fg) 86%, var(--ec-ink))",
  "--ec-cta-fill": "var(--ec-cta-bg)",
  "--ec-cta-fill-hover": "var(--ec-cta-hover)",
} as CommerceStyle;

/** An offset shadow for one buy button: --ec-cta-primary-shadow scoped on that button's wrapper alone. */
const HERO_SHADOW = {
  "--ec-cta-primary-shadow": "calc(var(--ec-space-unit) * 1.5) calc(var(--ec-space-unit) * 1.5) 0 var(--ec-border-strong)",
} as CommerceStyle;

/**
 * More than two CTA looks on a page, with no token per look: the brand's button, a band whose buttons take a third
 * tone with its own hover, and one hero button that alone wears a shadow.
 */
export default function ButtonScopedTone() {
  return (
    <ButtonFrame>
      <Button size="lg" block>
        Add to cart
      </Button>
      <div style={URGENT_TONE}>
        <Button size="lg" block>
          Claim the limited batch
        </Button>
      </div>
      <div style={{ ...HERO_SHADOW, paddingBlockEnd: "calc(var(--ec-space-unit) * 1.5)", paddingInlineEnd: "calc(var(--ec-space-unit) * 1.5)" }}>
        <Button size="xl" block>
          Start my first order
        </Button>
      </div>
    </ButtonFrame>
  );
}

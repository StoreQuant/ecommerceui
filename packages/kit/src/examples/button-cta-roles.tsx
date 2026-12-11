import { type CommerceStyle } from "../primitives/tokens";
import { Button, ButtonPrice, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { money } from "./_lib/money";

/**
 * The CTA inputs a brand.json sets, scoped here on the wrapper so the example shows them in any brand:
 * `geometry.ctaHeight` (--ec-cta-height), `typography.fontCta` (--ec-font-cta) and `typography.sizes.cta`
 * (--ec-text-cta) for the largest button; `roles.cta.shadow` as a hard offset `{ x: 2, y: 2 }` with `scope:
 * "primary"` (--ec-cta-primary-shadow); `roles.ctaSecondary` as a gradient with stop `positions` (--ec-cta-secondary-fill).
 */
const BRAND_ROLES = {
  "--ec-cta-height": "64px",
  "--ec-font-cta": "var(--ec-font-display)",
  "--ec-text-cta": "clamp(18px, 15.8px + 0.57vw, 22px)",
  "--ec-cta-primary-shadow": "2px 2px 0 var(--ec-ink)",
  "--ec-cta-secondary-fill":
    "linear-gradient(92deg, color-mix(in oklab, var(--ec-accent) 30%, var(--ec-bg)) 10%, color-mix(in oklab, var(--ec-brand) 30%, var(--ec-bg)) 49.5%, color-mix(in oklab, var(--ec-ink) 20%, var(--ec-bg)) 100%)",
} as CommerceStyle;

/** The price pill's shape from its tokens: 24px tall, fully round, an 8px gap and a 500-weight struck price. */
const PILL = {
  "--cui-button-price-height": "24px",
  "--cui-button-price-radius": "9999px",
  "--cui-button-price-gap": "var(--cui-space-2)",
  "--cui-button-price-compare-weight": "500",
} as CommerceStyle;

export default function ButtonCtaRoles() {
  return (
    <div style={{ width: "100%", ...BRAND_ROLES }}>
      <ButtonFrame>
        <Button size="xl" block>
          Claim my 50% off
        </Button>
        <Button size="lg" block style={PILL}>
          <ButtonText>Add to cart</ButtonText>
          <ButtonPrice compare={money(4990)}>{money(2495)}</ButtonPrice>
        </Button>
        <Button variant="secondary" size="lg" block>
          See the ingredients
        </Button>
      </ButtonFrame>
    </div>
  );
}

import { type CommerceStyle } from "../primitives/tokens";
import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

/**
 * The tokens a brand.json `roles.cta { border, shadow, scope: "primary" }` sets, scoped here on a wrapper with an
 * offset shadow: the edge reaches every boxed variant, the shadow is the buy button's alone.
 */
const PRIMARY_ONLY = {
  "--ec-cta-border": "var(--ec-ink)",
  "--ec-cta-primary-shadow": "calc(var(--ec-space-unit) * 1) calc(var(--ec-space-unit) * 1) 0 var(--ec-ink)",
} as CommerceStyle;

/** The CTA shadow scoped to the buy button: `secondary` and `outline` beside it stay flat. With the default scope every boxed variant takes it. */
export default function ButtonShadowScope() {
  return (
    <div style={{ width: "100%", ...PRIMARY_ONLY }}>
      <ButtonFrame>
        <Button size="xl" block>
          Add to cart
        </Button>
        <Button variant="secondary" block>
          Subscribe instead
        </Button>
        <Button variant="outline" block>
          View details
        </Button>
      </ButtonFrame>
    </div>
  );
}

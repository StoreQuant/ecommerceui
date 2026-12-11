import { type CommerceStyle } from "../primitives/tokens";
import { Button, ButtonPrice, ButtonText } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";
import { money } from "./_lib/money";

/**
 * The roles a brand.json sets, scoped here on the wrapper so the example shows them in any brand: `roles.cta.chip`
 * (the price pill's fill and its struck price) and `roles.shadowHard`.
 */
const BRAND_ROLES = {
  "--ec-cta-chip-bg": "color-mix(in oklab, var(--ec-cta-hover) 60%, var(--ec-ink))",
  "--ec-cta-chip-compare": "color-mix(in oklab, var(--ec-cta-fg) 88%, var(--ec-cta-hover))",
  "--ec-shadow-hard": "calc(var(--ec-space-unit) * 1) calc(var(--ec-space-unit) * 1) 0 var(--ec-ink)",
} as CommerceStyle;

/**
 * A buy button whose price pill wears the brand's chip (`roles.cta.chip`: its fill and the struck price on it), and
 * an ink frame (`edge="ink"`) beside the hard offset shadow on one primary and one secondary button.
 */
export default function ButtonPriceChip() {
  return (
    <div style={{ width: "100%", ...BRAND_ROLES }}>
      <ButtonFrame>
        <Button size="xl" block>
          <ButtonText>Add to cart</ButtonText>
          <ButtonPrice compare={money(4990)}>{money(2495)}</ButtonPrice>
        </Button>
        <Button shadow="hard" edge="ink" size="lg" block>
          Start my first order
        </Button>
        <Button variant="secondary" shadow="hard" edge="ink" size="lg" block>
          See the ingredients
        </Button>
      </ButtonFrame>
    </div>
  );
}

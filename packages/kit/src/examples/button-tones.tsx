import { type CommerceStyle } from "../primitives/tokens";
import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

/**
 * The roles a brand.json sets, scoped here on the wrapper so the example shows them in any brand: `roles.ctaAlt` with
 * its `hover`, `roles.ctaSecondary` (a wash laid over the ground) and `roles.shadowHard`.
 */
const BRAND_ROLES = {
  "--ec-cta-alt-bg": "var(--ec-dark-surface)",
  "--ec-cta-alt-fg": "var(--ec-on-dark)",
  "--ec-cta-alt-hover": "color-mix(in oklab, var(--ec-dark-surface) 86%, var(--ec-on-dark))",
  "--ec-cta-secondary-fill": "linear-gradient(92deg, color-mix(in oklab, var(--ec-accent) 22%, var(--ec-bg)), color-mix(in oklab, var(--ec-brand) 22%, var(--ec-bg)))",
  "--ec-cta-secondary-fill-hover": "linear-gradient(92deg, color-mix(in oklab, var(--ec-accent) 32%, var(--ec-bg)), color-mix(in oklab, var(--ec-brand) 32%, var(--ec-bg)))",
  "--ec-shadow-hard": "calc(var(--ec-space-unit) * 1) calc(var(--ec-space-unit) * 1) 0 var(--ec-ink)",
} as CommerceStyle;

/**
 * Three buy colours with their own hovers (the buy pair, `tone="alt"` and `tone="accent"`), a button whose tone changes
 * from 768px, a secondary button on the brand's wash, and two shadows worn by one button each: the brand's hard
 * offset and a ledge in the darker shade of the button's own fill.
 */
export default function ButtonTones() {
  return (
    <div style={{ width: "100%", ...BRAND_ROLES }}>
      <ButtonFrame>
        <Button size="lg" block>
          Add to cart
        </Button>
        <Button tone="alt" size="lg" block>
          Subscribe and save
        </Button>
        <Button tone="accent" size="lg" block>
          Claim the limited batch
        </Button>
        <Button tone={{ base: "default", md: "alt" }} size="lg" block>
          Get the offer
        </Button>
        <Button variant="secondary" size="lg" block>
          See the ingredients
        </Button>
        <Button shadow="hard" size="lg" block>
          Start my first order
        </Button>
        <Button shadow="ledge" size="lg" block>
          Yes, send my pack
        </Button>
        <Button tone="alt" shadow="ledge" size="lg" block>
          Upgrade to the bundle
        </Button>
      </ButtonFrame>
    </div>
  );
}

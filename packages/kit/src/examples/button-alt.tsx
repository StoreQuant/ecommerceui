import { type CommerceStyle } from "../primitives/tokens";
import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

/** The second CTA pair a brand.json `roles.ctaAlt` sets, scoped here on a wrapper. Unset, `tone="alt"` is the buy pair. */
const ALT_ROLE = { "--ec-cta-alt-bg": "var(--ec-accent)", "--ec-cta-alt-fg": "var(--ec-accent-fg)" } as CommerceStyle;

/**
 * `tone="alt"`: a second filled button in the brand's alternate CTA color, for the other offer on a page. On a dark
 * band `tone="inverse"` takes the same pair, so the band's button carries the brand's color instead of the band's text color.
 */
export default function ButtonAlt() {
  return (
    <div style={{ width: "100%", ...ALT_ROLE }}>
      <ButtonFrame>
        <Button size="xl" block>
          Subscribe and save 20%
        </Button>
        <Button tone="alt" size="xl" block>
          Buy once
        </Button>
        <div style={{ padding: "var(--cui-space-5) var(--cui-space-4)", borderRadius: "var(--ec-radius-card)", background: "var(--ec-dark-surface)" }}>
          <Button tone="inverse" size="xl" block>
            Claim my discount
          </Button>
        </div>
      </ButtonFrame>
    </div>
  );
}

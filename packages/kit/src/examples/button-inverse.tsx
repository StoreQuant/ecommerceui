import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

/**
 * `tone="inverse"` on a dark band: the primary fills with the band's text color and writes in the band's color, so it
 * stays the one loud button there; the other variants write in the band's text color.
 */
export default function ButtonInverse() {
  return (
    <div style={{ width: "100%", padding: "var(--cui-space-6) var(--cui-space-4)", borderRadius: "var(--ec-radius-card)", background: "var(--ec-dark-surface)" }}>
      <ButtonFrame>
        <Button tone="inverse" size="xl" block>
          Claim my discount
        </Button>
        <Button tone="inverse" variant="secondary" block>
          Subscribe instead
        </Button>
        <Button tone="inverse" variant="outline" block>
          View details
        </Button>
        <Button tone="inverse" variant="ghost" block>
          Maybe later
        </Button>
        <Button tone="inverse" variant="link" block>
          See the full terms
        </Button>
      </ButtonFrame>
    </div>
  );
}

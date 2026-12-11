import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import { type CommerceStyle } from "../primitives/tokens";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardExtra,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

/** A dark chosen fill whose light text colour is pinned, scoped on the group; the radio mark takes the light ink so it shows on the fill. */
const DARK_CHOSEN = {
  "--ec-selected-bg": "var(--ec-ink)",
  "--ec-selected-fg": "var(--ec-bg)",
  "--ec-selected-border": "var(--ec-ink)",
  "--ec-selected-mark": "var(--ec-bg)",
  "--ec-selected-border-fg": "initial",
} as CommerceStyle;

const PANEL = {
  display: "grid",
  gap: "var(--cui-space-1)",
  padding: "var(--cui-space-3)",
  borderRadius: "var(--cui-radius-input)",
  background: "var(--ec-bg)",
  fontSize: "var(--ec-text-sm)",
} as const;

/**
 * The chosen card fills dark and writes light; its extra holds a light panel. `surface` on SelectorCardExtra stops the
 * chosen text colour there, so the panel's words keep the page inks instead of turning light on light.
 */
export default function SelectorExtraSurface() {
  return (
    <SelectorGroup aria-label="Plan" name="plan" defaultValue="subscribe" style={{ width: "100%", maxWidth: 480, margin: "0 auto", ...DARK_CHOSEN }}>
      <SelectorCard value="subscribe">
        <SelectorCardIndicator variant="outline" />
        <SelectorCardContent>
          <SelectorCardTitle>Subscribe &amp; save 20%</SelectorCardTitle>
          <SelectorCardDescription>Delivered every 30 days</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price align="end">
            <PriceAmount>{money(3920)}</PriceAmount>
            <PriceCompare>{money(4900)}</PriceCompare>
          </Price>
        </SelectorCardAside>
        <SelectorCardExtra reveal="selected" surface>
          <div style={PANEL}>
            <strong>Your first box also includes</strong>
            <span style={{ color: "var(--ec-ink-muted)" }}>A glass shaker and the 12-recipe guide, free.</span>
          </div>
        </SelectorCardExtra>
      </SelectorCard>
      <SelectorCard value="once">
        <SelectorCardIndicator variant="outline" />
        <SelectorCardContent>
          <SelectorCardTitle>One-time purchase</SelectorCardTitle>
          <SelectorCardDescription>One jar, 30 servings</SelectorCardDescription>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price align="end">
            <PriceAmount>{money(4900)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </SelectorCard>
    </SelectorGroup>
  );
}

import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const TIERS = [
  { value: "1", title: "1 jar", price: 4900 },
  { value: "3", title: "3 jars", price: 3900, label: "Most popular" },
  { value: "6", title: "6 jars", price: 3300 },
];

// Every look is set on the group with --ec-* roles, so the rest of the page keeps the brand's own chosen look.
// A look that moves the chosen fill drops the brand's chosen text colour with `initial`, so the card's own inks return.
const LOOKS = {
  // Tinted tiles; the chosen one gains a frame in the text color and keeps its fill. Titles in capitals.
  frame: {
    "--ec-option-bg": "var(--ec-surface)",
    "--ec-selected-bg": "var(--ec-surface)",
    "--ec-selected-fg": "initial",
    "--ec-selected-border": "var(--ec-ink)",
    "--ec-selected-border-fg": "initial",
    "--ec-option-case": "uppercase",
  },
  // Tinted tiles; the chosen one lifts onto the page ground with a shadow.
  lifted: {
    "--ec-option-bg": "var(--ec-surface)",
    "--ec-selected-bg": "var(--ec-bg)",
    "--ec-selected-fg": "initial",
    "--ec-selected-shadow": "var(--ec-shadow-md)",
  },
} satisfies Record<string, CommerceStyle>;

export const previews = [
  { label: "Frame only", props: { look: "frame" } },
  { label: "Lifted", props: { look: "lifted" } },
];

/** Supply tiles in a second chosen look, set on the group through --ec-* roles; the label keeps the popular color. */
export default function ChosenLook({ look = "frame" }: { look?: keyof typeof LOOKS }) {
  return (
    <SelectorGroup
      aria-label="Supply"
      name="supply"
      defaultValue="3"
      layout="grid"
      columns={3}
      style={{ ...LOOKS[look], "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)" } as CommerceStyle}
    >
      {TIERS.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value} size="sm" orientation="column" align="center">
          <SelectorCardIndicator hidden />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price size="sm" align="center">
              <PriceAmount>
                {money(tier.price)}
                <PriceSuffix>/jar</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
          {tier.label ? (
            <SelectorCardLabel position="top-center" variant="popular">
              {tier.label}
            </SelectorCardLabel>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

import { type CommerceStyle } from "../primitives/tokens";
import { Badge } from "../primitives/badge";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const PLANS = [
  { value: "monthly", title: "Monthly", note: "Ships every 30 days", price: 7900, compare: 9900, save: "Save 20%" },
  { value: "once", title: "One-time", note: "Ships once", price: 9900 },
];

// A thin frame in the text color marks the chosen plan; the radio keeps the brand color as a ring and dot. The card
// keeps the page ground, so the brand's chosen text colour is dropped with `initial`.
const LOOK = {
  "--ec-selected-border": "var(--ec-ink)",
  "--ec-selected-border-fg": "initial",
  "--ec-selected-bg": "var(--ec-bg)",
  "--ec-selected-fg": "initial",
  "--ec-selected-mark": "var(--ec-brand-ink)",
} as CommerceStyle;

export const previews = [
  { label: "Outline radio", props: {} },
  { label: "Brand's own look", props: { scoped: false } },
];

/** Plans whose radio is an outline: ring and dot in the mark color on the card's fill, apart from the chosen frame. */
export default function OutlineRadio({ scoped = true }: { scoped?: boolean }) {
  return (
    <SelectorGroup aria-label="Plan" name="plan" defaultValue="monthly" style={scoped ? LOOK : undefined}>
      {PLANS.map((plan) => (
        <SelectorCard key={plan.value} value={plan.value}>
          <SelectorCardIndicator variant="outline" />
          <SelectorCardContent>
            <SelectorCardTitle>{plan.title}</SelectorCardTitle>
            <SelectorCardDescription>{plan.note}</SelectorCardDescription>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" align="end">
              {plan.compare ? <PriceCompare>{money(plan.compare)}</PriceCompare> : null}
              <PriceAmount>{money(plan.price)}</PriceAmount>
            </Price>
            {plan.save ? (
              <Badge variant="savings" size="sm">
                {plan.save}
              </Badge>
            ) : null}
          </SelectorCardAside>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

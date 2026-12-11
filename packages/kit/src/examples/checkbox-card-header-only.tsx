import { CheckboxCard } from "../primitives/checkbox-card";
import { Price, PriceAmount } from "../primitives/price";
import {
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
} from "../selectors/selector";
import { money } from "./_lib/money";

export const previews = [
  { label: "Available", props: { available: true } },
  { label: "Unavailable", props: { available: false } },
];

/** A one-line add-on card with no body, shown available and disabled with a reason. */
export default function CheckboxCardHeaderOnly({ available = true }: { available?: boolean }) {
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <CheckboxCard name="add-on" value="carbon-neutral-delivery" disabled={!available}>
        <SelectorCardIndicator />
        <SelectorCardContent>
          <SelectorCardTitle>Make my delivery carbon neutral</SelectorCardTitle>
          {available ? null : <SelectorCardDescription>Not available with express delivery</SelectorCardDescription>}
        </SelectorCardContent>
        <SelectorCardAside>
          <Price size="sm" align="end">
            <PriceAmount>{money(99)}</PriceAmount>
          </Price>
        </SelectorCardAside>
      </CheckboxCard>
    </div>
  );
}

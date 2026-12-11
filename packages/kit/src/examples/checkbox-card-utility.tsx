import {
  CheckboxCard,
  CheckboxCardBody,
  CheckboxCardMedia,
  CheckboxCardTag,
  CheckboxCardTags,
} from "../primitives/checkbox-card";
import { Price, PriceAmount } from "../primitives/price";
import {
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

// Tags are one or two words each, so the row stays on one line beside the art on a phone.
const OFFERS = {
  warranty: {
    value: "extended-warranty",
    title: "Add a 1-year extended warranty",
    price: 599,
    description: "Covers accidental damage and mechanical faults, with priority replacement.",
    tags: ["Drops", "Spills", "Faults"],
  },
  gift: {
    value: "gift-wrap",
    title: "Gift wrap this order",
    price: 350,
    description: "Premium wrap and a handwritten card, added before dispatch.",
    tags: ["Recycled", "Ribbon", "Gift note"],
  },
};

export const previews = [
  { label: "Warranty", props: { mode: "warranty" } },
  { label: "Gift wrap", props: { mode: "gift" } },
];

/** An add-on card with media, a short description and coverage tags, using a checkbox or plain switch. */
export default function CheckboxCardUtility({ mode = "warranty" }: { mode?: keyof typeof OFFERS }) {
  const offer = OFFERS[mode];
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <CheckboxCard name="add-on" value={offer.value}>
        {mode === "gift" ? <SelectorCardIndicator appearance="switch" variant="plain" /> : <SelectorCardIndicator />}
        <SelectorCardContent>
          <SelectorCardTitle>{offer.title}</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price size="sm" align="end">
            <PriceAmount>{money(offer.price)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <CheckboxCardBody>
          <CheckboxCardMedia>
            <Placeholder ratio="square-1x1" />
          </CheckboxCardMedia>
          <SelectorCardDescription>{offer.description}</SelectorCardDescription>
          <CheckboxCardTags>
            {offer.tags.map((tag) => (
              <CheckboxCardTag key={tag}>{tag}</CheckboxCardTag>
            ))}
          </CheckboxCardTags>
        </CheckboxCardBody>
      </CheckboxCard>
    </div>
  );
}

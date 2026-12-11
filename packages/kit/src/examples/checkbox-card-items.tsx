import {
  CheckboxCard,
  CheckboxCardBody,
  CheckboxCardItem,
  CheckboxCardItemCount,
  CheckboxCardItemMedia,
  CheckboxCardItemNote,
  CheckboxCardItems,
  CheckboxCardItemTitle,
} from "../primitives/checkbox-card";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import {
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardTitle,
  type SelectorCardIndicatorProps,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

// The items' values add up to the struck-through total in the header.
const items = [
  { key: "protector", title: "Mattress Protector", value: 8900, count: 1 },
  { key: "sheets", title: "Sheet Set", value: 12900, count: 1 },
  { key: "pillow", title: "Cooling Pillow", value: 4900, count: 2 },
];

export const previews = [
  { label: "Switch", props: { control: "switch" } },
  { label: "Checkbox", props: { control: "checkbox" } },
  { label: "Solid switch", props: { control: "switch", variant: "solid" } },
];

/** An add-on card with a divided strip of included items, each carrying its art, quantity badge and value. */
export default function CheckboxCardItemsExample({
  control = "switch",
  variant = "outline",
}: {
  control?: "switch" | "checkbox";
  variant?: SelectorCardIndicatorProps["variant"];
}) {
  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <CheckboxCard name="add-on" value="bedding-bundle" defaultChecked>
        {control === "switch" ? <SelectorCardIndicator appearance="switch" variant={variant} /> : <SelectorCardIndicator />}
        <SelectorCardContent>
          <SelectorCardTitle>Add the bedding bundle</SelectorCardTitle>
        </SelectorCardContent>
        <SelectorCardAside>
          <Price size="sm" align="end">
            <PriceCompare>{money(31600)}</PriceCompare>
            <PriceAmount>{money(14900)}</PriceAmount>
          </Price>
        </SelectorCardAside>
        <CheckboxCardBody inset={false}>
          <CheckboxCardItems>
            {items.map((item) => (
              <CheckboxCardItem key={item.key}>
                <CheckboxCardItemMedia>
                  <Placeholder ratio="landscape-4x3" />
                  <CheckboxCardItemCount>{item.count}</CheckboxCardItemCount>
                </CheckboxCardItemMedia>
                <CheckboxCardItemTitle>{item.title}</CheckboxCardItemTitle>
                <CheckboxCardItemNote>{item.count > 1 ? `${item.count} × ${money(item.value)} value` : `${money(item.value)} value`}</CheckboxCardItemNote>
              </CheckboxCardItem>
            ))}
          </CheckboxCardItems>
        </CheckboxCardBody>
      </CheckboxCard>
    </div>
  );
}

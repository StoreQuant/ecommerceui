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

// One price ladder in every set, so a quantity costs the same whichever grid shows it.
type Option = { value: string; title: string; price: number; unit: string; label?: string };

const LABELED: Option[] = [
  { value: "4", title: "4 bottles", price: 1895, unit: "/each", label: "Best deal" },
  { value: "3", title: "3 bottles", price: 1995, unit: "/each", label: "Best seller" },
  { value: "2", title: "2 bottles", price: 2295, unit: "/each" },
  { value: "1", title: "1 bottle", price: 2495, unit: "/each" },
];
const FOUR: Option[] = [
  { value: "8", title: "8 bottles", price: 1495, unit: "/each" },
  { value: "6", title: "6 bottles", price: 1695, unit: "/each" },
  { value: "4", title: "4 bottles", price: 1895, unit: "/each" },
  { value: "2", title: "2 bottles", price: 2295, unit: "/each" },
];
const THREE: Option[] = [
  { value: "8", title: "8 bottles", price: 1495, unit: "/each", label: "Best deal" },
  { value: "6", title: "6 bottles", price: 1695, unit: "/each" },
  { value: "4", title: "4 bottles", price: 1895, unit: "/each" },
];

export const previews = [
  { label: "2 columns", props: {} },
  { label: "Joined", props: { options: FOUR, joined: true } },
  { label: "3 columns", props: { options: THREE, columns: 3 } },
];

/** Bottle counts with a per-bottle price; `joined` merges the cards into one bordered grid. */
export default function QuantityGrid({
  options = LABELED,
  columns = 2,
  joined = false,
}: {
  options?: Option[];
  columns?: 2 | 3;
  joined?: boolean;
}) {
  return (
    <SelectorGroup
      aria-label="Quantity"
      name="quantity"
      defaultValue={options[0]!.value}
      layout={joined ? "joined" : "grid"}
      columns={columns}
      // Three 84px `sm` cards fit a 320px phone inside its gutters. Two cards with the mark beside the price need 144px
      // each to keep it on one line: a 360px phone keeps two columns, and a narrower one gets a list.
      style={{ "--cui-selector-column-min-width": `calc(var(--cui-spacing) * ${columns === 3 ? 21 : 36})` } as CommerceStyle}
    >
      {options.map((option) => (
        // Three across, a phone column has no room for the mark beside the price: the chosen card's ring is the mark.
        <SelectorCard key={option.value} value={option.value} size={columns === 3 ? "sm" : "md"}>
          <SelectorCardIndicator hidden={columns === 3} />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>{option.title}</SelectorCardTitle>
            <SelectorCardAside>
              <Price variant="display" size="sm" align="center">
                <PriceAmount>
                  {money(option.price)}
                  <PriceSuffix>{option.unit}</PriceSuffix>
                </PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCardContent>
          {option.label ? <SelectorCardLabel position="top-center">{option.label}</SelectorCardLabel> : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

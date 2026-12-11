import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardCaption,
  SelectorCardContent,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const packs = [
  { value: "1", title: "1 pack", price: 2499, unit: 2499, label: null },
  { value: "2", title: "2 pack", price: 4499, unit: 2250, label: null },
  { value: "3", title: "3 pack", price: 5999, unit: 2000, label: "Best deal" },
];

export const previews = [
  { label: "Text only", props: {} },
  { label: "With images", props: { images: true } },
];

/** Multi-packs where the per-unit price is the pitch: it sits under each card, outside the border. */
export default function PackCaptions({ images = false }: { images?: boolean }) {
  return (
    // Three 84px cards fit a 320px phone inside its gutters. Narrower than that the group is a list, never two cards and one alone.
    <SelectorGroup aria-label="Pack" name="pack" defaultValue="2" layout="grid" columns={3} style={{ "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)" } as CommerceStyle}>
      {packs.map((pack) => (
        <SelectorCard key={pack.value} value={pack.value} orientation="column" size="sm">
          <SelectorCardIndicator hidden />
          {images ? (
            <SelectorCardMedia layout="full">
              <Placeholder ratio="wide-16x9" />
            </SelectorCardMedia>
          ) : null}
          <SelectorCardContent>
            <SelectorCardTitle>{pack.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" size="sm" align="center">
              <PriceAmount>{money(pack.price)}</PriceAmount>
            </Price>
          </SelectorCardAside>
          <SelectorCardCaption>{`${money(pack.unit, 2)}/shirt`}</SelectorCardCaption>
          {pack.label ? <SelectorCardLabel position="top-center">{pack.label}</SelectorCardLabel> : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

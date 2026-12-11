import { Price, PriceAmount, PriceCompare, PriceSuffix } from "../primitives/price";
import { type CommerceStyle } from "../primitives/tokens";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardLabel,
  SelectorCardMedia,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const previews = [
  { label: "Centred tiles", props: { layout: "tiles" } },
  { label: "Compact rows", props: { layout: "rows" } },
];

const TIERS = [
  { value: "1", title: "1 jar", each: 5400, compare: 6000, note: "30 days" },
  { value: "3", title: "3 jars", each: 4600, compare: 6000, note: "90 days", popular: true },
  { value: "6", title: "6 jars", each: 3900, compare: 6000, note: "180 days" },
];

/**
 * Fixed-height tiles with their parts in the middle: `contentAlign="center"` and --cui-selector-min-height. The group
 * sets its own corners and side padding (--cui-selector-radius, --cui-selector-padding-x) apart from every other card.
 */
const TILES = {
  "--cui-selector-min-height": "112px",
  "--cui-selector-radius": "var(--ec-radius-sm)",
  "--cui-selector-padding-x": "var(--cui-space-2)",
} satisfies CommerceStyle;

/**
 * Dense rows: title, price and note sizes (--cui-selector-title-size, -price-size, -note-size) and tighter padding. The
 * titles take the control face (`typography.fontControl`, --ec-font-control), scoped here to the mono face.
 */
const ROWS = {
  "--ec-font-control": "var(--ec-font-mono)",
  "--cui-selector-padding-y": "var(--cui-space-2)",
  "--cui-selector-padding-x": "var(--cui-space-2)",
  "--cui-selector-radius": "var(--cui-space-2)",
  "--cui-selector-title-size": "15px",
  "--cui-selector-price-size": "15px",
  "--cui-selector-note-size": "var(--ec-text-xs)",
} satisfies CommerceStyle;

export default function SelectorTileSizes({ layout = "tiles" }: { layout?: "tiles" | "rows" }) {
  if (layout === "rows") {
    return (
      <SelectorGroup aria-label="Supply" name="supply-rows" defaultValue="3" spacing="sm" style={{ ...ROWS, width: "100%", maxWidth: 440, margin: "0 auto" }}>
        {TIERS.map((tier) => (
          <SelectorCard key={tier.value} value={tier.value}>
            <SelectorCardIndicator />
            <SelectorCardMedia style={{ inlineSize: 48, blockSize: 48 }}>
              <Placeholder ratio="square-1x1" />
            </SelectorCardMedia>
            <SelectorCardContent>
              <SelectorCardTitle>{tier.title}</SelectorCardTitle>
              <SelectorCardDescription>{tier.note} supply · ships free</SelectorCardDescription>
            </SelectorCardContent>
            <SelectorCardAside>
              <Price>
                <PriceAmount>{money(tier.each * Number(tier.value))}</PriceAmount>
              </Price>
            </SelectorCardAside>
          </SelectorCard>
        ))}
      </SelectorGroup>
    );
  }
  return (
    <SelectorGroup
      aria-label="Supply"
      name="supply-tiles"
      defaultValue="3"
      layout="grid"
      columns={3}
      collapse={false}
      spacing="sm"
      contentAlign="center"
      style={{ ...TILES, width: "100%", maxWidth: 440, margin: "0 auto" }}
    >
      {TIERS.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value} orientation="column" size="sm" align="center">
          {tier.popular ? <SelectorCardLabel position="top-center">Popular</SelectorCardLabel> : null}
          <SelectorCardIndicator hidden />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price size="sm" align="center" layout="stacked">
              <PriceCompare>{money(tier.compare)}</PriceCompare>
              <PriceAmount>
                {money(tier.each)}
                <PriceSuffix> / jar</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

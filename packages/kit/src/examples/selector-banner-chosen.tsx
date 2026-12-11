import { type CommerceStyle } from "../primitives/tokens";
import { Price, PriceAmount, PriceSuffix } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";

const TIERS = [
  { value: "1", title: "1 bag", banner: "Save 10%", price: 3600 },
  { value: "2", title: "2 bags", banner: "Save 20%", price: 3200 },
  { value: "3", title: "3 bags", banner: "Save 30%", price: 2800 },
];

// Resting banners are quiet; the chosen card's banner takes the brand's fill. Gradients work: the fill is a background.
const BANNERS = {
  flat: {
    "--ec-banner-bg": "var(--ec-surface)",
    "--ec-banner-fg": "var(--ec-ink)",
    "--ec-banner-selected-bg": "var(--ec-brand)",
    "--ec-banner-selected-fg": "var(--ec-brand-fg)",
  },
  gradient: {
    "--ec-banner-bg": "var(--ec-surface)",
    "--ec-banner-fg": "var(--ec-ink)",
    "--ec-banner-selected-bg": "linear-gradient(90deg, var(--ec-brand), var(--ec-brand-hover))",
    "--ec-banner-selected-fg": "var(--ec-brand-fg)",
  },
} satisfies Record<string, CommerceStyle>;

export const previews = [
  { label: "Chosen banner", props: { look: "flat" } },
  { label: "Gradient", props: { look: "gradient" } },
];

/** Every tier carries a saving banner; the chosen tier's banner changes color with the card. */
export default function BannerChosen({ look = "flat" }: { look?: keyof typeof BANNERS }) {
  return (
    <SelectorGroup
      aria-label="Bags"
      name="bags"
      defaultValue="2"
      layout="grid"
      columns={3}
      style={{ ...BANNERS[look], "--cui-selector-column-min-width": "calc(var(--cui-spacing) * 21)" } as CommerceStyle}
    >
      {TIERS.map((tier) => (
        <SelectorCard key={tier.value} value={tier.value} size="sm" orientation="column" align="center">
          <SelectorCardHeader variant="accent" justify="center">
            {tier.banner}
          </SelectorCardHeader>
          <SelectorCardIndicator hidden />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>{tier.title}</SelectorCardTitle>
          </SelectorCardContent>
          <SelectorCardAside>
            <Price size="sm" align="center">
              <PriceAmount>
                {money(tier.price)}
                <PriceSuffix>/bag</PriceSuffix>
              </PriceAmount>
            </Price>
          </SelectorCardAside>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

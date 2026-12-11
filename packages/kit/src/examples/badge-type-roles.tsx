import { Badge } from "../primitives/badge";
import { Button } from "../primitives/button";
import { Price, PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { type CommerceStyle } from "../primitives/tokens";
import { money } from "./_lib/money";

export const previews = [
  { label: "Brand as set", props: {} },
  { label: "Mono controls, plain labels", props: { look: "mono" } },
];

/**
 * The type roles a brand may set and a wrapper may scope: --ec-label-case is the case of badges and small labels,
 * --ec-font-control the face of buttons, swatches and badges, --ec-weight-ui the weight of prices and option titles,
 * and .ec-font-accent the accent face for one word of a heading.
 */
const LOOKS = {
  brand: {},
  mono: {
    "--ec-label-case": "none",
    "--ec-font-control": "var(--ec-font-mono)",
    "--ec-weight-ui": "400",
    "--ec-font-accent": "var(--ec-font-mono)",
  },
} satisfies Record<string, CommerceStyle>;

/** Badge, price and button reading the brand's type roles, as set and re-scoped on one wrapper. */
export default function BadgeTypeRoles({ look = "brand" }: { look?: keyof typeof LOOKS }) {
  return (
    <div style={{ ...LOOKS[look], display: "grid", gap: "var(--cui-space-3)", width: "100%", maxWidth: 340, margin: "0 auto" } as CommerceStyle}>
      <h3 className="ec-h3" style={{ margin: 0 }}>
        Built for <span className="ec-font-accent">every day</span>
      </h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--cui-space-2)" }}>
        <Badge variant="popular">Most popular</Badge>
        <Badge variant="sale">Save 20%</Badge>
      </div>
      <Price>
        <PriceAmount>{money(2995)}</PriceAmount>
        <PriceCompare>{money(4990)}</PriceCompare>
        <PriceBadge>{`Save ${money(1995)}`}</PriceBadge>
      </Price>
      <Button block>Add to cart</Button>
    </div>
  );
}

import { Badge } from "../primitives/badge";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";

export const previews = [
  { label: "Beside a price", props: {} },
  { label: "Small", props: { size: "sm" } },
];

/** The soft saving tint beside a price: quieter than `sale`, which stays the discount's own strong color. */
export default function BadgeSavings({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--cui-space-2) var(--cui-space-3)" }}>
      <Price variant="display">
        <PriceAmount>{money(3900)}</PriceAmount>
        <PriceCompare>{money(4900)}</PriceCompare>
      </Price>
      <Badge variant="savings" size={size}>
        You save {money(1000)}
      </Badge>
    </div>
  );
}

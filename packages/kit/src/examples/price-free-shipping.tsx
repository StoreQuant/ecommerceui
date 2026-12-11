import { Price, PriceAmount, PriceBadge } from "../primitives/price";
import { money } from "./_lib/money";

export const previews = [
  { label: "Perk", props: { tag: "perk" } },
  { label: "Price label", props: { tag: "label" } },
];

/** Display price paired with a positive perk badge or a solid price label. */
export default function PriceFreeShipping({ tag = "perk" }: { tag?: "perk" | "label" }) {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Price variant="display">
        <PriceAmount>{money(8900, 2)}</PriceAmount>
        {tag === "perk" ? <PriceBadge variant="positive">Free shipping</PriceBadge> : <PriceBadge variant="solid">Launch price</PriceBadge>}
      </Price>
    </div>
  );
}

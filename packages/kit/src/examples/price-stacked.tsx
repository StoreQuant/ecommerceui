import { Price, PriceAmount, PriceCompare, PriceUnit } from "../primitives/price";
import { money } from "./_lib/money";

export const previews = [
  { label: "Per serving", props: { unit: "serving" } },
  { label: "Per delivery", props: { unit: "delivery" } },
];

/** Stacked compact price aligned to the end edge with a unit caption underneath. */
export default function PriceStacked({ unit = "serving" }: { unit?: "serving" | "delivery" }) {
  return unit === "serving" ? (
    <Price layout="stacked" align="end">
      <PriceCompare>{money(18000)}</PriceCompare>
      <PriceAmount>{money(11700)}</PriceAmount>
      <PriceUnit>{`${money(130)}/serving`}</PriceUnit>
    </Price>
  ) : (
    <Price layout="stacked" align="end">
      <PriceCompare>{money(3495)}</PriceCompare>
      <PriceAmount>{money(2995)}</PriceAmount>
      <PriceUnit>per delivery</PriceUnit>
    </Price>
  );
}

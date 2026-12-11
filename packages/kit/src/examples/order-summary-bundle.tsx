import {
  OrderSummary,
  OrderSummaryContent,
  OrderSummaryDescription,
  OrderSummaryDisclosure,
  OrderSummaryDisclosurePanel,
  OrderSummaryDisclosureTrigger,
  OrderSummaryHeader,
  OrderSummaryLine,
  OrderSummaryList,
  OrderSummaryListItem,
  OrderSummaryPrices,
  OrderSummaryTitle,
  OrderSummaryTotal,
} from "../widgets/order-summary";
import { PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";

const contents = [
  `3 Premium T-Shirts (${money(14997)} value)`,
  `1 Designer Hoodie (${money(9999)} value)`,
  `Accessory Pack (${money(4999)} value)`,
];
const perks = ["30-day money-back guarantee", "Free shipping"];

/** Bundle order summary combining a collapsible contents list with a checked perks list. */
export default function OrderSummaryBundle() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <OrderSummary variant="card">
        <OrderSummaryHeader render={<h2 />}>Your bundle</OrderSummaryHeader>
        <OrderSummaryLine>
          <OrderSummaryContent>
            <OrderSummaryTitle>Ultimate Wardrobe Bundle</OrderSummaryTitle>
            <OrderSummaryDescription>3 tees, 1 hoodie and an accessory pack</OrderSummaryDescription>
            <OrderSummaryPrices>
              <PriceCompare>{money(29995)}</PriceCompare>
              <PriceAmount>{money(19995)}</PriceAmount>
            </OrderSummaryPrices>
          </OrderSummaryContent>
        </OrderSummaryLine>
        <OrderSummaryDisclosure>
          <OrderSummaryDisclosureTrigger>Bundle contents</OrderSummaryDisclosureTrigger>
          <OrderSummaryDisclosurePanel>
            <OrderSummaryList>
              {contents.map((item) => (
                <OrderSummaryListItem key={item}>{item}</OrderSummaryListItem>
              ))}
            </OrderSummaryList>
          </OrderSummaryDisclosurePanel>
        </OrderSummaryDisclosure>
        <OrderSummaryList>
          {perks.map((perk) => (
            <OrderSummaryListItem key={perk}>{perk}</OrderSummaryListItem>
          ))}
        </OrderSummaryList>
        <OrderSummaryTotal>
          <span>Total</span>
          <OrderSummaryPrices>
            <PriceBadge size="sm">{`Save ${money(10000)}`}</PriceBadge>
            <PriceAmount>{money(19995)}</PriceAmount>
          </OrderSummaryPrices>
        </OrderSummaryTotal>
      </OrderSummary>
    </div>
  );
}

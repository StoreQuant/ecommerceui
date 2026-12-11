import {
  OrderSummary,
  OrderSummaryContent,
  OrderSummaryDescription,
  OrderSummaryHeader,
  OrderSummaryLine,
  OrderSummaryPrices,
  OrderSummarySection,
  OrderSummarySectionTitle,
  OrderSummaryTitle,
  OrderSummaryTotal,
} from "../widgets/order-summary";
import { PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";

/** Plain order summary grouping first-order welcome gifts under a section heading. */
export default function OrderSummaryKit() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <OrderSummary>
        <OrderSummaryHeader render={<h2 />}>Your starter kit</OrderSummaryHeader>
        <OrderSummaryLine>
          <OrderSummaryContent>
            <OrderSummaryTitle>4-Month Delivery</OrderSummaryTitle>
            <OrderSummaryDescription>A 4-month supply, delivered every 4 months</OrderSummaryDescription>
            <OrderSummaryPrices>
              <PriceAmount>{money(11960)}</PriceAmount>
            </OrderSummaryPrices>
          </OrderSummaryContent>
        </OrderSummaryLine>
        <OrderSummarySection>
          <OrderSummarySectionTitle>With your first order</OrderSummarySectionTitle>
          <OrderSummaryLine>
            <OrderSummaryContent>
              <OrderSummaryTitle>Welcome Kit</OrderSummaryTitle>
              <OrderSummaryDescription>A mystery gift, early access and a sticker</OrderSummaryDescription>
              <OrderSummaryPrices>
                <PriceCompare>{money(4000, 2)}</PriceCompare>
                <PriceAmount>Free</PriceAmount>
              </OrderSummaryPrices>
            </OrderSummaryContent>
          </OrderSummaryLine>
        </OrderSummarySection>
        <OrderSummaryTotal>
          <span>Total</span>
          <OrderSummaryPrices>
            <PriceBadge size="sm">{`Save ${money(4000)}`}</PriceBadge>
            <PriceCompare>{money(15960)}</PriceCompare>
            <PriceAmount>{money(11960)}</PriceAmount>
          </OrderSummaryPrices>
        </OrderSummaryTotal>
      </OrderSummary>
    </div>
  );
}

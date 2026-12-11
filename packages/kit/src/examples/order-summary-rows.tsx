import {
  OrderSummary,
  OrderSummaryContent,
  OrderSummaryDescription,
  OrderSummaryHeader,
  OrderSummaryLine,
  OrderSummaryMedia,
  OrderSummaryPrices,
  OrderSummaryRow,
  OrderSummaryTitle,
  OrderSummaryTotal,
} from "../widgets/order-summary";
import { PriceAmount } from "../primitives/price";
import { money } from "./_lib/money";
import { IconPlaceholder } from "./_lib/placeholder";

// Every figure is the host's: the code takes $5.00 off the subtotal, tax is 8.25% of what is left.
const rows = [
  { label: "Subtotal", value: money(4999) },
  { label: "Discount (WELCOME10)", value: `−${money(500, 2)}` },
  { label: "Shipping", value: "Free" },
  { label: "Estimated tax", value: money(371) },
];

/** Card order summary listing subtotal, promo code discount, shipping and estimated tax rows. */
export default function OrderSummaryRows() {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <OrderSummary variant="card">
        <OrderSummaryHeader render={<h2 />}>Order summary</OrderSummaryHeader>
        <OrderSummaryLine>
          <OrderSummaryMedia>
            <IconPlaceholder size="md" radius="md" />
          </OrderSummaryMedia>
          <OrderSummaryContent>
            <OrderSummaryTitle>Premium T-Shirt</OrderSummaryTitle>
            <OrderSummaryDescription>Black / M</OrderSummaryDescription>
            <OrderSummaryPrices>
              <PriceAmount>{money(4999)}</PriceAmount>
            </OrderSummaryPrices>
          </OrderSummaryContent>
        </OrderSummaryLine>
        {rows.map((row) => (
          <OrderSummaryRow key={row.label}>
            <span>{row.label}</span>
            <span>{row.value}</span>
          </OrderSummaryRow>
        ))}
        <OrderSummaryTotal>
          <span>Total</span>
          <OrderSummaryPrices>
            <PriceAmount>{money(4870)}</PriceAmount>
          </OrderSummaryPrices>
        </OrderSummaryTotal>
      </OrderSummary>
    </div>
  );
}

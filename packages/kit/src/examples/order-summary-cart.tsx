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
import { PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";
import { IconPlaceholder } from "./_lib/placeholder";

const lines = [
  { id: "black-m", title: "Premium T-Shirt", variant: "Black / M", was: 11998, price: 9998, quantity: 2 },
  { id: "white-l", title: "Premium T-Shirt", variant: "White / L", was: 5999, price: 4999, quantity: 1 },
];

export const previews = [{ label: "Card" }, { label: "Plain", props: { variant: "plain" } }];

/** Cart order summary with item thumbnails, quantity badges, subtotal rows and savings total. */
export default function OrderSummaryCart({ variant = "card" }: { variant?: "plain" | "card" }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <OrderSummary variant={variant}>
        <OrderSummaryHeader render={<h2 />}>Your cart (3 items)</OrderSummaryHeader>
        {lines.map((line) => (
          <OrderSummaryLine key={line.id}>
            <OrderSummaryMedia quantity={line.quantity}>
              <IconPlaceholder size="md" radius="md" />
            </OrderSummaryMedia>
            <OrderSummaryContent>
              <OrderSummaryTitle>{line.title}</OrderSummaryTitle>
              <OrderSummaryDescription>{line.variant}</OrderSummaryDescription>
              <OrderSummaryPrices>
                <PriceCompare>{money(line.was)}</PriceCompare>
                <PriceAmount>{money(line.price)}</PriceAmount>
              </OrderSummaryPrices>
            </OrderSummaryContent>
          </OrderSummaryLine>
        ))}
        <OrderSummaryRow>
          <span>Subtotal</span>
          <span>{money(14997)}</span>
        </OrderSummaryRow>
        <OrderSummaryRow>
          <span>Shipping</span>
          <span>{money(599)}</span>
        </OrderSummaryRow>
        <OrderSummaryTotal>
          <span>Total</span>
          <OrderSummaryPrices>
            <PriceBadge size="sm">{`Save ${money(3000)}`}</PriceBadge>
            <PriceAmount>{money(15596)}</PriceAmount>
          </OrderSummaryPrices>
        </OrderSummaryTotal>
      </OrderSummary>
    </div>
  );
}

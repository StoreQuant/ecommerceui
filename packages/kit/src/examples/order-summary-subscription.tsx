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
  OrderSummaryMedia,
  OrderSummaryPrices,
  OrderSummaryTitle,
  OrderSummaryTotal,
} from "../widgets/order-summary";
import { PriceAmount, PriceBadge, PriceCompare } from "../primitives/price";
import { money } from "./_lib/money";
import { IconPlaceholder } from "./_lib/placeholder";

const included = ["3 Premium T-Shirts", "Member-only discounts", "Free shipping on every order", "Early access to new releases"];

export const previews = [
  { label: "Open" },
  { label: "Closed", props: { defaultOpen: false } },
  { label: "Disabled", props: { defaultOpen: false, disabled: true } },
];

/** Subscription order summary with an expandable disclosure listing included benefits. */
export default function OrderSummarySubscription({ defaultOpen = true, disabled = false }: { defaultOpen?: boolean; disabled?: boolean }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <OrderSummary variant="card">
        <OrderSummaryHeader render={<h2 />}>Subscription box</OrderSummaryHeader>
        <OrderSummaryLine>
          <OrderSummaryMedia>
            <IconPlaceholder size="md" radius="md" />
          </OrderSummaryMedia>
          <OrderSummaryContent>
            <OrderSummaryTitle>Monthly Sampler</OrderSummaryTitle>
            <OrderSummaryDescription>Delivered every 30 days</OrderSummaryDescription>
            <OrderSummaryPrices>
              <PriceCompare>{money(8999)}</PriceCompare>
              <PriceAmount>{`${money(5999)}/mo`}</PriceAmount>
            </OrderSummaryPrices>
          </OrderSummaryContent>
        </OrderSummaryLine>
        <OrderSummaryDisclosure defaultOpen={defaultOpen} disabled={disabled}>
          <OrderSummaryDisclosureTrigger>What’s included</OrderSummaryDisclosureTrigger>
          <OrderSummaryDisclosurePanel>
            <OrderSummaryList>
              {included.map((item) => (
                <OrderSummaryListItem key={item}>{item}</OrderSummaryListItem>
              ))}
            </OrderSummaryList>
          </OrderSummaryDisclosurePanel>
        </OrderSummaryDisclosure>
        <OrderSummaryTotal>
          <span>Total</span>
          <OrderSummaryPrices>
            <PriceBadge size="sm">33% off</PriceBadge>
            <PriceAmount>{`${money(5999)}/mo`}</PriceAmount>
          </OrderSummaryPrices>
        </OrderSummaryTotal>
      </OrderSummary>
    </div>
  );
}

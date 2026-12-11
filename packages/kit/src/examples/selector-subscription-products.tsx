import { Price, PriceAmount, PriceCompare, PriceGroup, PriceNote } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardFooter,
  SelectorCardIndicator,
  SelectorCardMedia,
  SelectorCardProduct,
  SelectorCardProductQuantity,
  SelectorCardProducts,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Sparkle = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path {...stroke} d="M14 2c0 4.5 2 7.5 6.5 8.5C16 11.5 14 14.5 14 19c0-4.5-2-7.5-6.5-8.5C12 9.5 14 6.5 14 2ZM5.5 14c0 2 1 3.2 3 3.6-2 .4-3 1.6-3 3.6 0-2-1-3.2-3-3.6 2-.4 3-1.6 3-3.6Z" />
  </svg>
);
const Clock = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle {...stroke} cx="12" cy="12" r="9.5" />
    <path {...stroke} d="M12 6.5V12l4 2" />
  </svg>
);
const Shield = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path {...stroke} d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.3 7.5 10 4.3-1.7 7.5-5.4 7.5-10v-6L12 2.5Z" />
    <path {...stroke} d="m8.8 12 2.2 2.2 4.2-4.4" />
  </svg>
);

const perks = [
  { icon: <Sparkle />, text: "20% off this and every future delivery" },
  { icon: <Clock />, text: "A 1-month supply, delivered monthly" },
  { icon: <Shield />, text: "Free shipping. Skip or cancel anytime." },
];
// Each plan's price is the sum of what it ships; the subscription takes 20% off every line.
const plans = [
  {
    value: "once",
    title: "Buy once",
    subtitle: null,
    compare: null,
    price: 8000,
    note: null,
    perks: false,
    products: [
      { name: "Daily Face Cream", quantity: 2, price: 5600, compare: null },
      { name: "Hydrating Serum", quantity: 1, price: 2400, compare: null },
    ],
  },
  {
    value: "monthly",
    title: "Monthly delivery",
    subtitle: "Subscribe and save 20%",
    compare: 8000,
    price: 6400,
    note: "per delivery",
    perks: true,
    products: [
      { name: "Daily Face Cream", quantity: 2, price: 4480, compare: 5600 },
      { name: "Hydrating Serum", quantity: 1, price: 1920, compare: 2400 },
    ],
  },
];

/** Buy once or subscribe: each plan lists what arrives, and the subscription lists its perks. */
export default function SubscriptionProducts() {
  return (
    <SelectorGroup aria-label="Purchase" name="purchase" defaultValue="monthly">
      {plans.map((plan) => (
        <SelectorCard key={plan.value} value={plan.value} align="start">
          <SelectorCardIndicator />
          <SelectorCardContent>
            <SelectorCardTitle>{plan.title}</SelectorCardTitle>
            {plan.subtitle ? <SelectorCardDescription>{plan.subtitle}</SelectorCardDescription> : null}
          </SelectorCardContent>
          <SelectorCardAside>
            <Price variant="display" layout="stacked" align="end">
              <PriceGroup>
                {plan.compare ? <PriceCompare>{money(plan.compare, 2)}</PriceCompare> : null}
                <PriceAmount>{money(plan.price, 2)}</PriceAmount>
              </PriceGroup>
              {plan.note ? <PriceNote>{plan.note}</PriceNote> : null}
            </Price>
          </SelectorCardAside>
          <SelectorCardProducts reveal="selected">
            {plan.products.map((product) => (
              <SelectorCardProduct key={product.name}>
                <SelectorCardMedia>
                  <Placeholder ratio="square-1x1" />
                </SelectorCardMedia>
                <span>
                  <SelectorCardProductQuantity>{`${product.quantity} × `}</SelectorCardProductQuantity>
                  {product.name}
                </span>
                <Price variant="display" layout="stacked" align="end" size="sm">
                  <PriceAmount>{money(product.price, 2)}</PriceAmount>
                  {product.compare ? <PriceCompare>{money(product.compare, 2)}</PriceCompare> : null}
                </Price>
              </SelectorCardProduct>
            ))}
          </SelectorCardProducts>
          {plan.perks ? (
            <SelectorCardFooter variant="plain" reveal="selected">
              <SelectorCardFeatures>
                {perks.map((perk) => (
                  <SelectorCardFeature key={perk.text} icon={perk.icon}>
                    {perk.text}
                  </SelectorCardFeature>
                ))}
              </SelectorCardFeatures>
            </SelectorCardFooter>
          ) : null}
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

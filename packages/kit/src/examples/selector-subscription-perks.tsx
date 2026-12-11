import { Price, PriceAmount, PriceCompare, PriceGroup, PriceNote } from "../primitives/price";
import {
  SelectorCard,
  SelectorCardAside,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardFeature,
  SelectorCardFeatures,
  SelectorCardFooter,
  SelectorCardHeader,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";
import type { ReactNode } from "react";
import { money } from "./_lib/money";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Truck = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path {...stroke} d="M2 5.5h13v10H2zM15 9h4l3 3.5v3h-7" />
    <circle {...stroke} cx="6" cy="17.5" r="2" />
    <circle {...stroke} cx="18" cy="17.5" r="2" />
  </svg>
);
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

type Plan = {
  value: string;
  title: string;
  subtitle?: string;
  compare?: number;
  price: number;
  note?: string;
  banner?: string;
  perks: { icon: ReactNode; text: string }[];
};
const plans: Plan[] = [
  { value: "once", title: "Buy once", price: 3300, perks: [{ icon: <Truck />, text: "Shipping calculated at checkout" }] },
  {
    value: "monthly",
    title: "Monthly delivery",
    subtitle: "Subscribe and save 20%",
    compare: 3300,
    price: 2640,
    note: "per month",
    perks: [
      { icon: <Sparkle />, text: "20% off this and every future delivery" },
      { icon: <Clock />, text: "A 1-month supply, delivered monthly" },
      { icon: <Shield />, text: "Free shipping. Skip or cancel anytime." },
    ],
  },
  {
    value: "quarterly",
    title: "3-month delivery",
    subtitle: "Subscribe and save 25%",
    compare: 9900,
    price: 7425,
    note: `${money(2475, 2)}/month`,
    banner: "Best value",
    perks: [
      { icon: <Sparkle />, text: "25% off this and every future delivery" },
      { icon: <Clock />, text: "A 3-month supply, delivered every 3 months" },
      { icon: <Shield />, text: "Free shipping. Skip or cancel anytime." },
    ],
  },
];

/** One-time against two subscription cadences; the chosen plan opens its perks. */
export default function SubscriptionPerks() {
  return (
    <SelectorGroup aria-label="Delivery" name="delivery" defaultValue="monthly">
      {plans.map((plan) => (
        <SelectorCard key={plan.value} value={plan.value}>
          {plan.banner ? (
            <SelectorCardHeader variant="accent" justify="center">
              {plan.banner}
            </SelectorCardHeader>
          ) : null}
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
          <SelectorCardFooter variant="plain" reveal="selected">
            <SelectorCardFeatures>
              {plan.perks.map((perk) => (
                <SelectorCardFeature key={perk.text} icon={perk.icon}>
                  {perk.text}
                </SelectorCardFeature>
              ))}
            </SelectorCardFeatures>
          </SelectorCardFooter>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}

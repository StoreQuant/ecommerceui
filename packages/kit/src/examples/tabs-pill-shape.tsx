import { type CommerceStyle } from "../primitives/tokens";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

export const previews = [
  { label: "Full pill, no edge", props: { variant: "pills" } },
  { label: "Chips with their own edge", props: { variant: "chips" } },
];

const PLANS = [
  { value: "once", label: "One-time", body: "One pouch, 30 servings. Pay once, no subscription." },
  { value: "monthly", label: "Monthly", body: "A pouch every 30 days at 20% off. Skip or cancel anytime." },
  { value: "quarterly", label: "Quarterly", body: "Three pouches every 90 days at 30% off, shipped free." },
];

/**
 * One tab list in a look of its own. Pills: the track's edge and corners and the thumb's corners are tokens, and
 * --ec-control-thumb-border rings the thumb. Chips: --ec-control-thumb-border is the chosen chip's edge, apart
 * from its fill.
 */
const LOOKS = {
  pills: {
    "--cui-tabs-track-border": "0 solid transparent",
    "--cui-tabs-track-radius": "var(--cui-radius-full)",
    "--cui-tabs-thumb-radius": "var(--cui-radius-full)",
    "--ec-control-thumb-border": "var(--ec-border-strong)",
  },
  chips: {
    "--ec-control-thumb": "var(--ec-brand-subtle)",
    "--ec-control-thumb-fg": "var(--ec-brand-ink)",
    "--ec-control-thumb-border": "var(--ec-brand)",
  },
} satisfies Record<string, CommerceStyle>;

/** Pills as one full pill, and chips whose chosen edge differs from their fill: tokens and roles scoped on the tabs. */
export default function TabsPillShape({ variant = "pills" }: { variant?: "pills" | "chips" }) {
  return (
    <Tabs variant={variant} defaultValue="monthly" style={{ width: "100%", maxWidth: 440, margin: "0 auto", ...LOOKS[variant] } as CommerceStyle}>
      <TabsList layout={variant === "pills" ? "fill" : undefined} aria-label="Purchase options">
        {PLANS.map((plan) => (
          <TabsTrigger key={plan.value} value={plan.value}>
            {plan.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {PLANS.map((plan) => (
        <TabsContent key={plan.value} value={plan.value}>
          {plan.body}
        </TabsContent>
      ))}
    </Tabs>
  );
}

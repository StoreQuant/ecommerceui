import { type CommerceStyle } from "../primitives/tokens";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

export const previews = [
  { label: "Pills", props: { variant: "pills" } },
  { label: "Chips", props: { variant: "chips" } },
];

const PLANS = [
  { value: "once", label: "One-time", body: "One pouch, 30 servings. Pay once, no subscription." },
  { value: "monthly", label: "Monthly", body: "A pouch every 30 days at 20% off. Skip or cancel anytime." },
  { value: "quarterly", label: "Quarterly", body: "Three pouches every 90 days at 30% off, shipped free." },
];

/** The control role a brand.json `roles.control` sets, scoped here on a wrapper: a segmented selector group reads the same five tokens. */
const CONTROL = {
  "--ec-control-track": "var(--ec-brand-subtle)",
  "--ec-control-fg": "var(--ec-brand-ink)",
  "--ec-control-thumb": "var(--ec-brand)",
  "--ec-control-thumb-fg": "var(--ec-brand-fg)",
  "--ec-control-thumb-shadow": "none",
} as CommerceStyle;

/**
 * The chosen tab in the brand's control colors. Pills paint the track, the resting labels, the thumb and its label;
 * chips fill the chosen chip with the thumb pair.
 */
export default function TabsControlLook({ variant = "pills" }: { variant?: "pills" | "chips" }) {
  return (
    <Tabs variant={variant} defaultValue="monthly" style={{ width: "100%", maxWidth: 440, margin: "0 auto", ...CONTROL }}>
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

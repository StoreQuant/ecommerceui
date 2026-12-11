import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

const PLANS = [
  { value: "once", label: "One-time", body: "One pouch, 30 servings. Pay once, no subscription." },
  { value: "monthly", label: "Monthly", body: "A pouch every 30 days at 20% off. Skip or cancel anytime." },
];

/** The pills variant with `layout="fill"`: the triggers share the list's width equally, as a two-way switch above a buy box. */
export default function TabsPillsFill() {
  return (
    <Tabs variant="pills" defaultValue="monthly" style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <TabsList layout="fill" aria-label="Purchase options">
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

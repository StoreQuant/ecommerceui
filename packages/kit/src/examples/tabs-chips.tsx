import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

const GOALS = [
  { value: "focus", label: "Focus", body: "Lion's mane and L-theanine for calm, steady attention through the afternoon." },
  { value: "sleep", label: "Sleep", body: "Magnesium glycinate and tart cherry to wind down without next-day fog." },
  { value: "energy", label: "Energy", body: "B vitamins and green tea caffeine, released slowly over four hours." },
  { value: "gut", label: "Gut", body: "Three probiotic strains and a prebiotic fiber that feeds them." },
];

/** `variant="chips"`: each tab is its own outlined chip and the chosen one is filled, for a row of goals or categories. */
export default function TabsChips() {
  return (
    <Tabs variant="chips" defaultValue="focus" style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <TabsList aria-label="Shop by goal">
        {GOALS.map((goal) => (
          <TabsTrigger key={goal.value} value={goal.value}>
            {goal.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {GOALS.map((goal) => (
        <TabsContent key={goal.value} value={goal.value}>
          {goal.body}
        </TabsContent>
      ))}
    </Tabs>
  );
}

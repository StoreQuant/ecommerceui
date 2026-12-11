import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

export const previews = [
  { label: "Medium", props: { size: "md" } },
  { label: "Small", props: { size: "sm" } },
  { label: "Large", props: { size: "lg" } },
];

const PANELS = [
  { value: "formula", label: "Formula", body: "Twelve whole-food greens, a prebiotic fiber blend and vitamin C from acerola. Third-party tested on every lot." },
  { value: "use", label: "How to use", body: "One scoop in 300ml of cold water or oat milk, before breakfast. Shake for ten seconds." },
  { value: "shipping", label: "Shipping", body: "Orders before 2pm ship the same day. Free shipping on every subscription." },
];

/** Product details under a buy box: the underline variant, in three sizes. Every size keeps a 44px tap area. */
export default function TabsDetails({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Tabs defaultValue="formula" size={size} style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <TabsList aria-label="Product details">
        {PANELS.map((panel) => (
          <TabsTrigger key={panel.value} value={panel.value}>
            {panel.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {PANELS.map((panel) => (
        <TabsContent key={panel.value} value={panel.value}>
          {panel.body}
        </TabsContent>
      ))}
    </Tabs>
  );
}

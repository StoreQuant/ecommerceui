import type { CSSProperties } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

const SECTIONS = [
  { value: "ingredients", label: "Ingredients", body: "Organic spirulina, chlorella, wheatgrass, beetroot and nine more whole foods." },
  { value: "benefits", label: "Benefits", body: "Daily vitamins and minerals, fiber for digestion and antioxidants from whole foods." },
  { value: "studies", label: "Studies", body: "Two independent studies on absorption, linked in full below." },
  { value: "faq", label: "FAQ", body: "Vegan, gluten free and free of added sugar. Safe with most medication; ask your doctor." },
];

/** `layout="grid"` wraps the pills into `--cui-tabs-columns` equal columns: two rows of two on a phone, set here on the list. */
export default function TabsGrid() {
  return (
    <Tabs variant="pills" defaultValue="ingredients" style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <TabsList layout="grid" aria-label="About the formula" style={{ "--cui-tabs-columns": 2 } as CSSProperties}>
        {SECTIONS.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {SECTIONS.map((section) => (
        <TabsContent key={section.value} value={section.value}>
          {section.body}
        </TabsContent>
      ))}
    </Tabs>
  );
}

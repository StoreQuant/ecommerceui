import { type CommerceStyle } from "../primitives/tokens";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../primitives/accordion";

export const previews = [
  { label: "Rules below", props: { rules: "below" } },
  { label: "Rules all round", props: { rules: "all" } },
];

const ITEMS = [
  { value: "dose", q: "How much should I take?", a: "Two capsules with breakfast. Do not exceed four in a day." },
  { value: "results", q: "When will I notice a difference?", a: "Most customers report steadier energy within two weeks of daily use." },
  { value: "guarantee", q: "What if it does not work for me?", a: "Email us within 60 days for a full refund, even on an empty bottle." },
];

/** The mark in the brand ink at 20px: --cui-accordion-icon-color and --cui-accordion-icon-size on the accordion. */
const MARK = { "--cui-accordion-icon-color": "var(--ec-brand-ink)", "--cui-accordion-icon-size": "20px" } satisfies CommerceStyle;

/**
 * `icon="plus-minus"`: the plus's upright turns down into a minus when its panel opens. `rules="below"` rules under
 * each question only, so the list starts with no rule above it.
 */
export default function AccordionPlusMinus({ rules = "below" }: { rules?: "all" | "below" }) {
  return (
    <Accordion rules={rules} defaultValue={["dose"]} style={{ ...MARK, width: "100%", maxWidth: 560, margin: "0 auto" }}>
      {ITEMS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger icon="plus-minus">{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

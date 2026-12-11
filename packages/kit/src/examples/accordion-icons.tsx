import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../primitives/accordion";

export const previews = [
  { label: "Plus", props: { icon: "plus" } },
  { label: "Your icon", props: { icon: "custom" } },
];

const ITEMS = [
  { value: "dose", q: "How much should I take?", a: "Two capsules with breakfast. Do not exceed four in a day." },
  { value: "results", q: "When will I notice a difference?", a: "Most customers report steadier energy within two weeks of daily use." },
  { value: "guarantee", q: "What if it does not work for me?", a: "Email us within 60 days for a full refund, even on an empty bottle." },
];

/** A decorative icon of your own: it fills the 20px icon box and does not turn. */
function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
    </svg>
  );
}

/** `icon="plus"` turns a plus into a cross when open; a node in `icon` replaces the chevron with your own mark. */
export default function AccordionIcons({ icon = "plus" }: { icon?: "plus" | "custom" }) {
  return (
    <Accordion variant="cards" defaultValue={["dose"]} style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      {ITEMS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger icon={icon === "plus" ? "plus" : <Arrow />}>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

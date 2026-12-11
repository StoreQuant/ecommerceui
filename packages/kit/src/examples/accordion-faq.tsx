import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../primitives/accordion";

export const previews = [
  { label: "Divided", props: { variant: "divided" } },
  { label: "Cards", props: { variant: "cards" } },
  { label: "Minimal", props: { variant: "minimal" } },
];

const FAQ = [
  { value: "ship", q: "How quickly does my order ship?", a: "Orders placed before 2pm ship the same business day, with tracking sent by email." },
  { value: "cancel", q: "Can I pause or cancel my subscription?", a: "Yes. Skip, swap flavors or cancel in one tap from your account, with no fees." },
  { value: "taste", q: "What does it taste like?", a: "Light citrus and mint. Most people mix it with cold water; oat milk makes it creamier." },
];

/** A FAQ under the offer: the first answer open, each item a disclosure with a chevron that turns over. */
export default function AccordionFaq({ variant = "divided" }: { variant?: "divided" | "cards" | "minimal" }) {
  return (
    <Accordion variant={variant} defaultValue={["ship"]} style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      {FAQ.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

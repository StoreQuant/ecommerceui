import { type CommerceStyle } from "../primitives/tokens";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../primitives/accordion";

export const previews = [
  { label: "Small", props: { size: "sm" } },
  { label: "Large", props: { size: "lg" } },
  { label: "Your icon, turning", props: { own: true } },
];

const ITEMS = [
  { value: "dose", q: "How much should I take?", a: "Two capsules with breakfast. Do not exceed four in a day." },
  { value: "results", q: "When will I notice a difference?", a: "Most customers report steadier energy within two weeks of daily use." },
  { value: "guarantee", q: "What if it does not work for me?", a: "Email us within 60 days for a full refund, even on an empty bottle." },
];

/** A ringed plus of your own: it fills the icon box. */
function CirclePlus() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
      <circle cx="8" cy="8" r="6.75" />
      <path d="M8 5v6M5 8h6" />
    </svg>
  );
}

/** The mark in the brand color: --cui-accordion-icon-color, set on the accordion. */
const BRAND_MARK = { "--cui-accordion-icon-color": "var(--ec-brand)" } as CommerceStyle;

/**
 * `iconSize` sets the mark at three quarters (`sm`) or one and a half (`lg`) of `--cui-accordion-icon-size`. A node in
 * `icon` turns with its panel when `iconTurn` gives the degrees: 45 makes this ringed plus a cross.
 */
export default function AccordionIconSize({ size = "sm", own = false }: { size?: "sm" | "lg"; own?: boolean }) {
  return (
    <Accordion defaultValue={["dose"]} style={{ width: "100%", maxWidth: 560, margin: "0 auto", ...(own ? BRAND_MARK : undefined) }}>
      {ITEMS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          {own ? (
            <AccordionTrigger icon={<CirclePlus />} iconSize="lg" iconTurn={45}>
              {item.q}
            </AccordionTrigger>
          ) : (
            <AccordionTrigger icon="plus" iconSize={size}>
              {item.q}
            </AccordionTrigger>
          )}
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

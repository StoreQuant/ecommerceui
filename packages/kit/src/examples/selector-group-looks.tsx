import { type CommerceStyle } from "../primitives/tokens";
import { SelectorCard, SelectorCardContent, SelectorCardDescription, SelectorCardIndicator, SelectorCardTitle, SelectorGroup, SelectorGroupHeading } from "../selectors/selector";

export const previews = [
  { label: "Thin ring, plain fill", props: {} },
  { label: "Thick ring", props: { look: "thick" } },
];

/**
 * A second chosen look for one group, set on it with roles: the ring's width and color and the fill under it.
 * --cui-selector-indicator-dot sizes the radio's dot; unset, it is a third of the ring. A look that moves the fill sets
 * --ec-selected-fg to `initial`, so a brand's chosen text colour for its own fill does not land on this one.
 */
const LOOKS = {
  thin: {
    "--ec-selected-width": "1px",
    "--ec-selected-bg": "var(--ec-bg)",
    "--ec-selected-fg": "initial",
    "--ec-selected-border": "var(--ec-ink)",
    "--ec-selected-border-fg": "initial",
    "--cui-selector-indicator-dot": "10px",
  },
  thick: { "--ec-selected-width": "3px", "--ec-selected-bg": "var(--ec-surface)", "--ec-selected-fg": "initial", "--cui-selector-indicator-dot": "6px" },
} satisfies Record<string, CommerceStyle>;

const FLAVORS = ["Citrus", "Berry", "Mint"];
const PLANS = [
  { value: "monthly", title: "Monthly", note: "Ships every 30 days" },
  { value: "once", title: "One-time", note: "A single pouch" },
];

/** Two groups on one page: the flavors keep the brand's chosen look, the plans take their own from roles scoped on the group. */
export default function SelectorGroupLooks({ look = "thin" }: { look?: keyof typeof LOOKS }) {
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-5)", width: "100%", maxWidth: 440, margin: "0 auto" }}>
      <SelectorGroup aria-label="Flavor" name="flavor" defaultValue="Citrus" layout="grid" columns={3}>
        <SelectorGroupHeading>Flavor</SelectorGroupHeading>
        {FLAVORS.map((flavor) => (
          <SelectorCard key={flavor} value={flavor} size="sm">
            <SelectorCardIndicator hidden />
            <SelectorCardContent justify="center">
              <SelectorCardTitle>{flavor}</SelectorCardTitle>
            </SelectorCardContent>
          </SelectorCard>
        ))}
      </SelectorGroup>
      <SelectorGroup aria-label="Plan" name="plan" defaultValue="monthly" style={LOOKS[look] as CommerceStyle}>
        <SelectorGroupHeading>Plan</SelectorGroupHeading>
        {PLANS.map((plan) => (
          <SelectorCard key={plan.value} value={plan.value}>
            <SelectorCardIndicator variant="outline" size="xl" />
            <SelectorCardContent>
              <SelectorCardTitle>{plan.title}</SelectorCardTitle>
              <SelectorCardDescription>{plan.note}</SelectorCardDescription>
            </SelectorCardContent>
          </SelectorCard>
        ))}
      </SelectorGroup>
    </div>
  );
}

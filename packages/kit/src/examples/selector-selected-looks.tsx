import { type CommerceStyle } from "../primitives/tokens";
import { SelectorCard, SelectorCardContent, SelectorCardDescription, SelectorCardIndicator, SelectorCardTitle, SelectorGroup, SelectorGroupHeading } from "../selectors/selector";

export const previews = [
  { label: "Tint, plain and ring", props: {} },
  { label: "Dashed resting edge", props: { dashed: true } },
];

const PLANS = [
  { value: "monthly", title: "Monthly", note: "Ships every 30 days" },
  { value: "once", title: "One-time", note: "A single pouch" },
];

const LOOKS = [
  { look: "tint", heading: "tint (default)" },
  { look: "plain", heading: "plain" },
  { look: "ring", heading: "ring" },
] as const;

/** A big dot in a thicker ring: --cui-selector-indicator-dot and --cui-selector-indicator-ring-width on the group. */
const RADIO = { "--cui-selector-indicator-dot": "10px", "--cui-selector-indicator-ring-width": "2px" } satisfies CommerceStyle;

/**
 * One chosen look per group with `selectedLook`: `tint` is the brand's chosen fill and ring, `plain` keeps the resting
 * fill with a chosen edge at the card's width, `ring` keeps the resting fill with an ink ring. `--cui-selector-border-style`
 * draws a dashed resting edge; the chosen ring stays solid.
 */
export default function SelectorSelectedLooks({ dashed = false }: { dashed?: boolean }) {
  return (
    <div style={{ display: "grid", gap: "var(--cui-space-6)", width: "100%", maxWidth: 440, margin: "0 auto" }}>
      {LOOKS.map(({ look, heading }) => (
        <SelectorGroup
          key={look}
          aria-label={`Plan, ${heading}`}
          name={`plan-${look}`}
          defaultValue="monthly"
          layout="grid"
          columns={2}
          collapse={false}
          spacing="sm"
          selectedLook={look}
          style={{ ...RADIO, ...(dashed ? { "--cui-selector-border-style": "dashed" } : {}) } as CommerceStyle}
        >
          <SelectorGroupHeading>{heading}</SelectorGroupHeading>
          {PLANS.map((plan) => (
            <SelectorCard key={plan.value} value={plan.value} size="sm">
              <SelectorCardIndicator variant="outline" size="lg" />
              <SelectorCardContent>
                <SelectorCardTitle>{plan.title}</SelectorCardTitle>
                <SelectorCardDescription>{plan.note}</SelectorCardDescription>
              </SelectorCardContent>
            </SelectorCard>
          ))}
        </SelectorGroup>
      ))}
    </div>
  );
}

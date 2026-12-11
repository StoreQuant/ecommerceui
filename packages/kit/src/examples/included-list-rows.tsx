import { IncludedList, IncludedListHighlight, IncludedListItem, IncludedListValue } from "../primitives/included-list";
import { type CommerceStyle } from "../primitives/tokens";
import { money } from "./_lib/money";

export const previews = [
  { label: "Excluded rows, highlighted lead", props: {} },
  { label: "Plain heavy tick", props: { mark: "plain" } },
  { label: "Brand-ink check", props: { checks: "brand" } },
  { label: "Excluded: faded words, value struck", props: { mark: "plain", excluded: "value" } },
];

const PERKS = [
  { lead: "Free", rest: " shipping on every order", value: "Free", excluded: false },
  { lead: "20% off", rest: " every refill", value: `${money(800)} saved`, excluded: false },
  { lead: "Glass shaker", rest: " with your first order", value: `${money(1800)} value`, excluded: false },
  { lead: "Recipe guide", rest: ", 12 smoothies", value: `${money(900)} value`, excluded: true },
  { lead: "Skip or cancel", rest: " anytime", value: null, excluded: true },
];

/** Excluded rows: a bare cross in the brand ink, faded words left unstruck, and the value struck in the urgent colour. */
const EXCLUDED_LOOK = {
  "--cui-included-list-excluded-mark": "var(--ec-brand-ink)",
  "--cui-included-list-excluded-fg": "var(--ec-ink-subtle)",
  "--cui-included-list-strike": "var(--ec-urgent-fg)",
} as CommerceStyle;

/** The check on the brand's own pair instead of the positive one. */
const BRAND_CHECK = { "--cui-included-list-check-bg": "var(--ec-brand)", "--cui-included-list-check-fg": "var(--ec-brand-fg)" } as CommerceStyle;

/**
 * What one plan includes and what it leaves out: excluded rows draw a cross and strike their label and value, and each
 * row's lead words are marked. The check can be a plain heavy tick at body size, or take another colour pair. An
 * excluded row can strike its value alone, with its own inks for the words, the cross and the line.
 */
export default function IncludedListRows({
  mark = "disc",
  checks = "positive",
  excluded = "row",
}: {
  mark?: "disc" | "plain";
  checks?: "positive" | "brand";
  excluded?: "row" | "value";
}) {
  const style = checks === "brand" ? BRAND_CHECK : excluded === "value" ? EXCLUDED_LOOK : undefined;
  return (
    <div style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
      <IncludedList aria-label="What the monthly plan includes" mark={mark} strike={excluded} style={style}>
        {PERKS.map((perk) => (
          <IncludedListItem key={perk.lead} state={perk.excluded ? "excluded" : undefined}>
            <IncludedListHighlight>{perk.lead}</IncludedListHighlight>
            {perk.rest}
            {perk.value ? <IncludedListValue>{perk.value}</IncludedListValue> : null}
          </IncludedListItem>
        ))}
      </IncludedList>
    </div>
  );
}

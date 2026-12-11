import { IncludedList, IncludedListDescription, IncludedListItem } from "../primitives/included-list";

const TERMS = [
  { name: "Ships every 30 days", note: "Change the date or skip a month from your account" },
  { name: "Cancel any time", note: "No minimum number of orders" },
  { name: "30-day money-back guarantee", note: "On your first bag, opened or not" },
];

/** Subscription terms as check rows, each with a quieter second line of copy. */
export default function IncludedListDescriptions() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <IncludedList aria-label="Subscription terms">
        {TERMS.map((term) => (
          <IncludedListItem key={term.name}>
            {term.name}
            <IncludedListDescription>{term.note}</IncludedListDescription>
          </IncludedListItem>
        ))}
      </IncludedList>
    </div>
  );
}

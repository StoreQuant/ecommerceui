import { IncludedList, IncludedListItem } from "../primitives/included-list";

export const previews = [
  { label: "Plain", props: { check: false } },
  { label: "With checks", props: { check: true } },
];

const GIFTS = ["Glass shaker bottle", "12-recipe guide", "10 travel sachets", "Free 2-day shipping"];

/** Included gifts wrapped as centered chips, with or without leading checks. */
export default function IncludedListChips({ check = false }: { check?: boolean }) {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <IncludedList variant="chips" align="center" aria-label="Free with your first order">
        {GIFTS.map((gift) => (
          <IncludedListItem key={gift} check={check}>
            {gift}
          </IncludedListItem>
        ))}
      </IncludedList>
    </div>
  );
}

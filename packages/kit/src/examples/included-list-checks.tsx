import { IncludedList, IncludedListItem, IncludedListValue } from "../primitives/included-list";
import { money } from "./_lib/money";

const INCLUDED = [
  { name: "Mushroom Coffee, 30 servings", value: money(3600) },
  { name: "Glass shaker bottle", value: `${money(1400)} value` },
  { name: "12-recipe guide", value: `${money(900)} value` },
  { name: "10 travel sachets", value: `${money(800)} value` },
  { name: "2-day shipping", value: "Free" },
];

/** What is in the box as a check list, with each item's value at the end of its line. */
export default function IncludedListChecks() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <IncludedList aria-label="What's included">
        {INCLUDED.map((item) => (
          <IncludedListItem key={item.name}>
            {item.name}
            <IncludedListValue>{item.value}</IncludedListValue>
          </IncludedListItem>
        ))}
      </IncludedList>
    </div>
  );
}

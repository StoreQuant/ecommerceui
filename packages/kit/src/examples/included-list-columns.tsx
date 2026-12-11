import { IncludedList, IncludedListItem } from "../primitives/included-list";

export const previews = [
  { label: "Start", props: { align: "start" } },
  { label: "Centered", props: { align: "center" } },
];

const CLAIMS = ["Organic lion’s mane", "No added sugar", "48 mg of caffeine", "Vegan and gluten-free", "Third-party tested", "Recyclable pouch"];

/** Product highlights arranged in two columns, aligned to the start or centered. */
export default function IncludedListColumns({ align = "start" }: { align?: "start" | "center" }) {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <IncludedList columns={2} align={align} aria-label="Product highlights">
        {CLAIMS.map((claim) => (
          <IncludedListItem key={claim}>{claim}</IncludedListItem>
        ))}
      </IncludedList>
    </div>
  );
}

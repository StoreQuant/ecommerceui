import { Badge } from "../primitives/badge";

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

export const previews = [
  { label: "Medium", props: { size: "md" } },
  { label: "Small", props: { size: "sm" } },
];

/** A positive badge with a leading decorative icon scaled to the label height. */
export default function BadgeIcon({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <Badge variant="positive" size={size}>
      <Check />
      Free shipping
    </Badge>
  );
}

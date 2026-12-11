import { Badge } from "../primitives/badge";

// The first entry is the default size.
export const previews = [
  { label: "Medium", props: { size: "md" } },
  { label: "Small", props: { size: "sm" } },
];

/** Medium standalone and small inline badge sizes. */
export default function BadgeSizes({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <Badge variant="sale" size={size}>
      Save 35%
    </Badge>
  );
}

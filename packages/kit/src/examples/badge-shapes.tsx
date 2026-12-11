import { Badge } from "../primitives/badge";

export const previews = [
  { label: "Pill", props: { shape: "pill" } },
  { label: "Rounded", props: { shape: "rounded" } },
];

/** Pill and rounded badge shapes for matching storefront corner radii. */
export default function BadgeShapes({ shape = "pill" }: { shape?: "pill" | "rounded" }) {
  return (
    <Badge variant="sale" shape={shape}>
      Save 35%
    </Badge>
  );
}

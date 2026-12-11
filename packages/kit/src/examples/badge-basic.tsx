import { Badge } from "../primitives/badge";

const VARIANTS = {
  accent: "Most popular",
  neutral: "Limited edition",
  solid: "Online exclusive",
  outline: "New",
  sale: "Save 35%",
  urgency: "Ends tonight",
  positive: "In stock",
} as const;

type Variant = keyof typeof VARIANTS;

export const previews = (Object.keys(VARIANTS) as Variant[]).map((variant) => ({
  label: variant[0]!.toUpperCase() + variant.slice(1),
  props: { variant },
}));

/** All seven commerce badge variants, each for a distinct storefront role. */
export default function BadgeBasic({ variant = "accent" }: { variant?: Variant }) {
  return <Badge variant={variant}>{VARIANTS[variant]}</Badge>;
}

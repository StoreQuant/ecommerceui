import { Button } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

const LABELS = {
  primary: "Add to cart",
  secondary: "Subscribe instead",
  outline: "View details",
  ghost: "Remove",
  link: "Size guide",
} as const;

type Variant = keyof typeof LABELS;

export const previews = (Object.keys(LABELS) as Variant[]).map((variant) => ({
  label: variant[0]!.toUpperCase() + variant.slice(1),
  props: { variant },
}));

/** All five button variants in one buy-box frame, from the primary buy action to a text link. */
export default function ButtonBasic({ variant = "primary" }: { variant?: Variant }) {
  return (
    <ButtonFrame>
      <Button variant={variant} size="xl" block>
        {LABELS[variant]}
      </Button>
    </ButtonFrame>
  );
}

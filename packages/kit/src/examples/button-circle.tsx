import { Button, ButtonIcon } from "../primitives/button";
import { ButtonFrame } from "./_lib/button-frame";

const SIZES = ["sm", "md", "lg", "xl"] as const;

function Bag() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7h12l1 13H5L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}

/** `shape="circle"`: an icon-only button as wide as its size is tall, 44 to 72px, named by `aria-label`. */
export default function ButtonCircle() {
  return (
    <ButtonFrame>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "var(--cui-space-3)" }}>
        {SIZES.map((size) => (
          <Button key={size} shape="circle" size={size} aria-label="Add to cart">
            <ButtonIcon>
              <Bag />
            </ButtonIcon>
          </Button>
        ))}
        <Button shape="circle" variant="outline" aria-label="Add to cart">
          <ButtonIcon>
            <Bag />
          </ButtonIcon>
        </Button>
      </div>
    </ButtonFrame>
  );
}

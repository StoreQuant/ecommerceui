import { Checkbox } from "../primitives/checkbox";

export const previews = [
  { label: "Pop", props: { animation: "pop" } },
  { label: "Ripple", props: { animation: "ripple" } },
];

/** Checkbox check animations: pop scales the mark in and ripple radiates a ring. */
export default function CheckboxAnimations({ animation = "pop" }: { animation?: "pop" | "ripple" }) {
  return <Checkbox key={animation} name="free-sample" animation={animation} label="Add a free sample" description="Sent with your first order." />;
}

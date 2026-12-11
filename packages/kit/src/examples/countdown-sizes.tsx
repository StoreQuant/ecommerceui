import { Countdown, CountdownClock } from "../primitives/countdown";

export const previews = [
  { label: "Small", props: { size: "sm" } },
  { label: "Medium", props: { size: "md" } },
  { label: "Large", props: { size: "lg" } },
];

/** Boxed countdown clocks at small, medium and large sizes. */
export default function CountdownSizes({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Countdown to="midnight" aria-label="Sale ends in">
      <CountdownClock size={size} variant="boxed" />
    </Countdown>
  );
}

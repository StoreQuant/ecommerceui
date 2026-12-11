import {
  ScratchCard,
  ScratchCardCover,
  ScratchCardDescription,
  ScratchCardReward,
  ScratchCardTitle,
} from "../widgets/scratch-card";
import { money } from "./_lib/money";

export const previews = [
  { label: "Locked", props: { locked: true } },
  { label: "Unlocked", props: { locked: false } },
];

/** A card the host unlocks once the cart holds an item: the cover is inactive until then, and its label says what unlocks it. */
export default function ScratchCardLocked({ locked = true }: { locked?: boolean }) {
  return (
    <ScratchCard>
      <ScratchCardReward>
        <ScratchCardTitle>{`${money(1000)} off your order`}</ScratchCardTitle>
        <ScratchCardDescription>Taken off at checkout, today only</ScratchCardDescription>
      </ScratchCardReward>
      <ScratchCardCover inactive={locked}>{locked ? "Add an item to unlock" : "Scratch here"}</ScratchCardCover>
    </ScratchCard>
  );
}

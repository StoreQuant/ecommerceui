import {
  ScratchCard,
  ScratchCardCover,
  ScratchCardDescription,
  ScratchCardReward,
  ScratchCardTitle,
} from "../widgets/scratch-card";

export const previews = [
  { label: "Covered", props: { revealed: false } },
  { label: "Revealed", props: { revealed: true } },
];

/** A welcome offer under the cover: scratch with a finger or the mouse, or tap, click or press Enter to reveal it at once. */
export default function ScratchCardDiscount({ revealed = false }: { revealed?: boolean }) {
  return (
    <ScratchCard defaultRevealed={revealed}>
      <ScratchCardReward>
        <ScratchCardTitle>10% off your first order</ScratchCardTitle>
        <ScratchCardDescription>Code WELCOME10, applied at checkout</ScratchCardDescription>
      </ScratchCardReward>
      <ScratchCardCover>Scratch here</ScratchCardCover>
    </ScratchCard>
  );
}

import { Gift as GiftIcon } from "lucide-react";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../primitives/dialog";
import { Gift, GiftList, GiftMedia, GiftMore, GiftStatus, GiftTitle } from "../widgets/gift";
import { Placeholder } from "./_lib/placeholder";

const FIRST_BOX = ["Shaker bottle", "Scoop", "Travel tin"];
const LATER = [
  { month: "Month 2", name: "Recipe cards" },
  { month: "Month 3", name: "Tote bag" },
  { month: "Month 6", name: "Frother" },
];

export const previews = [
  { label: "Solid", props: {} },
  { label: "Outline", props: { surface: "outline" } },
];

/** Solid tiles for the first box's gifts and a last tile that opens the gifts still to come in a dialog. */
export default function GiftSolidTiles({ surface = "solid" }: { surface?: "solid" | "outline" }) {
  return (
    <GiftList aria-label="Free gifts with your subscription" surface={surface}>
      {FIRST_BOX.map((name) => (
        <Gift key={name} unlocked render={<div />}>
          <GiftMedia>
            <Placeholder ratio="landscape-3x2" />
          </GiftMedia>
          <GiftTitle>{name}</GiftTitle>
          <GiftStatus>First box</GiftStatus>
        </Gift>
      ))}
      <Dialog>
        <DialogTrigger render={<GiftMore icon={<GiftIcon aria-hidden="true" />} />}>Gifts to come</DialogTrigger>
        <DialogContent closeLabel="Close gifts to come">
          <DialogHeader>
            <DialogTitle>Gifts to come</DialogTitle>
            <DialogDescription>Each one ships free in the box of its month while you stay subscribed.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <GiftList variant="list" separated surface={surface} aria-label="Gifts to come">
              {LATER.map((gift) => (
                <Gift key={gift.name} unlocked={false} render={<div />}>
                  <GiftMedia>
                    <Placeholder ratio="square-1x1" />
                  </GiftMedia>
                  <GiftTitle>{gift.name}</GiftTitle>
                  <GiftStatus>{gift.month}</GiftStatus>
                </Gift>
              ))}
            </GiftList>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </GiftList>
  );
}

import { Button } from "../primitives/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";

/** A confirmation dialog with two explicit actions and no corner close button. */
export default function DialogConfirm() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Remove from subscription</DialogTrigger>
      <DialogContent closeLabel={null}>
        <DialogHeader>
          <DialogTitle>Remove Daily Greens?</DialogTitle>
          <DialogDescription>Your next box ships without it, and you lose the 20% subscriber price on this item.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Keep it</DialogClose>
          <DialogClose render={<Button variant="outline" />}>Remove</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

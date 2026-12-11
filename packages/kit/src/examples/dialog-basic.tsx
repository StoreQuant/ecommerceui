import { Button } from "../primitives/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogEyebrow,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";

/** A basic details dialog with an eyebrow, title, description, body and close footer. */
export default function DialogBasic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>What's included?</DialogTrigger>
      <DialogContent closeLabel="Close details">
        <DialogHeader>
          <DialogEyebrow>Subscription</DialogEyebrow>
          <DialogTitle>Delivered every 30 days</DialogTitle>
          <DialogDescription>Skip a box, swap flavors or cancel from your account.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div>Your first box ships today. We email you three days before each renewal.</div>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

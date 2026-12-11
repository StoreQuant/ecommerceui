import { Button } from "../primitives/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../primitives/dialog";

const SIZES = [
  ["S", "34–36", "28–30"],
  ["M", "38–40", "31–33"],
  ["L", "42–44", "34–36"],
  ["XL", "46–48", "37–39"],
];

const cell = { padding: "var(--cui-space-2-5) 0", textAlign: "start" } as const;
const column = { ...cell, color: "var(--cui-muted-foreground)", fontSize: "var(--cui-text-xs)", fontWeight: "var(--cui-weight-medium)" } as const;
const size = { ...cell, fontWeight: "var(--cui-weight-semibold)" } as const;
const rule = { borderBlockStart: "var(--cui-dialog-rule-width) solid var(--cui-border)" } as const;
// The first and last rows' own padding sits inside the dialog's spacing, so the table's words start and end on it.
const table = { inlineSize: "100%", marginBlock: "calc(var(--cui-space-2-5) * -1)", tableLayout: "fixed", borderCollapse: "collapse", fontVariantNumeric: "tabular-nums" } as const;

/** A size guide dialog opened from a link trigger with a measurement table in the body. */
export default function DialogSizeGuide() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="link" />}>Size guide</DialogTrigger>
      <DialogContent closeLabel="Close size guide">
        <DialogHeader>
          <DialogTitle>Size guide</DialogTitle>
          <DialogDescription>Measurements in inches. Between two sizes? Take the larger one.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <table aria-label="Sizes in inches" style={table}>
            <thead>
              <tr>
                <th scope="col" style={column}>
                  Size
                </th>
                <th scope="col" style={column}>
                  Chest
                </th>
                <th scope="col" style={column}>
                  Waist
                </th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map(([name, chest, waist]) => (
                <tr key={name} style={rule}>
                  <th scope="row" style={size}>
                    {name}
                  </th>
                  <td style={cell}>{chest}</td>
                  <td style={cell}>{waist}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

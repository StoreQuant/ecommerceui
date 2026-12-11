import type { ComponentTokens } from "./tokens";

/** BottomSheet's own measurements. Padding, radius, shadow, scrim and layer (`dialog-z-index`) are the dialog's tokens. */
export const tokens = {
  "bottom-sheet-max-height": { value: "85dvh", group: "Space", description: "Tallest a bottom sheet grows before its body scrolls." },
  "bottom-sheet-max-width": { value: "480px", group: "Space", description: "Widest a bottom sheet gets; it centers on a wider screen. Set `100%` to span the screen." },
  "bottom-sheet-rule-width": { value: "1px", group: "Shape", description: "The line around a bottom sheet, and the rules that show its body has more above or below." },
  "bottom-sheet-action-case": { value: "var(--cui-case-button)", group: "Type", description: "Letter case of the footer's buttons; the button's own unless set: none or uppercase." },
  "bottom-sheet-action-tracking": { value: "var(--cui-tracking-button)", group: "Type", description: "Letter spacing of the footer's buttons; the button's own unless set." },
  "bottom-sheet-title-size": { value: "var(--cui-text-2xl)", group: "Type", description: "Bottom sheet title." },
  "bottom-sheet-title-size-wide": { value: "var(--cui-text-3xl)", group: "Type", description: "Bottom sheet title when the sheet is 768px or wider, which takes a larger `bottom-sheet-max-width`." },
} satisfies ComponentTokens;

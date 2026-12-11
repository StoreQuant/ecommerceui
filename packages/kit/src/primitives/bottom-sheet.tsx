"use client";

import { Drawer } from "@base-ui/react/drawer";
import { useCallback, useRef, type ComponentProps } from "react";
import { CloseIcon } from "./_lib/icons";
import { CommerceScope, usePortalContainer } from "./_lib/scope";
import "./bottom-sheet.css";

/* ---------------------------------------------------------------------------------------------
 * BottomSheet: a panel that slides up from the bottom edge, for quick choices on a phone (a size,
 * a flavor) without leaving the page. Base UI Drawer underneath: focus moves in and stays, Escape,
 * a backdrop tap or a swipe down closes it, and focus returns to the trigger.
 * ------------------------------------------------------------------------------------------- */

export type BottomSheetProps = ComponentProps<typeof Drawer.Root>;

/** The root: `open`, `defaultOpen`, `onOpenChange`. It swipes down to dismiss; the sheet is styled for no other `swipeDirection`. */
export function BottomSheet({ swipeDirection = "down", ...props }: BottomSheetProps) {
  return (
    <CommerceScope>
      <Drawer.Root swipeDirection={swipeDirection} {...props} />
    </CommerceScope>
  );
}

/**
 * Opens the sheet; `render` accepts a Button. A rendered component keeps its own `data-slot` (and so its
 * styles); the trigger's slot marks only a bare trigger.
 */
export function BottomSheetTrigger(props: ComponentProps<typeof Drawer.Trigger>) {
  return <Drawer.Trigger {...slot(props.render, "bottom-sheet-trigger")} {...props} />;
}

/** Closes the sheet; `render` accepts a Button, which keeps its own `data-slot`. */
export function BottomSheetClose(props: ComponentProps<typeof Drawer.Close>) {
  return <Drawer.Close {...slot(props.render, "bottom-sheet-close")} {...props} />;
}

/** A slot for a bare part only: a key set even to undefined would replace the rendered component's own slot. */
function slot(render: unknown, name: string) {
  return render ? {} : { "data-slot": name, part: name };
}

export type BottomSheetContentProps = ComponentProps<typeof Drawer.Popup> & {
  /** Label of the corner close button; `null` leaves it out. */
  closeLabel?: string | null | undefined;
  /** Draws a grab handle in the top padding, a hint that the sheet can be swiped down. It moves nothing else. */
  handle?: boolean | undefined;
};

/**
 * Portal, backdrop and the sheet itself, portalled into the nearest `CommerceRoot` so it keeps that root's theme.
 * Opening moves focus to the sheet's first control, as Dialog does, so a keyboard shows where it is; a touch moves it
 * to the sheet itself, which opens no on-screen keyboard. `initialFocus` sets another target.
 */
export function BottomSheetContent({ closeLabel = "Close", handle = false, initialFocus, ref, className, children, ...props }: BottomSheetContentProps) {
  const container = usePortalContainer();
  const popup = useRef<HTMLDivElement | null>(null);
  const setPopup = useCallback(
    (node: HTMLDivElement | null) => {
      popup.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  return (
    <Drawer.Portal container={container}>
      <Drawer.Backdrop data-slot="bottom-sheet-backdrop" part="bottom-sheet-backdrop" />
      <Drawer.Viewport data-slot="bottom-sheet-viewport" part="bottom-sheet-viewport">
        <Drawer.Popup
          data-slot="bottom-sheet-content"
          part="bottom-sheet-content"
          ref={setPopup}
          initialFocus={initialFocus === undefined ? (openType) => (openType === "touch" ? popup.current : true) : initialFocus}
          className={className}
          {...props}
        >
          {handle ? <span data-slot="bottom-sheet-handle" part="bottom-sheet-handle" aria-hidden="true" /> : null}
          {closeLabel !== null ? (
            <Drawer.Close data-slot="bottom-sheet-close-corner" part="bottom-sheet-close-corner" aria-label={closeLabel}>
              <CloseIcon />
            </Drawer.Close>
          ) : null}
          {children}
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}

/** The top of the sheet: the title and a description under it, with room left at the end for the close button. */
export function BottomSheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="bottom-sheet-header" part="bottom-sheet-header" className={className} {...props} />;
}

/** Names the sheet. */
export function BottomSheetTitle({ className, ...props }: ComponentProps<typeof Drawer.Title>) {
  return <Drawer.Title data-slot="bottom-sheet-title" part="bottom-sheet-title" className={className} {...props} />;
}

/** Describes the sheet; place it in the header, under the title. */
export function BottomSheetDescription({ className, ...props }: ComponentProps<typeof Drawer.Description>) {
  return <Drawer.Description data-slot="bottom-sheet-description" part="bottom-sheet-description" className={className} {...props} />;
}

/**
 * The scrolling middle; a rule marks an edge that has more past it. Text in it can be selected without starting a swipe.
 * On a screen under 480px tall it keeps its content's height and the sheet scrolls instead, with the footer held at the bottom.
 */
export function BottomSheetBody({ className, ...props }: ComponentProps<typeof Drawer.Content>) {
  return <Drawer.Content data-slot="bottom-sheet-body" part="bottom-sheet-body" className={className} {...props} />;
}

/** The bottom row: one full-width action, or two side by side. A `Price` before them takes a line of its own. */
export function BottomSheetFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="bottom-sheet-footer" part="bottom-sheet-footer" className={className} {...props} />;
}

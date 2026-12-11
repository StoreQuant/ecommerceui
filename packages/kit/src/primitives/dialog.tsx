"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { useCallback, useEffect, useState, type ComponentProps } from "react";
import { CloseIcon } from "./_lib/icons";
import { CommerceScope, usePortalContainer } from "./_lib/scope";
import "./dialog.css";

/**
 * A centred modal for details that should not take the shopper off the page: what a subscription includes, a product's
 * quick view, a size guide, a confirmation. The root renders no element; focus containment, Escape and backdrop
 * dismissal, and focus return come from Base UI.
 */
export function Dialog(props: ComponentProps<typeof BaseDialog.Root>) {
  return (
    <CommerceScope>
      <BaseDialog.Root {...props} />
    </CommerceScope>
  );
}

/** `render` accepts a Button, which keeps its own `data-slot` and so its styles. */
export function DialogTrigger(props: ComponentProps<typeof BaseDialog.Trigger>) {
  return <BaseDialog.Trigger {...slot(props.render, "dialog-trigger")} {...props} />;
}

/** `render` accepts a Button, which keeps its own `data-slot` and so its styles. */
export function DialogClose(props: ComponentProps<typeof BaseDialog.Close>) {
  return <BaseDialog.Close {...slot(props.render, "dialog-close")} {...props} />;
}

/** A slot for a bare part only: a key set even to undefined would replace the rendered component's own slot. */
function slot(render: unknown, name: string) {
  return render ? {} : { "data-slot": name, part: name };
}

export type DialogContentProps = ComponentProps<typeof BaseDialog.Popup> & {
  /** Label of the corner close button; `null` leaves it out, and then the dialog needs a `DialogClose` of its own. */
  closeLabel?: string | null | undefined;
};

/**
 * Portal, backdrop and the popup, portalled into the nearest `CommerceRoot` so it keeps that root's theme. Content
 * taller than the screen scrolls inside the popup; the corner close button, the title beside it and a footer that ends
 * it stay in view. The popup leaves the page's form, so a field or a submit button inside it names that form with `form`.
 */
export function DialogContent({ closeLabel = "Close", ref, className, children, ...props }: DialogContentProps) {
  const container = usePortalContainer();
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      setPopup(node);
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  useCoveredEdges(popup);
  return (
    <BaseDialog.Portal container={container}>
      <BaseDialog.Backdrop data-slot="dialog-backdrop" part="dialog-backdrop" />
      <BaseDialog.Popup data-slot="dialog-content" part="dialog-content" ref={setRef} className={className} {...props}>
        {closeLabel !== null ? (
          <BaseDialog.Close data-slot="dialog-close-corner" part="dialog-close-corner" aria-label={closeLabel}>
            <CloseIcon />
          </BaseDialog.Close>
        ) : null}
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

const TITLE = ':scope > [data-slot="dialog-header"] > [data-slot="dialog-title"]';
const FOOTER = ':scope > [data-slot="dialog-footer"]:last-child';

/**
 * Tells the popup how tall its title and the footer that ends it are, as two private knobs its stylesheet reads: both
 * stay in view over the content, so keyboard focus has to scroll clear of them however many lines the title wraps to
 * and however many rows of actions the footer holds. The stylesheet assumes one line and one `xl` action until then.
 */
function useCoveredEdges(popup: HTMLElement | null) {
  useEffect(() => {
    if (!popup || typeof ResizeObserver === "undefined") return;
    const sizes = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const knob = entry.target.matches('[data-slot="dialog-title"]') ? "--_cui-dialog-title-size" : "--_cui-dialog-footer-size";
        popup.style.setProperty(knob, `${entry.borderBoxSize[0]?.blockSize ?? 0}px`);
      }
    });
    // The parts can come and go while the dialog is open (a footer once a size is chosen), so they are found again then.
    const watch = () => {
      sizes.disconnect();
      const title = popup.querySelector(TITLE);
      const footer = popup.querySelector(FOOTER);
      if (title) sizes.observe(title);
      else popup.style.removeProperty("--_cui-dialog-title-size");
      if (footer) sizes.observe(footer);
      else popup.style.removeProperty("--_cui-dialog-footer-size");
    };
    watch();
    const parts = new MutationObserver(watch);
    parts.observe(popup, { childList: true, subtree: true });
    return () => {
      sizes.disconnect();
      parts.disconnect();
    };
  }, [popup]);
}

/**
 * A well for the product's picture; decorative by default, since the title carries the name. An `img` or a `video`
 * fills it uncropped. First in the dialog, it runs to the popup's top and side edges and the close button sits on it.
 */
export function DialogMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-media" part="dialog-media" aria-hidden="true" className={className} {...props} />;
}

/**
 * The eyebrow, the title and the description, with room left beside the first line for the close button. Right after
 * the corner close button it draws no box of its own: its parts sit in the popup's column, so the title can stay in view.
 */
export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-header" part="dialog-header" className={className} {...props} />;
}

/** A short kicker above the title. */
export function DialogEyebrow({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="dialog-eyebrow" part="dialog-eyebrow" className={className} {...props} />;
}

/** Names the dialog. */
export function DialogTitle(props: ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title data-slot="dialog-title" part="dialog-title" {...props} />;
}

/** Describes the dialog. */
export function DialogDescription(props: ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description data-slot="dialog-description" part="dialog-description" {...props} />;
}

/** The dialog's content under the header: a price, a table, a paragraph. */
export function DialogBody({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-body" part="dialog-body" className={className} {...props} />;
}

/** The actions: buttons share its row in equal parts, and a `block` button takes the row. */
export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-footer" part="dialog-footer" className={className} {...props} />;
}

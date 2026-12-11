"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ComponentProps, type PointerEvent, type ReactNode, type RefObject } from "react";
import { CommerceScope } from "../primitives/_lib/scope";
import { useControllableState } from "../primitives/_lib/utils";
import "./scratch-card.css";

/* ---------------------------------------------------------------------------------------------
 * ScratchCard: a reward under a cover the shopper scratches away with a finger or a mouse. The
 * cover is a button, so a tap, a click, Enter or Space reveals the reward at once, and nobody has
 * to drag; scratching past `threshold` of the cover clears the rest. A vertical swipe that starts on the cover still
 * scrolls the page and leaves the cover whole, unless the cover asks for every touch (`lockScroll`). The reward stays hidden from
 * assistive technology until it is revealed. A locked cover is still a button a keyboard reaches,
 * announced as unavailable with its reason, and nothing reveals it. The host decides the reward (a
 * code, a gift); nothing here picks or applies it.
 * ------------------------------------------------------------------------------------------- */

type ScratchContextValue = {
  revealed: boolean;
  /** Reveal the reward; `focus` moves focus onto it afterwards, so it is read out and focus is not left on the hidden cover. */
  reveal: (focus: FocusOptions | null) => void;
  threshold: number;
  reward: RefObject<HTMLDivElement | null>;
  /** The ids the title and the description take, so the reward region is described by them. */
  titleId: string;
  descriptionId: string;
};
const ScratchContext = createContext<ScratchContextValue | null>(null);

function useScratch(part: string) {
  const context = useContext(ScratchContext);
  if (!context) throw new Error(`<${part}> must be inside <ScratchCard>.`);
  return context;
}

export type ScratchCardProps = ComponentProps<"div"> & {
  /** Revealed, controlled. */
  revealed?: boolean | undefined;
  defaultRevealed?: boolean | undefined;
  /** Called once when the reward is revealed: by scratching, by a tap or a click, or by the keyboard. */
  onRevealedChange?: ((revealed: boolean) => void) | undefined;
  /** Share of the cover, 0 to 1, the shopper scratches before the rest clears. */
  threshold?: number | undefined;
};

/** The card: a `ScratchCardReward` under a `ScratchCardCover`. */
export function ScratchCard({
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  threshold = 0.5,
  className,
  children,
  ...props
}: ScratchCardProps) {
  const [revealed, setRevealed] = useControllableState<boolean>({
    value: revealedProp,
    defaultValue: defaultRevealed,
    onChange: onRevealedChange,
  });
  const id = useId();
  const reward = useRef<HTMLDivElement | null>(null);
  const focusAfter = useRef<FocusOptions | null>(null);
  const reveal = useCallback(
    (focus: FocusOptions | null) => {
      if (revealed) return;
      focusAfter.current = focus;
      setRevealed(true);
    },
    [revealed, setRevealed],
  );
  useEffect(() => {
    if (!revealed || !focusAfter.current) return;
    reward.current?.focus(focusAfter.current);
    focusAfter.current = null;
  }, [revealed]);
  return (
    <CommerceScope>
      <ScratchContext.Provider value={{ revealed, reveal, threshold, reward, titleId: `${id}-title`, descriptionId: `${id}-description` }}>
        <div data-slot="scratch-card" part="scratch-card" data-revealed={revealed || undefined} className={className} {...props}>
          {children}
        </div>
      </ScratchContext.Provider>
    </CommerceScope>
  );
}

export type ScratchCardRewardProps = ComponentProps<"div"> & {
  /** The region's name for assistive technology. */
  "aria-label"?: string | undefined;
};

/**
 * What the cover hides. Hidden from assistive technology until revealed, then a focusable region described by its
 * title and description, so the reward is read out when focus lands on it.
 */
export function ScratchCardReward({ className, ref, "aria-label": ariaLabel = "Your reward", ...props }: ScratchCardRewardProps) {
  const { revealed, reward, titleId, descriptionId } = useScratch("ScratchCardReward");
  const setNode = useCallback(
    (node: HTMLDivElement | null) => {
      reward.current = node;
      // The caller's ref still gets the element; a cleanup it returns is passed on.
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;
      return undefined;
    },
    [ref, reward],
  );
  return (
    <div
      ref={setNode}
      data-slot="scratch-card-reward" part="scratch-card-reward"
      role="region"
      aria-label={ariaLabel}
      aria-describedby={`${titleId} ${descriptionId}`}
      aria-hidden={!revealed || undefined}
      inert={!revealed || undefined}
      tabIndex={revealed ? -1 : undefined}
      className={className}
      {...props}
    />
  );
}

/** The reward's headline, such as “10% off your first order”. */
export function ScratchCardTitle({ className, ...props }: ComponentProps<"div">) {
  const titleId = useContext(ScratchContext)?.titleId;
  return <div id={titleId} data-slot="scratch-card-title" part="scratch-card-title" className={className} {...props} />;
}

/** A line under the title, such as the code and where it applies. */
export function ScratchCardDescription({ className, ...props }: ComponentProps<"div">) {
  const descriptionId = useContext(ScratchContext)?.descriptionId;
  return <div id={descriptionId} data-slot="scratch-card-description" part="scratch-card-description" className={className} {...props} />;
}

export type ScratchCardCoverProps = Omit<ComponentProps<"button">, "children" | "type"> & {
  /** Shown on the cover until scratching starts, such as “Scratch here”. */
  children?: ReactNode;
  /**
   * The button's name for assistive technology. The label names it by default, so what is seen is what is announced,
   * and a cover with no label is named “Reveal your reward”. A cover whose label is only an icon needs its own.
   */
  "aria-label"?: string | undefined;
  /**
   * Locked, and saying why, like an inactive `Button`: the cover cannot be scratched or revealed, and its label says
   * what unlocks it. It stays focusable (`aria-disabled`), so the reason is announced. Locking a part-scratched card
   * makes its cover whole again.
   */
  inactive?: boolean | undefined;
  /**
   * The same as `inactive`, kept for code written before it. Unlike a button's `disabled`, it does not take the cover
   * out of the Tab order: a locked cover always has a reason to read.
   */
  disabled?: boolean | undefined;
  /**
   * Keep every touch that starts on the cover for the scratch, so a stroke can start in any direction and never
   * scrolls what is behind. For a card in a dialog or a sheet that does not scroll. On a page leave it off: there a
   * vertical swipe that starts on the cover scrolls the page, and a stroke that starts sideways scratches.
   */
  lockScroll?: boolean | undefined;
};

// Every this many moves the cleared share is measured; measuring reads the whole canvas.
const MEASURE_EVERY = 10;
// A press that travels less than this many pixels is a tap, not a scratch.
const TAP_SLOP = 8;
// A reveal by pointer moves focus quietly: no scroll, and no keyboard ring for a shopper who never touched a key.
const QUIET_FOCUS: FocusOptions & { focusVisible: boolean } = { preventScroll: true, focusVisible: false };

/** The canvas is read back to measure the scratched share, so it asks for a context made for reading. */
function context2d(node: HTMLCanvasElement | null) {
  return node?.getContext("2d", { willReadFrequently: true }) ?? null;
}

/** The scratchable cover: a canvas the pointer erases, on a button a tap, a click, Enter or Space reveals. */
export function ScratchCardCover({
  children,
  className,
  "aria-label": ariaLabel,
  inactive = false,
  disabled: disabledProp = false,
  lockScroll = false,
  onClick,
  ref,
  ...props
}: ScratchCardCoverProps) {
  const { revealed, reveal, threshold } = useScratch("ScratchCardCover");
  // One locked state under two names: `disabled` is the older spelling of `inactive`.
  const disabled = inactive || disabledProp;
  const button = useRef<HTMLButtonElement | null>(null);
  const setButton = useCallback(
    (node: HTMLButtonElement | null) => {
      button.current = node;
      // The caller's ref still gets the element; a cleanup it returns is passed on.
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;
      return undefined;
    },
    [ref],
  );
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [scratching, setScratching] = useState(false);
  // The press in progress: its pointer, where it started, where the stroke last was, its width, whether it has become
  // a scratch, whether it has erased anything yet, and whether the cover was untouched when it landed.
  const press = useRef<{ id: number; startX: number; startY: number; x: number; y: number; width: number; down: boolean; dragged: boolean; moves: number; begun: boolean; whole: boolean } | null>(null);
  // The cover as it was before the press in progress erased anything, to put back if the browser takes the gesture.
  const before = useRef<HTMLCanvasElement | null>(null);
  // The color the canvas holds, and whether this press has already asked for the reveal.
  const painted = useRef("");
  const asked = useRef(false);

  /** Repaint what is left of the cover when a theme or a state has changed its color; the scratched holes stay. */
  const tint = useCallback(() => {
    const node = canvas.current;
    const context = context2d(node);
    if (!node || !context || !painted.current) return;
    const color = getComputedStyle(node).color;
    if (color === painted.current) return;
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalCompositeOperation = "source-in";
    context.fillStyle = color;
    context.fillRect(0, 0, node.width, node.height);
    context.restore();
    painted.current = color;
  }, []);

  // Paint the cover whole in its own color, ready to stand in for the button's background at the first press. It
  // starts over whenever the card is covered again or its lock changes, so a card locked part-way through a scratch
  // is a whole cover with its reason on it, never a view of the reward through the holes.
  useEffect(() => {
    const node = canvas.current;
    const host = button.current;
    if (!node || !host || revealed) return;
    painted.current = "";
    press.current = null;
    asked.current = false;
    setScratching(false);
    const paint = () => {
      const context = context2d(node);
      const width = host.offsetWidth;
      const height = host.offsetHeight;
      // Nothing to paint while the card is not laid out (a closed dialog, a hidden tab).
      if (!context || !width || !height) return;
      const ratio = window.devicePixelRatio || 1;
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (painted.current && node.width === pixelWidth && node.height === pixelHeight) return tint();
      // A resize repaints at the new size and keeps what was already scratched, stretched to fit.
      let kept: HTMLCanvasElement | null = null;
      if (painted.current) {
        kept = document.createElement("canvas");
        kept.width = node.width;
        kept.height = node.height;
        kept.getContext("2d")?.drawImage(node, 0, 0);
      }
      node.width = pixelWidth;
      node.height = pixelHeight;
      const color = getComputedStyle(node).color;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.globalCompositeOperation = "source-over";
      context.fillStyle = color;
      context.fillRect(0, 0, width, height);
      if (kept) {
        context.globalCompositeOperation = "destination-in";
        context.drawImage(kept, 0, 0, width, height);
      }
      painted.current = color;
      setReady(true);
    };
    paint();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(paint) : null;
    observer?.observe(host);
    return () => observer?.disconnect();
  }, [revealed, disabled, tint]);

  const cleared = () => {
    const node = canvas.current;
    const context = context2d(node);
    if (!node || !context) return 0;
    const { data } = context.getImageData(0, 0, node.width, node.height);
    let clear = 0;
    let total = 0;
    // Every 16th pixel is plenty to judge the share.
    for (let index = 3; index < data.length; index += 64) {
      total++;
      if (data[index] === 0) clear++;
    }
    return total ? clear / total : 0;
  };

  /** Ask for the reveal once per press, however many of its events cross the threshold. */
  const ask = (focus: FocusOptions | null) => {
    if (asked.current || revealed) return;
    asked.current = true;
    reveal(focus);
  };
  /** A scratch that clears the cover keeps focus in the card only when the cover had it. */
  const askAfterScratch = () => {
    if (cleared() >= threshold) ask(document.activeElement === button.current ? QUIET_FOCUS : null);
  };

  /** Erase a round dot at a point, or a round-ended line to it from the stroke's last point. */
  const erase = (x: number, y: number) => {
    const context = context2d(canvas.current);
    const stroke = press.current;
    if (!context || !stroke) return;
    context.globalCompositeOperation = "destination-out";
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = stroke.width;
    context.beginPath();
    if (stroke.x === x && stroke.y === y) {
      context.arc(x, y, stroke.width / 2, 0, Math.PI * 2);
      context.fill();
    } else {
      context.moveTo(stroke.x, stroke.y);
      context.lineTo(x, y);
      context.stroke();
    }
    stroke.x = x;
    stroke.y = y;
  };

  /** Start the press's stroke: keep a copy of the cover as it is, hand the surface to the canvas and erase the first dot. */
  const begin = () => {
    const node = canvas.current;
    const stroke = press.current;
    if (!node || !stroke || stroke.begun) return;
    const copy = (before.current ??= document.createElement("canvas"));
    copy.width = node.width;
    copy.height = node.height;
    copy.getContext("2d")?.drawImage(node, 0, 0);
    stroke.begun = true;
    setScratching(true);
    erase(stroke.startX, stroke.startY);
  };

  /** Put the cover back as it was before the press in progress, and give an untouched one back to the button. */
  const undo = () => {
    const node = canvas.current;
    const context = context2d(node);
    const stroke = press.current;
    if (!node || !context || !before.current || !stroke?.begun) return;
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalCompositeOperation = "copy";
    context.drawImage(before.current, 0, 0, node.width, node.height);
    context.restore();
    if (stroke.whole) setScratching(false);
  };

  // The pointer in the canvas's own pixels, also while an ancestor scales it (a dialog on its way in).
  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) * node.offsetWidth) / (rect.width || 1),
      y: ((event.clientY - rect.top) * node.offsetHeight) / (rect.height || 1),
    };
  };

  const locked = disabled || revealed;
  // The label is the button's name, so a shopper using voice control can say what they see; only a cover with no
  // label takes the fallback.
  const name = ariaLabel ?? (children ? undefined : "Reveal your reward");

  return (
    <button
      ref={setButton}
      type="button"
      data-slot="scratch-card-cover" part="scratch-card-cover"
      data-ready={ready || undefined}
      data-scratching={(scratching && !disabled) || undefined}
      data-inactive={disabled || undefined}
      data-disabled={disabled || undefined}
      data-lock-scroll={lockScroll || undefined}
      aria-label={name}
      // Locked is `aria-disabled`, not the native `disabled`: the cover keeps its place in the Tab order, so its label,
      // the reason, is read out like an inactive button's, and every way of revealing is refused below. It carries
      // both state attributes, as an inactive button does.
      aria-disabled={disabled || undefined}
      tabIndex={revealed ? -1 : undefined}
      aria-hidden={revealed || undefined}
      className={className}
      onClick={(event) => {
        if (disabled) return;
        onClick?.(event);
        if (event.defaultPrevented) return;
        // The keyboard (detail 0) reveals and shows where focus went; a tap or a click that did not scratch reveals quietly.
        if (event.detail === 0) {
          asked.current = false;
          ask({});
        } else if (!press.current?.dragged) ask(QUIET_FOCUS);
      }}
      {...props}
    >
      <canvas
        ref={canvas}
        data-slot="scratch-card-canvas" part="scratch-card-canvas"
        aria-hidden="true"
        onTransitionEnd={(event) => {
          if (event.propertyName === "color") tint();
        }}
        onPointerDown={(event) => {
          // One finger, or the mouse's main button, scratches; a second finger or a right click does nothing.
          if (locked || !event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture?.(event.pointerId);
          tint();
          const { x, y } = point(event);
          // The brush is a real property on the canvas, so any CSS length resolves to pixels.
          const width = parseFloat(getComputedStyle(event.currentTarget).strokeWidth) || 48;
          press.current = { id: event.pointerId, startX: x, startY: y, x, y, width, down: true, dragged: false, moves: 0, begun: false, whole: !scratching };
          asked.current = false;
          // A mouse scratches from the press. A finger may be starting to scroll the page, so its stroke starts with
          // its first move, from where it landed.
          if (event.pointerType === "mouse") begin();
        }}
        onPointerMove={(event) => {
          const stroke = press.current;
          if (!stroke?.down || stroke.id !== event.pointerId || locked) return;
          begin();
          const { x, y } = point(event);
          if (Math.hypot(x - stroke.startX, y - stroke.startY) > TAP_SLOP) stroke.dragged = true;
          erase(x, y);
          if (++stroke.moves % MEASURE_EVERY === 0) askAfterScratch();
        }}
        onPointerUp={(event) => {
          const stroke = press.current;
          if (!stroke?.down || stroke.id !== event.pointerId) return;
          stroke.down = false;
          if (!locked && stroke.begun) askAfterScratch();
        }}
        onPointerCancel={(event) => {
          // A cancelled press (the browser took the gesture to scroll the page) is not a tap, and it leaves no mark:
          // whatever it erased before the browser took it is put back.
          const stroke = press.current;
          if (stroke?.id !== event.pointerId) return;
          if (!locked) undo();
          press.current = { ...stroke, down: false, dragged: true };
        }}
      />
      {children ? <span data-slot="scratch-card-cover-label" part="scratch-card-cover-label">{children}</span> : null}
    </button>
  );
}

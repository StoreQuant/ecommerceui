"use client";

import { NumberField } from "@base-ui/react/number-field";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { useOnChange } from "./_lib/changes";
import { animate, motionAllowed, motionMs, motionToken, popIn } from "./_lib/motion";
import { CommerceScope } from "./_lib/scope";
import { useControllableState } from "./_lib/utils";
import "./quantity-stepper.css";

type QuantityStepperOwnProps = {
  /** What is being counted; the default names of the field and its buttons are built from it ("Mango quantity", "Increase Mango quantity"). */
  label: string;
  /** The name of +, in the store's language. Default: "Increase", the `label` and "quantity". */
  incrementLabel?: string | undefined;
  /** The name of − while it lowers the count. Default: "Decrease", the `label` and "quantity". */
  decrementLabel?: string | undefined;
  /** The name of − while it shows the remove icon and takes the last one out. Default: "Remove" and the `label`. */
  removeLabel?: string | undefined;
  /** The name of the number field and of the group around it. Default: the `label` and "quantity". */
  quantityLabel?: string | undefined;
  value?: number | undefined;
  defaultValue?: number | undefined;
  onValueChange?: ((value: number) => void) | undefined;
  min?: number | undefined;
  max?: number | undefined;
  /** Submits the quantity with the surrounding form. */
  name?: string | undefined;
  /** The id of the form that receives the quantity, for a stepper rendered outside it (a cart drawer, a sheet, a sticky bar). */
  form?: string | undefined;
  /** The id of the number input, for a `<label htmlFor>` of your own. */
  id?: string | undefined;
  disabled?: boolean | undefined;
  /** Announced when the maximum is reached and read with the field while there, for example "Box full. Remove a bag first." */
  limitDescription?: string | undefined;
  /** Override whether decrement shows trash icon at `min + 1`. Default: `true` for `add`/`expand`, `false` for `inline`. */
  removeAtMin?: boolean | undefined;
  /** Show a subtle visible limit hint below/beside the stepper when min/max is hit (in addition to sr-only announcement). */
  showLimitFeedback?: boolean | undefined;
  /** Frame height on the control map: 32, 44, 48 (`--cui-control-height`), 56 or 72px; −, + and the number are each a target at least 44px wide and tall. */
  size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
  /**
   * `inline` always shows − and +. `add` shows an Add button until the quantity leaves `min`, and
   * `expand` a round + that grows into the stepper. Both show a remove icon where − would return to `min`,
   * and both keep the open stepper's width while closed, so nothing beside them moves.
   */
  variant?: "inline" | "add" | "expand" | undefined;
  /**
   * `frame` (default) is one bordered box around −, the number and +. `solid` is three separate pieces: − and + as
   * filled buttons in the CTA colours and a bare number between them, `--cui-quantity-stepper-gap` apart (4px), the
   * number at least `--cui-quantity-stepper-count-width` wide (two digits and a little air).
   */
  look?: "frame" | "solid" | undefined;
  /**
   * The visible text of the `add` button, in the store's language. The item's `label` is added for screen readers
   * ("Add Mango"), and the same two words name the round + of the `expand` variant.
   */
  addLabel?: ReactNode;
  className?: string | undefined;
};

/** Anything else (`ref`, `style`, a data attribute) goes to the root `<div>`; `aria-describedby` goes to the number. */
export type QuantityStepperProps = QuantityStepperOwnProps & Omit<ComponentProps<"div">, keyof QuantityStepperOwnProps | "children" | "onChange">;

const MINUS = <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />;
const PLUS = <path d="M3.5 8h9M8 3.5v9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />;
const REMOVE = (
  <path
    d="M2.5 4.5h11M6 4.5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5M4 4.5l.6 8.6a1 1 0 0 0 1 .9h4.8a1 1 0 0 0 1-.9l.6-8.6M6.8 7v4.5M9.2 7v4.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/** How long the place a press opened the stepper at keeps adding after the latest press there. */
const REPEAT_MS = 1000;

/**
 * A bounded integer with − and + buttons. Typing, arrow keys, Home and End also work. The `add` and
 * `expand` variants start collapsed at `min` and open into the stepper on the first add. Uncontrolled, it
 * returns to `defaultValue` when its form resets.
 */
export function QuantityStepper({
  label,
  incrementLabel = `Increase ${label} quantity`,
  decrementLabel = `Decrease ${label} quantity`,
  removeLabel = `Remove ${label}`,
  quantityLabel = `${label} quantity`,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max,
  name,
  form,
  id: inputId,
  disabled = false,
  limitDescription,
  removeAtMin,
  showLimitFeedback = false,
  size = "md",
  variant = "inline",
  look = "frame",
  addLabel = "Add",
  className,
  ref,
  "aria-describedby": describedBy,
  style,
  onPointerDown,
  onMouseDown,
  onKeyDownCapture,
  onInput,
  onBlur,
  ...props
}: QuantityStepperProps) {
  const id = useId();
  const [current, setCurrent] = useControllableState({ value, defaultValue: defaultValue ?? min, onChange: onValueChange });
  const root = useRef<HTMLDivElement>(null);
  const setRoot = useCallback(
    (node: HTMLDivElement | null) => {
      root.current = node;
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;
    },
    [ref],
  );
  const group = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const hidden = useRef<HTMLInputElement>(null);
  const decrement = useRef<HTMLButtonElement>(null);
  const increment = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const collapsible = variant !== "inline";
  const collapsed = collapsible && current <= min;
  const atMax = max !== undefined && current >= max;
  const [hitMin, setHitMin] = useState(false);

  useEffect(() => {
    if (current > min && hitMin) setHitMin(false);
  }, [current, min, hitMin]);

  // The number's room follows what the field shows, as formatted ("1,000") or as typed so far: the stylesheet widens
  // the number past its usual room for a long quantity, and never squeezes it under its own digits. Read from the
  // field, since a typed number that is clamped back to the value it had changes the text and not the quantity.
  const [digits, setDigits] = useState(() => String(current).length);
  const fit = useCallback(() => {
    const shown = input.current?.value.length;
    if (shown) setDigits(shown);
  }, []);
  useLayoutEffect(fit);
  // After a key or a blur the field's text settles once Base UI has taken it or put the bounded number back.
  const refit = () => queueMicrotask(fit);

  // The number pops in on every change after the first render.
  useOnChange(current, (before, now) => {
    const node = input.current;
    if (!node || !motionAllowed(node)) return;
    const animation = popIn(node, { direction: now > before ? 1 : -1, duration: "duration-base" });
    return () => animation.cancel();
  });

  // Opening and closing hide the control that was just used (inert, and aria-hidden for engines that
  // ignore inert): focus moves to the one that replaces it, before the browser drops it. The expanding stepper grows in from its +.
  // Whether focus was inside when the change began is read before the commit, since the browser may already
  // have blurred the inert part by the time the effect runs.
  const wasCollapsed = useRef(collapsed);
  const focusedInside = useRef(false);
  // A pointer user gets no focus ring: not on the input Base UI focuses after a press on − or +, nor on the
  // control that replaces the one they clicked. A press on the number itself is a click into a text field, and
  // shows the ring as any field does.
  const byPointer = useRef(false);
  const [pointer, setPointer] = useState(false);
  const modality = (next: boolean) => {
    byPointer.current = next;
    if (next !== pointer) setPointer(next);
  };
  // A shopper who wants two presses the same place twice, and the stepper that opened under the first press put its
  // remove icon or its number there, not its +. So the place that was pressed keeps adding: a finger-sized target
  // around the press, inside the opener's old box, that counts 1, 2, 3 like +, until a second passes with no press on
  // it, the mouse leaves it, a press lands anywhere else or a key is used. From then on a press reaches what is drawn
  // there, and a press on any other part of the stepper always does.
  const [repeat, setRepeat] = useState<{ place: CSSProperties }>();
  const again = useRef<HTMLSpanElement>(null);
  const pressedAt = useRef<{ box: DOMRect; x: number } | null>(null);
  useEffect(() => {
    if (!repeat) return;
    const timer = setTimeout(() => setRepeat(undefined), REPEAT_MS);
    return () => clearTimeout(timer);
  }, [repeat]);
  // Closing is the other way round: the Add button or the round + returns where the remove icon was, and for half a
  // second after a press closed the stepper it ignores presses, so a double press never adds back what it removed.
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => setClosing(false), 500);
    return () => clearTimeout(timer);
  }, [closing]);
  // Where the round + sits when it is pressed, so the stepper grows out of it wherever the host aligned it.
  const openedAt = useRef<number | null>(null);
  const change = (next: number) => {
    focusedInside.current = !!root.current?.contains(document.activeElement);
    const plus = variant === "expand" && collapsed ? opener.current?.getBoundingClientRect() : undefined;
    openedAt.current = plus?.width ? plus.left + plus.width / 2 : null;
    setCurrent(next);
  };
  // Every change the shopper makes, from − and +, the keys, a typed number or a repeated press.
  const commit = (next: number) => {
    // A button that reaches its bound is disabled while it holds focus, and the browser would drop focus to the
    // page: the number takes it first, so the frame shows the ring and ↑ or ↓ steps back.
    const focused = document.activeElement;
    if ((focused === increment.current && max !== undefined && next >= max) || (focused === decrement.current && !collapsible && next <= min))
      input.current?.focus({ preventScroll: true, focusVisible: !byPointer.current } as FocusOptions);
    if (collapsible && next <= min && byPointer.current) setClosing(true);
    if (!collapsible) setHitMin(next <= min);
    change(next);
  };
  useLayoutEffect(() => {
    if (wasCollapsed.current === collapsed) return;
    wasCollapsed.current = collapsed;
    const node = root.current;
    // Opened straight to its maximum (one per order), + is already disabled: the number takes focus instead.
    if (focusedInside.current)
      (collapsed ? opener : atMax ? input : increment).current?.focus({ preventScroll: true, focusVisible: !byPointer.current } as FocusOptions);
    // The opener's old box and the press, measured against the root as it is laid out now that the stepper is open;
    // the stylesheet sizes the target from them. No target where opening moved the stepper away from the press.
    const pressed = pressedAt.current;
    pressedAt.current = null;
    const frame = node?.getBoundingClientRect();
    const over = pressed && frame && pressed.box.right > frame.left && pressed.box.left < frame.right && pressed.box.bottom > frame.top && pressed.box.top < frame.bottom;
    setRepeat(
      !collapsed && pressed && over
        ? {
            place: {
              "--_cui-quantity-opener-left": `${pressed.box.left - frame.left}px`,
              "--_cui-quantity-opener-top": `${pressed.box.top - frame.top}px`,
              "--_cui-quantity-opener-width": `${pressed.box.width}px`,
              "--_cui-quantity-opener-height": `${pressed.box.height}px`,
              "--_cui-quantity-press": `${pressed.x - frame.left}px`,
            } as CSSProperties,
          }
        : undefined,
    );
    if (variant !== "expand" || collapsed || !group.current || !node || !motionAllowed(node)) return;
    const origin = openedAt.current === null ? {} : { transformOrigin: `${openedAt.current - group.current.getBoundingClientRect().left}px 50%` };
    const animation = animate(
      group.current,
      [
        { ...origin, opacity: 0, transform: "scale(0.6)", filter: `blur(${motionToken(node, "motion-blur")})` },
        { ...origin, opacity: 1, transform: "scale(1)", filter: "blur(0)" },
      ],
      { duration: motionMs(node, "duration-base"), easing: motionToken(node, "ease-spring") },
    );
    return () => animation.cancel();
  }, [collapsed, variant]);

  // A native form reset returns an uncontrolled stepper to where it started; a controlled one is its owner's to reset.
  const reset = useRef(() => {});
  reset.current = () => {
    if (value === undefined && current !== (defaultValue ?? min)) change(defaultValue ?? min);
  };
  useEffect(() => {
    const page = hidden.current?.ownerDocument;
    if (!page) return;
    const onReset = (event: Event) => {
      if (event.target === hidden.current?.form) reset.current();
    };
    page.addEventListener("reset", onReset);
    return () => page.removeEventListener("reset", onReset);
  }, []);

  const showsRemoveAtMin = removeAtMin ?? collapsible;
  const removes = showsRemoveAtMin && current === min + 1;
  const limitText = atMax
    ? (limitDescription ?? (showLimitFeedback && max !== undefined ? `Maximum ${max}` : undefined))
    : showLimitFeedback && hitMin && !collapsible && current <= min
      ? `Minimum ${min}`
      : undefined;
  const hasLimitRegion = Boolean(limitDescription || showLimitFeedback);
  const limit = limitText ? `${id}-limit` : undefined;
  return (
    <CommerceScope as="span">
      <NumberField.Root
        {...props}
        ref={setRoot}
      inputRef={hidden}
      data-slot="quantity-stepper" part="quantity-stepper"
      data-size={size}
      data-variant={variant}
      data-look={look === "solid" ? "solid" : undefined}
      data-collapsed={collapsed || undefined}
      data-opening={(repeat && !collapsed) || undefined}
      data-closing={closing || undefined}
      data-limit-feedback={showLimitFeedback || undefined}
      className={className}
      style={{ "--_cui-quantity-digits": digits, ...style } as CSSProperties}
      data-pointer={pointer || undefined}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        modality(event.target !== input.current);
        // A press anywhere else is aimed at what is drawn there.
        if (repeat && event.target !== again.current) setRepeat(undefined);
      }}
      // A repeated or an ignored press must not take focus off the control it was just moved to.
      onMouseDown={(event) => {
        onMouseDown?.(event);
        if (closing || event.target === again.current) event.preventDefault();
      }}
      // On the way down: Base UI keeps the arrow keys, Home and End from bubbling out of the number.
      onKeyDownCapture={(event) => {
        onKeyDownCapture?.(event);
        modality(false);
        pressedAt.current = null;
        if (repeat) setRepeat(undefined);
        const field = input.current;
        if (showLimitFeedback && !collapsible && event.key === "ArrowDown" && current <= min) setHitMin(true);
        if (event.key !== "Enter" || event.target !== field) return;
        // A held Enter that filled the stepper from + ends on the number (below), and must not go on to submit the form.
        if (event.repeat) event.preventDefault();
        // Enter submits the form without leaving the field, so a typed number that is out of bounds or not whole would
        // stay on screen while the form sends the bounded one. Leaving and re-entering the field commits it as blur
        // does, before the form reads it: the number shown is the number sent.
        else if (field.value.trim() !== String(current)) {
          field.blur();
          field.focus({ preventScroll: true, focusVisible: true } as FocusOptions);
        }
      }}
      onInput={(event) => {
        onInput?.(event);
        refit();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        refit();
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) modality(false);
      }}
      value={current}
      onValueChange={(entered) => {
        if (entered !== null) commit(Math.round(entered));
      }}
      min={min}
      max={max}
      step={1}
      name={name}
      form={form}
      id={inputId}
      disabled={disabled}
    >
      <NumberField.Group ref={group} data-slot="quantity-stepper-group" part="quantity-stepper-group" role="group" aria-label={quantityLabel} inert={collapsed} aria-hidden={collapsed || undefined}>
        <NumberField.Decrement ref={decrement} data-slot="quantity-stepper-decrement" part="quantity-stepper-decrement" data-remove={removes || undefined} aria-label={removes ? removeLabel : decrementLabel}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {removes ? REMOVE : MINUS}
          </svg>
        </NumberField.Decrement>
        <NumberField.Input
          data-slot="quantity-stepper-input" part="quantity-stepper-input"
          ref={input}
          aria-label={quantityLabel}
          aria-describedby={[describedBy, limit].filter(Boolean).join(" ") || undefined}
        />
        <NumberField.Increment ref={increment} data-slot="quantity-stepper-increment" part="quantity-stepper-increment" aria-label={incrementLabel} aria-describedby={limit}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {PLUS}
          </svg>
        </NumberField.Increment>
      </NumberField.Group>
      {collapsible ? (
        <button
          ref={opener}
          type="button"
          data-slot={variant === "add" ? "quantity-stepper-add" : "quantity-stepper-open"}
          part={variant === "add" ? "quantity-stepper-add" : "quantity-stepper-open"}
          aria-label={variant === "expand" ? (typeof addLabel === "string" ? `${addLabel} ${label}` : label) : undefined}
          inert={!collapsed}
          aria-hidden={!collapsed || undefined}
          disabled={disabled || (max !== undefined && max <= min)}
          onClick={(event) => {
            pressedAt.current = byPointer.current ? { box: event.currentTarget.getBoundingClientRect(), x: event.clientX } : null;
            change(max === undefined ? min + 1 : Math.min(max, min + 1));
          }}
        >
          {variant === "add" ? (
            // The words and the + after them are one run of text: where the label wraps, + stays beside its last word
            // (the word joiner keeps a line from breaking between them).
            <span data-slot="quantity-stepper-add-label" part="quantity-stepper-add-label">
              {addLabel}
              <span data-slot="quantity-stepper-add-icon" part="quantity-stepper-add-icon" aria-hidden="true">
                {"\u2060"}
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  {PLUS}
                </svg>
              </span>
              <span className="cui-sr-only"> {label}</span>
            </span>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {PLUS}
            </svg>
          )}
        </button>
      ) : null}
      {repeat && !collapsed ? (
        <span
          ref={again}
          data-slot="quantity-stepper-repeat"
          part="quantity-stepper-repeat"
          aria-hidden="true"
          data-disabled={atMax || disabled || undefined}
          style={repeat.place}
          onClick={() => {
            setRepeat({ ...repeat });
            if (!atMax && !disabled) commit(current + 1);
          }}
          // A finger leaves with every tap; only a mouse that moves away is aiming at something else.
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setRepeat(undefined);
          }}
        />
      ) : null}
      {/* A status region: it is empty until a bound is reached, so reaching it is announced, and it describes the field while there. */}
      {hasLimitRegion ? (
        <span
          id={`${id}-limit`}
          data-slot={showLimitFeedback ? "quantity-stepper-feedback" : undefined}
          part={showLimitFeedback ? "quantity-stepper-feedback" : undefined}
          data-visible={showLimitFeedback && limitText ? "" : undefined}
          className={showLimitFeedback && limitText ? undefined : "cui-sr-only"}
          role="status"
        >
          {limitText ?? null}
        </span>
      ) : null}
    </NumberField.Root>
    </CommerceScope>
  );
}

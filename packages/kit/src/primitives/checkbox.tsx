"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useOnChange } from "./_lib/changes";
import { CheckIcon } from "./_lib/icons";
import { animate, motionAllowed, motionMs, motionToken } from "./_lib/motion";
import { CommerceScope } from "./_lib/scope";
import { useControllableState } from "./_lib/utils";
import "./checkbox.css";

/* ---------------------------------------------------------------------------------------------
 * Checkbox: a yes/no choice with a label, such as route protection, gift wrap or a marketing
 * opt-in. Base UI Checkbox underneath, so Space toggles it and the form receives `name=value`
 * only while it is checked.
 * ------------------------------------------------------------------------------------------- */

type CheckboxOwnProps = {
  /** The visible name of the choice. Clicking it toggles the box. */
  label?: ReactNode;
  /** Supporting text under the label; announced as the box's description. */
  description?: ReactNode;
  /**
   * Why the choice was refused, in your words, when the check is yours (a `noValidate` form, an answer from your
   * server). A line under the description in the danger color, announced as an alert and with the box's description.
   * While it is set the box is invalid.
   */
  error?: ReactNode;
  /** Accessible name when there is no visible `label`. */
  "aria-label"?: string | undefined;
  checked?: boolean | undefined;
  defaultChecked?: boolean | undefined;
  onCheckedChange?: ((checked: boolean) => void) | undefined;
  /** Submitted with the form while checked. */
  name?: string | undefined;
  /** The submitted value; `"on"` when omitted. */
  value?: string | undefined;
  /** The id of the form that receives the value, for a box rendered outside it (a cart drawer, a sheet, a sticky bar). */
  form?: string | undefined;
  /** The id of the box's form input, for a `<label htmlFor>` of your own. */
  id?: string | undefined;
  disabled?: boolean | undefined;
  required?: boolean | undefined;
  /**
   * What the shopper is told when a `required` box that is unchecked stops the form: the browser's message reads it,
   * and the same words stay on the error line until the box is checked. Without it both use the browser's own words.
   */
  requiredMessage?: string | undefined;
  /** Draws the danger boundary on an unchecked box. An `error` sets it, and a `required` box sets it on its own when it stops a submit, until it is checked. */
  invalid?: boolean | undefined;
  /** Box size: 16, 20, 24 or 28px. */
  size?: "xs" | "sm" | "md" | "lg" | undefined;
  /** `solid` fills when checked, `outline` keeps the box empty around the mark, `soft` rests the box on a tint and colors only the mark. */
  variant?: "solid" | "outline" | "soft" | undefined;
  /** Motion that marks the check. Never on first render, never with reduced motion. */
  animation?: "none" | "pop" | "ripple" | undefined;
  className?: string | undefined;
};

/** Anything else (`ref`, `style`, a data attribute) goes to the row's `<label>`. */
export type CheckboxProps = CheckboxOwnProps & Omit<ComponentProps<"label">, keyof CheckboxOwnProps | "children" | "htmlFor">;

type Frames = { target: "mark" | "ripple"; frames: Keyframe[] };
// Every preset runs on the ease-out curve; the overshoot is drawn in the frames, never in the easing.
const ANIMATIONS: Record<Exclude<CheckboxProps["animation"], "none" | undefined>, Frames> = {
  pop: { target: "mark", frames: [{ transform: "scale(0)" }, { transform: "scale(1.2)", offset: 0.6 }, { transform: "scale(1)" }] },
  ripple: { target: "ripple", frames: [{ opacity: 0.6, transform: "scale(0.75)" }, { opacity: 0, transform: "scale(1.3)" }] },
};

export function Checkbox({
  label,
  description,
  error,
  "aria-label": ariaLabel,
  checked,
  defaultChecked,
  onCheckedChange,
  name,
  value,
  form,
  id: inputId,
  disabled = false,
  required,
  requiredMessage,
  invalid,
  size = "sm",
  variant = "solid",
  animation = "none",
  className,
  onMouseDown,
  ...props
}: CheckboxProps) {
  const id = useId();
  const [current, setCurrent] = useControllableState({ value: checked, defaultValue: defaultChecked ?? false, onChange: onCheckedChange });
  const shown = useRef(current);
  shown.current = current;
  const control = useRef<HTMLElement>(null);
  // The browser reports a required box that stopped a submit on the hidden input. The box shows it until it is checked,
  // and keeps the words the browser gave, because the browser's own message is gone after a few seconds or a scroll.
  const input = useRef<HTMLInputElement>(null);
  const [refused, setRefused] = useState(false);
  const [refusal, setRefusal] = useState("");
  useEffect(() => {
    const node = input.current;
    if (!node) return;
    const refuse = () => {
      setRefused(true);
      setRefusal(node.validationMessage);
    };
    // A form reset puts the hidden input back to its first state without telling React, so the box would show one
    // thing and the form submit another. The box follows the reset (a controlled one asks its owner through
    // `onCheckedChange`), and once the browser has reset the input, the input takes what the box shows. The listener
    // is on the root node, so it keeps hearing whichever form the input belongs to.
    const root = node.getRootNode();
    let settle: ReturnType<typeof setTimeout> | undefined;
    const reset = (event: Event) => {
      if (event.target !== node.form) return;
      setRefused(false);
      if (node.defaultChecked !== shown.current) setCurrent(node.defaultChecked);
      clearTimeout(settle);
      // The event comes before the browser's own reset, so this waits for it.
      settle = setTimeout(() => {
        node.checked = shown.current;
      });
    };
    node.addEventListener("invalid", refuse);
    root.addEventListener("reset", reset);
    return () => {
      clearTimeout(settle);
      node.removeEventListener("invalid", refuse);
      root.removeEventListener("reset", reset);
    };
  }, [setCurrent]);
  // The browser's words for a required checkbox are generic; `requiredMessage` replaces them while the box is
  // unchecked, and is cleared once it is checked so the form can submit.
  useEffect(() => {
    input.current?.setCustomValidity(required && !current && requiredMessage ? requiredMessage : "");
  }, [required, current, requiredMessage]);
  const isInvalid = invalid ?? (Boolean(error) || (refused && !current));
  // One error line, whoever refused. Yours wins; the browser's refusal needs words to sit under, so a box that is only
  // an `aria-label` keeps the boundary alone and never grows a text column of its own. Your error is news, so its line
  // is an alert. The browser announces its own refusal and moves focus to the box, which reads the line as its
  // description; an alert as well would say it twice.
  const refusedWhy = refused && !current && isInvalid && (label || description) ? refusal : "";
  const why = error || refusedWhy;
  const describedBy = [description ? `${id}-description` : "", why ? `${id}-error` : ""].filter(Boolean).join(" ");
  useOnChange(current, (_, checkedNow) => {
    if (checkedNow) setRefused(false);
    const node = control.current;
    if (animation === "none" || !checkedNow || !node || !motionAllowed(node)) return;
    const preset = ANIMATIONS[animation];
    const target = node.querySelector<HTMLElement>(`[data-slot="checkbox-${preset.target}"]`);
    if (!target) return;
    const running = animate(target, preset.frames, {
      duration: motionMs(node, "duration-slow"),
      easing: motionToken(node, "ease-out"),
    });
    return () => running.cancel();
  });
  return (
    <CommerceScope as="span">
      <label
        data-slot="checkbox" part="checkbox"
      data-size={size}
      data-variant={variant}
      data-described={description ? "" : undefined}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      className={className}
      {...props}
      // A fast second click toggles the box again and would also select the word under the pointer. Only that
      // selection is stopped: a drag across the description still selects it, so it can be copied.
      onMouseDown={(event) => {
        onMouseDown?.(event);
        if (event.detail > 1) event.preventDefault();
      }}
    >
      <CheckboxPrimitive.Root
        ref={control}
        inputRef={input}
        data-slot="checkbox-control" part="checkbox-control"
        checked={current}
        onCheckedChange={(next) => setCurrent(next)}
        name={name}
        value={value}
        form={form}
        id={inputId}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-invalid={isInvalid || undefined}
        aria-labelledby={label && !ariaLabel ? `${id}-label` : undefined}
        aria-describedby={describedBy || undefined}
      >
        <CheckboxPrimitive.Indicator data-slot="checkbox-mark" part="checkbox-mark" keepMounted>
          <CheckIcon weight={1.75} />
        </CheckboxPrimitive.Indicator>
        {animation === "ripple" ? <span data-slot="checkbox-ripple" part="checkbox-ripple" aria-hidden="true" /> : null}
      </CheckboxPrimitive.Root>
      {label || description || error ? (
        <span data-slot="checkbox-content" part="checkbox-content">
          {label ? (
            <span data-slot="checkbox-label" part="checkbox-label" id={`${id}-label`}>
              {label}
            </span>
          ) : null}
          {description ? (
            <span data-slot="checkbox-description" part="checkbox-description" id={`${id}-description`}>
              {description}
            </span>
          ) : null}
          {why ? (
            <span data-slot="checkbox-error" part="checkbox-error" id={`${id}-error`} role={error ? "alert" : undefined}>
              {why}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
    </CommerceScope>
  );
}

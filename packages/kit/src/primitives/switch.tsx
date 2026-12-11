"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useOnChange } from "./_lib/changes";
import { CheckIcon } from "./_lib/icons";
import { CommerceScope } from "./_lib/scope";
import { useControllableState } from "./_lib/utils";
import "./switch.css";

/* ---------------------------------------------------------------------------------------------
 * Switch: an on/off setting with a label, such as subscribe and save or SMS updates. Base UI
 * Switch underneath, so Space and Enter toggle it and the form receives `name=value` while it is on.
 * ------------------------------------------------------------------------------------------- */

type SwitchOwnProps = {
  /** The visible name of the setting. Clicking it toggles the switch. */
  label?: ReactNode;
  /** Supporting text under the label; announced as the switch's description. */
  description?: ReactNode;
  /**
   * Why the setting was refused, in your words, when the check is yours (a `noValidate` form, an answer from your
   * server). A line under the description in the danger color, announced as an alert and with the switch's
   * description. While it is set the switch is invalid.
   */
  error?: ReactNode;
  /** Accessible name when there is no visible `label`. */
  "aria-label"?: string | undefined;
  checked?: boolean | undefined;
  defaultChecked?: boolean | undefined;
  onCheckedChange?: ((checked: boolean) => void) | undefined;
  /** Submitted with the form while on. */
  name?: string | undefined;
  /** The submitted value; `"on"` when omitted. */
  value?: string | undefined;
  /** The id of the form that receives the value, for a switch rendered outside it (a cart drawer, a sheet, a sticky bar). */
  form?: string | undefined;
  /** The id of the switch's form input, for a `<label htmlFor>` of your own. */
  id?: string | undefined;
  disabled?: boolean | undefined;
  required?: boolean | undefined;
  /**
   * What the shopper is told when a `required` switch that is off stops the form: the browser's message reads it, and
   * the same words stay on the error line until the switch is on. Without it both use the browser's checkbox message.
   */
  requiredMessage?: string | undefined;
  /** Draws the danger boundary on a switch that is off. An `error` sets it, and a `required` switch sets it on its own when it stops a submit, until it is on. */
  invalid?: boolean | undefined;
  /** Track size: 28×16, 36×20 or 44×24px. The 8px thumb of `xs` has no room for a check, so its track fills when on in every variant. */
  size?: "xs" | "sm" | "md" | undefined;
  /**
   * How the switch looks while it is on. `solid`, the default, fills the track, as a checked Checkbox fills its box;
   * `outline` keeps the track empty and marks the thumb; `plain` fills it with no mark.
   */
  variant?: "solid" | "outline" | "plain" | undefined;
  className?: string | undefined;
};

/** Anything else (`ref`, `style`, a data attribute) goes to the row's `<label>`. */
export type SwitchProps = SwitchOwnProps & Omit<ComponentProps<"label">, keyof SwitchOwnProps | "children" | "htmlFor">;

/** The thumb and its check, as `Switch` and a selector card's switch indicator render it. Its size and color come from the track around it. */
export function SwitchThumb(props: Omit<ComponentProps<typeof SwitchPrimitive.Thumb>, "children">) {
  return (
    <SwitchPrimitive.Thumb data-slot="switch-thumb" part="switch-thumb" {...props}>
      <CheckIcon weight={2.4} />
    </SwitchPrimitive.Thumb>
  );
}

export function Switch({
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
  size = "md",
  variant = "solid",
  className,
  ...props
}: SwitchProps) {
  const id = useId();
  const [current, setCurrent] = useControllableState({ value: checked, defaultValue: defaultChecked ?? false, onChange: onCheckedChange });
  const shown = useRef(current);
  shown.current = current;
  // The browser reports a required switch that stopped a submit on the hidden input. The track shows it until it is on,
  // and the row keeps the words the browser gave, because the browser's own message is gone after a few seconds or a
  // scroll.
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
    // A form reset puts the hidden input back to its first state without telling React, so the track would show one
    // thing and the form submit another. The switch follows the reset (a controlled one asks its owner through
    // `onCheckedChange`), and once the browser has reset the input, the input takes what the track shows. The listener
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
  // The hidden input is a checkbox, so the browser's own words for it are about a box; `requiredMessage` replaces them
  // while the switch is off, and is cleared once it is on so the form can submit.
  useEffect(() => {
    input.current?.setCustomValidity(required && !current && requiredMessage ? requiredMessage : "");
  }, [required, current, requiredMessage]);
  const isInvalid = invalid ?? (Boolean(error) || (refused && !current));
  // One error line, whoever refused. Yours wins; the browser's refusal needs words to sit under, so a switch that is
  // only an `aria-label` keeps the boundary alone and never grows a text column of its own. Your error is news, so its
  // line is an alert. The browser announces its own refusal and moves focus to the switch, which reads the line as its
  // description; an alert as well would say it twice.
  const refusedWhy = refused && !current && isInvalid && (label || description) ? refusal : "";
  const why = error || refusedWhy;
  const describedBy = [description ? `${id}-description` : "", why ? `${id}-error` : ""].filter(Boolean).join(" ");
  useOnChange(current, (_, on) => {
    if (on) setRefused(false);
  });
  return (
    <CommerceScope as="span">
      <label
        data-slot="switch" part="switch"
      data-size={size}
      data-described={description ? "" : undefined}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      className={className}
      {...props}
    >
      <SwitchPrimitive.Root
        inputRef={input}
        data-slot="switch-control" part="switch-control"
        data-variant={variant}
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
        <SwitchThumb />
      </SwitchPrimitive.Root>
      {label || description || error ? (
        <span data-slot="switch-content" part="switch-content">
          {label ? (
            <span data-slot="switch-label" part="switch-label" id={`${id}-label`}>
              {label}
            </span>
          ) : null}
          {description ? (
            <span data-slot="switch-description" part="switch-description" id={`${id}-description`}>
              {description}
            </span>
          ) : null}
          {why ? (
            <span data-slot="switch-error" part="switch-error" id={`${id}-error`} role={error ? "alert" : undefined}>
              {why}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
    </CommerceScope>
  );
}

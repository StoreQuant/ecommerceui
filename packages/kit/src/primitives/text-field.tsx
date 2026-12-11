"use client";

import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import type { ComponentProps, CSSProperties } from "react";
import { CommerceScope } from "./_lib/scope";
import { toneStyle } from "./tokens";
import "./text-field.css";

/* ---------------------------------------------------------------------------------------------
 * TextField: one line of text, such as an email for a discount, a review search or a question.
 * Base UI Field and Input underneath: the label, description and error are wired to the input
 * (`for`, `aria-describedby`, `aria-invalid`) without ids of your own.
 * ------------------------------------------------------------------------------------------- */

export type TextFieldProps = Omit<ComponentProps<typeof Field.Root>, "className" | "style"> & {
  /** `inverse` sits the field on a dark band: it takes the kit's on-dark scope (`onDarkRoles`). */
  tone?: "default" | "inverse" | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
};

/** The field: a label, the framed control, and an optional description and error, stacked. */
export function TextField({ tone = "default", className, style, ...props }: TextFieldProps) {
  return (
    <CommerceScope>
      <Field.Root
        data-slot="text-field" part="text-field"
        data-tone={tone === "inverse" ? tone : undefined}
        className={className}
        style={toneStyle(tone, style)}
        {...props}
      />
    </CommerceScope>
  );
}

export type TextFieldLabelProps = Omit<ComponentProps<typeof Field.Label>, "className"> & {
  /** Keeps the name for screen readers only, for a field whose placeholder and icon say what it is (a footer email). */
  hidden?: boolean | undefined;
  className?: string | undefined;
};

/** The field's name, tied to its input. */
export function TextFieldLabel({ hidden, className, ...props }: TextFieldLabelProps) {
  return <Field.Label data-slot="text-field-label" part="text-field-label" data-hidden={hidden ? "" : undefined} className={className} {...props} />;
}

/**
 * The framed box: an optional leading icon, the input, and an optional trailing icon or action, in that order. A press
 * anywhere on the box, its rim included, focuses the input: the whole box is the input's 44px target.
 */
export function TextFieldControl({ className, onClick, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="text-field-control"
      part="text-field-control"
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || (event.target as Element).closest("input, button, a, select, textarea")) return;
        event.currentTarget.querySelector<HTMLInputElement>('[data-slot="text-field-input"]')?.focus();
      }}
      {...props}
    />
  );
}

export type TextFieldInputProps = Omit<ComponentProps<typeof Input>, "className" | "type"> & {
  /** `email` and `search` bring the matching keyboard and autofill. Default `text`. */
  type?: "text" | "email" | "search" | "tel" | "url" | undefined;
  className?: string | undefined;
};

/** The input itself, sized by the control around it. */
export function TextFieldInput({ type = "text", className, ...props }: TextFieldInputProps) {
  return <Input data-slot="text-field-input" part="text-field-input" type={type} className={className} {...props} />;
}

/** A small icon before the input (a magnifier, an envelope), or after it for a trailing icon; hidden from screen readers. */
export function TextFieldIcon({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="text-field-icon" part="text-field-icon" aria-hidden="true" className={className} {...props} />;
}

export type TextFieldActionProps = ComponentProps<"button"> & {
  /** `solid` fills the action with the buy colour; `ghost` draws only its icon or words in the text colour. */
  variant?: "solid" | "ghost" | undefined;
};

/**
 * A button inside the box, after the input: a submit arrow, "Join", a clear or search button. An icon alone needs an
 * `aria-label`. It answers a 44px press however small it is drawn. Default `type="submit"`.
 */
export function TextFieldAction({ variant = "solid", type = "submit", className, ...props }: TextFieldActionProps) {
  return <button data-slot="text-field-action" part="text-field-action" data-variant={variant} type={type} className={className} {...props} />;
}

/** Supporting text under the box; announced as the input's description. */
export function TextFieldDescription({ className, ...props }: ComponentProps<typeof Field.Description>) {
  return <Field.Description data-slot="text-field-description" part="text-field-description" className={className as string} {...props} />;
}

/**
 * Why the value was refused. Shown while the field is invalid (`<TextField invalid>`, or the browser's check with
 * `required`, `type="email"` and a `match`), and announced with the input.
 */
export function TextFieldError({ className, ...props }: ComponentProps<typeof Field.Error>) {
  return <Field.Error data-slot="text-field-error" part="text-field-error" className={className as string} {...props} />;
}

"use client";

import { Select } from "@base-ui/react/select";
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CardContext } from "./_lib/card-context";
import { useChangeCount } from "./_lib/changes";
import { CompareAtText } from "./_lib/compare-at";
import { CheckIcon } from "./_lib/icons";
import { CommerceScope, usePortalContainer } from "./_lib/scope";
import "./variant-select.css";

/* ---------------------------------------------------------------------------------------------
 * VariantSelect: one variant from a menu (flavor, size, bundle, frequency). Base UI Select
 * underneath, so the form receives `name=value`, arrows, Home/End and typeahead move through the
 * options, a disabled option is never chosen, and the menu flips above the trigger when there is no
 * room below. The content parts (Option, Info, Name…) lay out both the trigger and each item.
 * ------------------------------------------------------------------------------------------- */

/** The chevron of the trigger and of the native select: one drawing, so the two read as one control. */
function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 10l5 5 5-5z" />
    </svg>
  );
}

/** Whether the trigger shows the danger boundary: the root knows, the trigger draws it. */
const InvalidContext = createContext(false);

/** Optional ancestor disabled state (e.g. from `VariantMatrix`) inherited by nested selects. */
export const VariantSelectDisabledContext = createContext(false);

type VariantSelectFieldContextValue = {
  /** Mounted label id (or SSR default before mount); undefined once mounted with no label. */
  labelId: string | undefined;
  /** Default id for `VariantSelectFieldLabel` when the caller omits `id`. */
  defaultLabelId: string;
  /** Associated control id for `htmlFor` on `VariantSelectFieldLabel`. */
  controlId: string;
  /** Default id for the control when the caller omits `id`. */
  defaultControlId: string;
  registerLabel: (id: string) => () => void;
  registerControl: (id: string) => () => void;
};

const VariantSelectFieldContext = createContext<VariantSelectFieldContextValue | null>(null);

export type VariantSelectFieldProps = ComponentProps<"div">;

/** Accessible field wrapper connecting `VariantSelectFieldLabel` to `VariantSelectTrigger` or `VariantSelectNative`. */
export function VariantSelectField({ className, ...props }: VariantSelectFieldProps) {
  const baseId = useId();
  const defaultLabelId = `${baseId}-label`;
  const defaultControlId = `${baseId}-control`;
  const [mounted, setMounted] = useState(false);
  const [registeredLabelId, setRegisteredLabelId] = useState<string | undefined>(undefined);
  const [registeredControlId, setRegisteredControlId] = useState<string | undefined>(undefined);

  useEffect(() => setMounted(true), []);

  const registerLabel = useCallback((id: string) => {
    setRegisteredLabelId(id);
    return () => setRegisteredLabelId((current) => (current === id ? undefined : current));
  }, []);

  const registerControl = useCallback((id: string) => {
    setRegisteredControlId(id);
    return () => setRegisteredControlId((current) => (current === id ? undefined : current));
  }, []);

  const labelId = mounted ? registeredLabelId : defaultLabelId;
  const controlId = registeredControlId ?? defaultControlId;

  const value = useMemo<VariantSelectFieldContextValue>(
    () => ({ labelId, defaultLabelId, controlId, defaultControlId, registerLabel, registerControl }),
    [labelId, defaultLabelId, controlId, defaultControlId, registerLabel, registerControl],
  );

  return (
    <CommerceScope>
      <VariantSelectFieldContext.Provider value={value}>
        <div data-slot="variant-select-field" part="variant-select-field" className={className} {...props} />
      </VariantSelectFieldContext.Provider>
    </CommerceScope>
  );
}

export type VariantSelectFieldLabelProps = ComponentProps<"label">;

/** Visible field label wired automatically to the trigger, listbox, or native select inside `VariantSelectField`. */
export function VariantSelectFieldLabel({ id: ownId, htmlFor, className, ...props }: VariantSelectFieldLabelProps) {
  const field = useContext(VariantSelectFieldContext);
  const resolvedId = ownId ?? field?.defaultLabelId;
  const registerLabel = field?.registerLabel;

  useEffect(() => {
    if (!registerLabel || !resolvedId) return;
    return registerLabel(resolvedId);
  }, [registerLabel, resolvedId]);

  return (
    <label
      data-slot="variant-select-field-label"
      part="variant-select-field-label"
      id={resolvedId}
      htmlFor={htmlFor ?? field?.controlId}
      className={className}
      {...props}
    />
  );
}

export type VariantSelectProps<Value> = ComponentProps<typeof Select.Root<Value>> & {
  /**
   * Draws the danger boundary on the trigger and marks it `aria-invalid`. A `required` select sets it on its own
   * when the browser stops a submit, until the shopper chooses; pass `true` to show a refusal of your own. `false`
   * adds nothing and never switches the select's own state off.
   */
  invalid?: boolean | undefined;
};

/** The root: `value`/`defaultValue`/`onValueChange`, `name`, `disabled`, `required`, `invalid`, `items`. */
export function VariantSelect<Value>({ invalid, disabled, ...props }: VariantSelectProps<Value>) {
  const { inputRef, onValueChange } = props;
  const ancestorDisabled = useContext(VariantSelectDisabledContext);
  const card = useContext(CardContext);
  const isDisabled = Boolean(disabled || ancestorDisabled || card?.disabled);
  // The browser reports a required select that stopped a submit on the hidden input; the trigger shows it until the
  // shopper chooses or the form is reset.
  const input = useRef<HTMLInputElement | null>(null);
  const [refused, setRefused] = useState(false);
  useEffect(() => {
    const node = input.current;
    if (!node) return;
    const refuse = () => setRefused(true);
    // The listener is on the root node, so it keeps hearing whichever form the input belongs to.
    const root = node.getRootNode();
    const reset = (event: Event) => {
      if (event.target === node.form) setRefused(false);
    };
    node.addEventListener("invalid", refuse);
    root.addEventListener("reset", reset);
    return () => {
      node.removeEventListener("invalid", refuse);
      root.removeEventListener("reset", reset);
    };
  }, []);
  return (
    <CommerceScope>
      <InvalidContext.Provider value={invalid === true || refused}>
        <Select.Root<Value>
          {...props}
          disabled={isDisabled}
          inputRef={(node) => {
            input.current = node;
            if (typeof inputRef === "function") inputRef(node);
            else if (inputRef) inputRef.current = node;
          }}
          onValueChange={(value, details) => {
            setRefused(false);
            onValueChange?.(value, details);
          }}
        />
      </InvalidContext.Provider>
    </CommerceScope>
  );
}

export type VariantSelectTriggerProps = ComponentProps<typeof Select.Trigger> & {
  /**
   * The height, on the map every control shares: `xs` 36px (compact matrix cell with a 44px touch target),
   * `sm` 44px, `md` 48px, `lg` 56px (a name over a description) and `xl` 72px, which hugs the thumbnail of its value.
   * `default`, `large` and `media` are the earlier names of `md`, `lg` and `xl` and draw the same.
   */
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "default" | "large" | "media" | undefined;
};

/** The button that shows the chosen option and opens the menu. */
export function VariantSelectTrigger({
  size = "md",
  id: ownId,
  "aria-labelledby": ariaLabelledBy,
  "aria-label": ariaLabel,
  className,
  ...props
}: VariantSelectTriggerProps) {
  const invalid = useContext(InvalidContext);
  const field = useContext(VariantSelectFieldContext);
  const registerControl = field?.registerControl;

  useEffect(() => {
    if (!registerControl || !ownId) return;
    return registerControl(ownId);
  }, [registerControl, ownId]);

  const resolvedId = ownId ?? field?.defaultControlId;
  const resolvedLabelledBy = ariaLabelledBy ?? (ariaLabel ? undefined : field?.labelId);

  return (
    <Select.Trigger
      data-slot="variant-select-trigger" part="variant-select-trigger"
      data-size={size}
      id={resolvedId}
      aria-label={ariaLabel}
      aria-labelledby={resolvedLabelledBy}
      className={className}
      // Left out while valid, so Base UI's own `data-invalid` (inside a Field) is never replaced by an empty one.
      {...(invalid ? { "data-invalid": "", "aria-invalid": true } : {})}
      {...props}
    />
  );
}

export type VariantSelectValueProps = ComponentProps<typeof Select.Value> & {
  /** How the chosen option enters when it changes. Never on first render, never with reduced motion. */
  animation?: "none" | "fade" | "slide" | "scale" | undefined;
};

/**
 * The chosen option inside the trigger. Pass a function of the value to render rich content
 * (`{(value) => <VariantSelectOption>…</VariantSelectOption>}`), or nothing to show the item's label.
 * While nothing is chosen it shows `placeholder`, in either form.
 */
export function VariantSelectValue({ animation = "none", className, children, ...props }: VariantSelectValueProps) {
  const { placeholder } = props;
  return (
    <Select.Value
      data-slot="variant-select-value" part="variant-select-value"
      data-animation={animation === "none" ? undefined : animation}
      className={className}
      {...props}
    >
      {typeof children === "function"
        ? (value: unknown) => (
            <AnimatedValue value={value} animate={animation !== "none"}>
              {value == null && placeholder != null ? placeholder : children(value)}
            </AnimatedValue>
          )
        : children}
    </Select.Value>
  );
}

/** Re-mounts its content when the value changes, so the CSS entrance runs; skips the first render. */
function AnimatedValue({ value, animate, children }: { value: unknown; animate: boolean; children: ReactNode }) {
  const changes = useChangeCount(value);
  if (!animate) return <>{children}</>;
  return (
    <span key={changes} data-slot="variant-select-value-content" part="variant-select-value-content" data-entering={changes ? "" : undefined}>
      {children}
    </span>
  );
}

/** The chevron; it turns while the menu is open. */
export function VariantSelectIcon({ className, children, ...props }: ComponentProps<typeof Select.Icon>) {
  return (
    <Select.Icon data-slot="variant-select-icon" part="variant-select-icon" className={className} {...props}>
      {children ?? <Chevron />}
    </Select.Icon>
  );
}

export type VariantSelectContentProps = ComponentProps<typeof Select.Popup> & {
  /** Distance from the trigger in px. Default 8. */
  sideOffset?: number | undefined;
  /** Which edge of the trigger the menu lines up with. Default `start`. */
  align?: "start" | "center" | "end" | undefined;
};

/**
 * The menu. It is as wide as the trigger, so a row wraps where the trigger's value does; it grows past a trigger too
 * narrow for a label, a price or a word, and never past the viewport. It portals into the root, keeping its theme,
 * and stacks above a dialog or a sheet, on a layer derived from theirs, so a select inside one opens over it.
 */
export function VariantSelectContent({ sideOffset = 8, align = "start", className, children, ...props }: VariantSelectContentProps) {
  const container = usePortalContainer();
  const field = useContext(VariantSelectFieldContext);
  return (
    <Select.Portal container={container}>
      <Select.Positioner
        data-slot="variant-select-positioner" part="variant-select-positioner"
       
        side="bottom"
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        // No inline padding, so the menu stays in line with its trigger; block padding keeps a long menu off the
        // top and bottom of the viewport.
        collisionPadding={{ top: 8, right: 0, bottom: 8, left: 0 }}
      >
        <Select.Popup data-slot="variant-select-content" part="variant-select-content" className={className} {...props}>
          <Select.List data-slot="variant-select-list" part="variant-select-list" aria-labelledby={field?.labelId}>
            {children}
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

export type VariantSelectItemProps = ComponentProps<typeof Select.Item>;

/**
 * One option. `value` is what the form submits; `label` is the text typeahead matches and the
 * trigger shows when VariantSelectValue has no children. `disabled` marks it unavailable (sold out):
 * it stays visible and reachable, is announced as disabled, and cannot be chosen. The chosen item shows
 * a check at its end edge, in a column every item keeps so prices and labels line up down the menu.
 */
export function VariantSelectItem({ className, children, ...props }: VariantSelectItemProps) {
  return (
    <Select.Item data-slot="variant-select-item" part="variant-select-item" className={className} {...props}>
      {children}
      <span data-slot="variant-select-item-indicator" part="variant-select-item-indicator" aria-hidden="true">
        <CheckIcon />
      </span>
    </Select.Item>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Content parts. Plain elements that lay out an option the same way in the trigger and the menu.
 * ------------------------------------------------------------------------------------------- */

export type VariantSelectOptionProps = ComponentProps<"div"> & {
  /**
   * `media` is a menu row with a leading image: the image sits as far from the top and the bottom as from the start
   * edge, in the column of the xl trigger's image. In a trigger either variant takes the trigger's padding.
   */
  variant?: "default" | "media" | undefined;
};

/** One option's row: content at the start, a label or an aside at the end. The same row goes in the trigger and in an item. */
export function VariantSelectOption({ variant = "default", className, ...props }: VariantSelectOptionProps) {
  return <div data-slot="variant-select-option" part="variant-select-option" data-variant={variant} className={className} {...props} />;
}

export type VariantSelectInfoProps = ComponentProps<"div"> & {
  /** `vertical` stacks a name over its description. */
  orientation?: "horizontal" | "vertical" | undefined;
  /** `end` right-aligns a stacked group, such as a price over its unit. */
  align?: "start" | "end" | undefined;
};

/** A group of content: swatch or media beside a name, or a name over a description. */
export function VariantSelectInfo({ orientation = "horizontal", align = "start", className, ...props }: VariantSelectInfoProps) {
  return (
    <div
      data-slot="variant-select-info" part="variant-select-info"
      data-orientation={orientation}
      data-align={align}
      className={className}
      {...props}
    />
  );
}

export type VariantSelectNameProps = ComponentProps<"span"> & { bold?: boolean | undefined };

/** The option's name. `bold` for menu items that carry a description. */
export function VariantSelectName({ bold, className, ...props }: VariantSelectNameProps) {
  return <span data-slot="variant-select-name" part="variant-select-name" data-bold={bold ? "" : undefined} className={className} {...props} />;
}

/** A short line under the name: “Every 30 days”, “Phone + Case”. */
export function VariantSelectDescription({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="variant-select-description" part="variant-select-description" className={className} {...props} />;
}

/** The right-hand column: a price, a unit, a label. */
export function VariantSelectAside({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="variant-select-aside" part="variant-select-aside" className={className} {...props} />;
}

/** A price in an option, emphasized. */
export function VariantSelectAmount({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="variant-select-amount" part="variant-select-amount" className={className} {...props} />;
}

/** Small helper text: a unit (“/month”) or a note. */
export function VariantSelectNote({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="variant-select-note" part="variant-select-note" className={className} {...props} />;
}

export type VariantSelectPriceProps = ComponentProps<"span"> & {
  /** The original price, struck through before the current one and announced as the original. */
  compare?: ReactNode | undefined;
  /** Announced before `compare`. Default “Original price”. */
  compareLabel?: string | undefined;
};

/**
 * The current price with an optional struck-through original before it: “~~$1,099~~ $899”, the order `ButtonPrice`
 * writes. The price paid stands at the end edge, so the prices line up down the menu.
 */
export function VariantSelectPrice({ compare, compareLabel, className, children, ...props }: VariantSelectPriceProps) {
  return (
    <span data-slot="variant-select-price" part="variant-select-price" className={className} {...props}>
      {compare != null ? (
        <span data-slot="variant-select-price-compare" part="variant-select-price-compare">
          <CompareAtText label={compareLabel}>{compare}</CompareAtText>
        </span>
      ) : null}
      {children != null ? <span data-slot="variant-select-price-amount" part="variant-select-price-amount">{children}</span> : null}
    </span>
  );
}

export type VariantSelectSwatchProps = ComponentProps<"span"> & {
  /** Any CSS color. */
  color: string;
  /**
   * A pale color. A dot that would vanish into its surface gets an edge on its own; in browsers that cannot work
   * that out, `light` draws it.
   */
  light?: boolean | undefined;
};

/** A color dot before the name. Decorative: the name says the color. */
export function VariantSelectSwatch({ color, light, className, style, ...props }: VariantSelectSwatchProps) {
  return (
    <span
      data-slot="variant-select-swatch" part="variant-select-swatch"
      data-light={light ? "" : undefined}
      aria-hidden="true"
      className={className}
      style={{ ...style, "--_cui-variant-select-swatch-color": color } as CSSProperties}
      {...props}
    />
  );
}

export type VariantSelectMediaProps = ComponentProps<"span"> & {
  /**
   * `md` 48px, or `lg` 60px. An xl trigger draws its thumbnail at 60px whichever is set. `default` and `large` are the
   * earlier names of `md` and `lg` and draw the same.
   */
  size?: "md" | "lg" | "default" | "large" | undefined;
};

/** A product thumbnail before the name. It stands centred on its row, however many lines the text beside it takes. */
export function VariantSelectMedia({ size = "md", className, ...props }: VariantSelectMediaProps) {
  return <span data-slot="variant-select-media" part="variant-select-media" data-size={size} className={className} {...props} />;
}

export type VariantSelectLabelProps = ComponentProps<"span"> & {
  /**
   * Badge's variants, in Badge's colors: `neutral` is the quiet fill (“Sold out”), `accent` marks the option to notice
   * (“Best seller”), `outline` a plain fact (“New”), `sale` is for discounts only, `urgency` for scarcity and
   * deadlines (“Limited”), `positive` for reassurance (“In stock”). `default`, `success` and `warning` are the earlier
   * names of `neutral`, `positive` and `urgency` and draw the same; `info`, `danger` and `highlight` are the status
   * colors, for a label that is none of those.
   */
  variant?:
    | "neutral"
    | "accent"
    | "solid"
    | "outline"
    | "sale"
    | "urgency"
    | "positive"
    | "default"
    | "success"
    | "warning"
    | "info"
    | "danger"
    | "highlight"
    | undefined;
};

/** A status label on an option, in the badge's box and type: “New”, “Best seller”, “Save $45”, “Sold out”. */
export function VariantSelectLabel({ variant = "neutral", className, ...props }: VariantSelectLabelProps) {
  return <span data-slot="variant-select-label" part="variant-select-label" data-variant={variant} className={className} {...props} />;
}

/* ---------------------------------------------------------------------------------------------
 * VariantSelectNative: the platform <select>, styled to match. Use it where the OS picker is the
 * better experience (long size lists on phones) or where options are plain text.
 * ------------------------------------------------------------------------------------------- */

export type VariantSelectNativeProps = Omit<ComponentProps<"select">, "size"> & {
  /**
   * The height, on the control map shared with `VariantSelectTrigger`: `xs` 36px (compact matrix),
   * `sm` 44px, `md` 48px (default).
   */
  size?: "xs" | "sm" | "md" | undefined;
};

export function VariantSelectNative({ size = "md", id: ownId, disabled, className, style, ...props }: VariantSelectNativeProps) {
  const field = useContext(VariantSelectFieldContext);
  const ancestorDisabled = useContext(VariantSelectDisabledContext);
  const card = useContext(CardContext);
  const registerControl = field?.registerControl;

  useEffect(() => {
    if (!registerControl || !ownId) return;
    return registerControl(ownId);
  }, [registerControl, ownId]);

  const resolvedId = ownId ?? field?.defaultControlId;
  const isDisabled = Boolean(disabled || ancestorDisabled || card?.disabled);

  return (
    <CommerceScope as="span">
      <span
        data-slot="variant-select-native"
        part="variant-select-native"
        data-size={size}
        className={className}
        style={style}
      >
        <select
          data-slot="variant-select-native-control"
          part="variant-select-native-control"
          id={resolvedId}
          disabled={isDisabled}
          {...props}
        />
        <span data-slot="variant-select-native-arrow" part="variant-select-native-arrow" aria-hidden="true">
          <Chevron />
        </span>
      </span>
    </CommerceScope>
  );
}

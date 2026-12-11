"use client";

import { Radio } from "@base-ui/react/radio";
import { createContext, isValidElement, useCallback, useContext, useEffect, useMemo, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { useChangeCount } from "./_lib/changes";
import { ChoiceGroup, useChoice, type ChoiceGroupProps } from "./_lib/choice";
import { CheckIcon } from "./_lib/icons";
import { createLabelScope } from "./_lib/labels";
import { CommerceScope } from "./_lib/scope";
import "./variant-swatch.css";

/* ---------------------------------------------------------------------------------------------
 * VariantSwatch: one variant from options laid out in the open (color dots, size boxes, image
 * thumbnails, flavor cards, chips). Base UI RadioGroup underneath, so the form receives
 * `name=value`, the arrow keys move and choose, and a sold-out option is shown but never chosen.
 * ------------------------------------------------------------------------------------------- */

export type VariantSwatchVariant = "color" | "text" | "outline" | "image" | "card" | "chip";

type SwatchContextValue = {
  variant: VariantSwatchVariant;
  /** Each option's name by value, for VariantSwatchValue. */
  names: ReadonlyMap<string, string>;
  /** The names the group read from its own children while rendering; an option found there registers nothing. */
  ownNames: ReadonlyMap<string, string>;
  registerItem: (value: string, name: string) => () => void;
};

/** The group's label names it; its description describes it. */
const SwatchLabels = createLabelScope("VariantSwatch", ["VariantSwatchLabel"]);
const SwatchContext = createContext<SwatchContextValue | null>(null);

function useSwatch(part: string) {
  const context = useContext(SwatchContext);
  if (!context) throw new Error(`<${part}> must be inside <VariantSwatch>.`);
  return context;
}

export type VariantSwatchProps = Omit<ChoiceGroupProps, "labels"> & {
  /**
   * How every option in the group looks: `color` dots, `text` boxes that fill when chosen, `outline` boxes whose
   * border thickens when chosen, `image` thumbnails, `card` or `chip` fills.
   */
  variant?: VariantSwatchVariant | undefined;
  /**
   * Boxes and thumbnails take the height every control takes at that size (xs 32, sm 44, md 48, lg 56); a dot is a
   * mark and steps 24, 28, 32, 36. Type stays; cards and chips keep one size.
   */
  size?: "xs" | "sm" | "md" | "lg" | undefined;
  /** `text` and `outline` options: `box` (control corners, the default) or `pill` (fully rounded). */
  shape?: "box" | "pill" | undefined;
};

/** An option's name: its `label`, or its text when its child is plain text. */
function itemName(label: string | undefined, children: ReactNode): string | undefined {
  return label ?? (typeof children === "string" || typeof children === "number" ? String(children) : undefined);
}

/** The names of the options written in the group's own children, by value. */
function collectNames(node: ReactNode, names: Map<string, string>) {
  if (Array.isArray(node)) {
    for (const child of node) collectNames(child, names);
    return;
  }
  if (!isValidElement<{ value?: unknown; label?: string | undefined; children?: ReactNode }>(node)) return;
  if (node.type === VariantSwatchItem) {
    const name = itemName(node.props.label, node.props.children);
    if (typeof node.props.value === "string" && name !== undefined) names.set(node.props.value, name);
    return;
  }
  collectNames(node.props.children, names);
}

/** The group: a radio group whose name comes from `VariantSwatchLabel` when there is one. */
export function VariantSwatch({ variant = "text", size = "sm", shape = "box", ...props }: VariantSwatchProps) {
  const labels = SwatchLabels.useScope();
  // The group reads its options' names from its children as it renders, so the chosen option's name is in the first
  // paint and in server-rendered HTML. An option the group cannot see there (inside a component of the host's own)
  // registers its name once it has mounted.
  const ownNames = useMemo(() => {
    const found = new Map<string, string>();
    collectNames(props.children, found);
    return found;
  }, [props.children]);
  const [registered, setRegistered] = useState(() => new Map<string, string>());
  const registerItem = useCallback((itemValue: string, name: string) => {
    setRegistered((map) => new Map(map).set(itemValue, name));
    return () =>
      setRegistered((map) => {
        const next = new Map(map);
        next.delete(itemValue);
        return next;
      });
  }, []);
  const names = useMemo(() => (registered.size ? new Map([...ownNames, ...registered]) : ownNames), [ownNames, registered]);
  const context = useMemo(() => ({ variant, names, ownNames, registerItem }), [variant, names, ownNames, registerItem]);
  return (
    <CommerceScope>
      <SwatchLabels.Provider value={labels}>
        <SwatchContext.Provider value={context}>
          <ChoiceGroup data-slot="variant-swatch" part="variant-swatch" data-variant={variant} data-size={size} data-shape={shape} labels={labels} {...props} />
        </SwatchContext.Provider>
      </SwatchLabels.Provider>
    </CommerceScope>
  );
}

/** The chosen value inside a VariantSwatch. */
function useChosen(): string | null {
  return useChoice()?.value ?? null;
}

/** The group's visible name (“Color”), which also names it for assistive tech. */
export function VariantSwatchLabel({ className, id, ...props }: ComponentProps<"div">) {
  const labelId = SwatchLabels.usePart("name", "VariantSwatchLabel", id);
  return <div data-slot="variant-swatch-label" part="variant-swatch-label" id={labelId} className={className} {...props} />;
}

export type VariantSwatchValueProps = Omit<ComponentProps<"span">, "children"> & {
  /** Render the chosen value; omit to show the chosen option's `label`. */
  children?: ReactNode | ((value: string | null) => ReactNode) | undefined;
};

/**
 * The chosen option's name beside the label: “Color: **Red**”. Hidden from assistive tech, which
 * already announces the checked option, so the group's name stays “Color”. It shows a name or nothing,
 * never the raw form value.
 */
export function VariantSwatchValue({ className, children, ...props }: VariantSwatchValueProps) {
  const { names } = useSwatch("VariantSwatchValue");
  const value = useChosen();
  const content = typeof children === "function" ? children(value) : (children ?? (value === null ? null : (names.get(value) ?? null)));
  return (
    <span data-slot="variant-swatch-value" part="variant-swatch-value" aria-hidden="true" className={className} {...props}>
      {content}
    </span>
  );
}

export type VariantSwatchListProps = ComponentProps<"div"> & {
  /**
   * Lay the options out in this many equal columns, each box or card filling its cell (a size grid). The columns
   * share the container's width, however narrow: a cell follows its column and never overruns it.
   */
  columns?: number | undefined;
};

type SwatchListContextValue = {
  /** The values of the options the list read from its own children while rendering; an option found there registers nothing. */
  seen: ReadonlySet<string>;
  register: () => () => void;
};

/** Set by a list that lays its options out by their count (cards without `columns`). */
const SwatchListContext = createContext<SwatchListContextValue | null>(null);

/** The values of the options written in a list's own children: empty children count for nothing, a Fragment for what it holds. */
function collectValues(node: ReactNode, values: Set<string>) {
  if (Array.isArray(node)) {
    for (const child of node) collectValues(child, values);
    return;
  }
  if (!isValidElement<{ value?: unknown; children?: ReactNode }>(node)) return;
  if (node.type === VariantSwatchItem) {
    if (typeof node.props.value === "string") values.add(node.props.value);
    return;
  }
  collectValues(node.props.children, values);
}

/** The options' row. It wraps; `card` options form a grid of equal columns. */
export function VariantSwatchList({ columns, className, style, ...props }: VariantSwatchListProps) {
  const { variant } = useSwatch("VariantSwatchList");
  // Cards without `columns` are laid out by how many there are. The list counts the options written in its children
  // as it renders, so the count is in the first paint and in server-rendered HTML; an option it cannot see there
  // (inside a component of the host's own) is counted once it has mounted.
  const counted = variant === "card" && !columns;
  const seen = useMemo(() => {
    const found = new Set<string>();
    if (counted) collectValues(props.children, found);
    return found;
  }, [counted, props.children]);
  const [unseen, setUnseen] = useState(0);
  const register = useCallback(() => {
    setUnseen((n) => n + 1);
    return () => setUnseen((n) => n - 1);
  }, []);
  const list = useMemo(() => (counted ? { seen, register } : null), [counted, seen, register]);
  const count = seen.size + unseen;
  const knobs = columns
    ? { "--_cui-variant-swatch-columns": columns }
    : variant === "card"
      ? { "--_cui-variant-swatch-count": Math.max(count, 1), "--_cui-variant-swatch-fallback": count % 2 ? 1 : 2 }
      : undefined;
  return (
    <SwatchListContext.Provider value={list}>
      <div
        data-slot="variant-swatch-list" part="variant-swatch-list"
        data-variant={variant}
        data-columns={columns ?? undefined}
        className={className}
        style={knobs ? ({ ...style, ...knobs } as CSSProperties) : style}
        {...props}
      />
    </SwatchListContext.Provider>
  );
}

export type VariantSwatchItemProps = Omit<ComponentProps<typeof Radio.Root>, "value" | "children"> & {
  /** What the form submits. */
  value: string;
  /**
   * The option's name. Required for `color` and `image`, whose look has no text; it names the radio and
   * shows in `VariantSwatchValue`. Text, outline, card and chip options default to their text when it is plain text.
   */
  label?: string | undefined;
  /** The option's color: the dot of a `color`, `card` or `chip` option, and the fill of a chosen card or chip. Any CSS color. */
  color?: string | undefined;
  /**
   * A pale color: dark text and checks on the color. It also draws the dot's edge in browsers that cannot work out
   * from the color itself whether the dot needs one.
   */
  light?: boolean | undefined;
  /** Sold out: shown crossed out or struck through, announced as unavailable, never chosen. */
  disabled?: boolean | undefined;
  /** The text of a `text`, `outline`, `card` or `chip` option, or the image of an `image` option. */
  children?: ReactNode;
};


/** One option: a radio whose look follows the group's `variant`. */
export function VariantSwatchItem({ value, label, color, light, disabled, className, style, children, ...props }: VariantSwatchItemProps) {
  const { variant, ownNames, registerItem } = useSwatch("VariantSwatchItem");
  const name = itemName(label, children);
  const known = name === undefined || ownNames.get(value) === name;
  useEffect(() => (known || name === undefined ? undefined : registerItem(value, name)), [registerItem, value, name, known]);
  const list = useContext(SwatchListContext);
  const uncounted = list ? !list.seen.has(value) : false;
  const registerInList = list?.register;
  useEffect(() => (uncounted && registerInList ? registerInList() : undefined), [uncounted, registerInList]);
  const indicator = (
    <Radio.Indicator data-slot="variant-swatch-indicator" part="variant-swatch-indicator" keepMounted>
      <CheckIcon weight={2.5} data-slot="variant-swatch-check" part="variant-swatch-check" />
    </Radio.Indicator>
  );
  let content: ReactNode;
  if (variant === "color") content = indicator;
  else if (variant === "text" || variant === "outline") content = <span data-slot="variant-swatch-text" part="variant-swatch-text">{children}</span>;
  else if (variant === "image") content = <span data-slot="variant-swatch-media" part="variant-swatch-media">{children}</span>;
  else
    content = (
      <span data-slot="variant-swatch-surface" part="variant-swatch-surface">
        <span data-slot="variant-swatch-fill" part="variant-swatch-fill" aria-hidden="true" />
        <span data-slot="variant-swatch-dot" part="variant-swatch-dot" aria-hidden="true">
          {indicator}
        </span>
        <span data-slot="variant-swatch-name" part="variant-swatch-name">{children}</span>
      </span>
    );
  return (
    <Radio.Root
      data-slot="variant-swatch-item" part="variant-swatch-item"
      data-variant={variant}
      data-light={light ? "" : undefined}
      value={value}
      disabled={disabled}
      aria-label={variant === "color" || variant === "image" ? name : label}
      className={className}
      style={color ? ({ ...style, "--_cui-variant-swatch-color": color } as CSSProperties) : style}
      {...props}
    >
      {content}
    </Radio.Root>
  );
}

export type VariantSwatchDescriptionProps = Omit<ComponentProps<"div">, "children"> & {
  /** What to say about the chosen option: a node, or a function of the chosen value. */
  children?: ReactNode | ((value: string | null) => ReactNode) | undefined;
};

/**
 * A line about the chosen option (“Bright notes of orange and lemon”). It describes the group, and its
 * text fades in when the choice changes, never on first render.
 */
export function VariantSwatchDescription({ className, children, id, ...props }: VariantSwatchDescriptionProps) {
  const { variant } = useSwatch("VariantSwatchDescription");
  const value = useChosen();
  const descriptionId = SwatchLabels.usePart("description", "VariantSwatchDescription", id);
  const content = typeof children === "function" ? children(value) : children;
  const changes = useChangeCount(value);
  if (content == null || content === false) return null;
  return (
    <div
      data-slot="variant-swatch-description" part="variant-swatch-description"
      data-variant={variant}
      id={descriptionId}
      className={className}
      {...props}
    >
      <span key={changes} data-slot="variant-swatch-description-text" part="variant-swatch-description-text" data-entering={changes ? "" : undefined}>
        {content}
      </span>
    </div>
  );
}

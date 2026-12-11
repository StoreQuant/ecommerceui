"use client";

import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { useOnChange } from "../primitives/_lib/changes";
import { CheckIcon, InfoIcon, LockIcon } from "../primitives/_lib/icons";
import { motionAllowed, motionMs, popIn } from "../primitives/_lib/motion";
import { CommerceScope } from "../primitives/_lib/scope";
import { useControllableState } from "../primitives/_lib/utils";
import { CompareAtText } from "../primitives/_lib/compare-at";
import "./gift.css";

/* ---------------------------------------------------------------------------------------------
 * Gift: rewards a shopper has earned or can earn. Eligibility, thresholds and copy belong to the
 * caller: a gift only knows whether it is unlocked. Three looks share the parts:
 *   tile  an artwork well with a lock or check, title and status underneath (the default)
 *   card  a dashed card with a FREE badge; a locked card hides its art behind a lock and a hint
 *   list  one row per reward: check or lock, thumbnail, name, then value and badge or a hint
 * A gift with no `unlocked` is simply there: it draws no lock or check.
 * Inside a GiftChoice the gifts become checkboxes: the shopper picks among unlocked gifts, a
 * locked gift can never be chosen, and a gift that locks again is dropped from the choice.
 * ------------------------------------------------------------------------------------------- */

type GiftVariant = "tile" | "card" | "list";

const ListContext = createContext<{ variant: GiftVariant }>({ variant: "tile" });

export type GiftListProps = ComponentProps<"ul"> & {
  variant?: GiftVariant | undefined;
  /** Artwork shape in the `card` look: `landscape` is 3:2, `square` 1:1. On tiles, `square` makes each well as tall as it is wide. */
  media?: "square" | "landscape" | undefined;
  /** Tiles only: `sm` sets the title, the status and a `GiftMore` label at 11px, for a strip of small tiles. */
  size?: "sm" | "md" | undefined;
  /** Tiles only: a CSS width every tile takes (sets --cui-gift-tile-width), instead of sharing the row. */
  tileWidth?: string | undefined;
  /** Explicit max grid columns (sets --cui-gift-columns; default preserves existing 4). */
  columns?: 1 | 2 | 3 | 4 | undefined;
  /**
   * `outline` (the default) draws each gift on the page ground, a card in a dashed frame. `solid` fills every
   * well, card and row with --ec-surface and draws the frame solid.
   */
  surface?: "outline" | "solid" | undefined;
  /** In the `list` look: each gift a framed row of its own, apart from the next, instead of one divided list. */
  separated?: boolean | undefined;
  /**
   * Tiles: `false` for a list whose gifts never lock, so the tiles keep no empty row for a status line that will
   * never come. By default a list that draws a lock state keeps that row on every tile, so a status that comes and
   * goes as the order changes moves nothing below it.
   */
  locks?: boolean | undefined;
};

/** The list of gifts. Tiles and cards form a grid (columns follow --cui-gift-columns); list rows stack. */
export function GiftList({
  variant = "tile",
  media = "landscape",
  size,
  tileWidth,
  columns,
  surface = "outline",
  separated = false,
  locks = true,
  className,
  style,
  ...props
}: GiftListProps) {
  const tile = variant === "tile";
  const vars = {
    ...(columns !== undefined ? { "--cui-gift-columns": columns } : null),
    ...(tile && tileWidth !== undefined ? { "--cui-gift-tile-width": tileWidth } : null),
  };
  return (
    <CommerceScope>
      <ListContext.Provider value={{ variant }}>
        <ul
          data-slot="gift-list" part="gift-list"
          data-variant={variant}
          data-media={variant === "card" ? media : tile && media === "square" ? media : undefined}
          data-size={tile && size === "sm" ? size : undefined}
          data-tiles={tile && tileWidth !== undefined ? "fixed" : undefined}
          data-columns={columns}
          data-surface={surface === "solid" ? "solid" : undefined}
          data-separated={(variant === "list" && separated) || undefined}
          data-locks={locks ? undefined : "false"}
          className={className}
          style={Object.keys(vars).length > 0 ? ({ ...vars, ...style } as CSSProperties) : style}
          {...props}
        />
      </ListContext.Provider>
    </CommerceScope>
  );
}

/** A bordered panel around a `list` of gifts, with an optional header on top. */
export function GiftPanel({ className, ...props }: ComponentProps<"div">) {
  return (
    <CommerceScope>
      <div data-slot="gift-panel" part="gift-panel" className={className} {...props} />
    </CommerceScope>
  );
}

export type GiftPanelHeaderProps = ComponentProps<"div"> & { icon?: ReactNode | undefined };

/** A promotional line over the panel: “Buy more, save more”. */
export function GiftPanelHeader({ icon, className, children, ...props }: GiftPanelHeaderProps) {
  return (
    <div data-slot="gift-panel-header" part="gift-panel-header" className={className} {...props}>
      {icon ? (
        <span data-slot="gift-panel-header-icon" part="gift-panel-header-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </div>
  );
}

/* ---- Choice --------------------------------------------------------------------------------- */

type ChoiceContextValue = {
  name: string | undefined;
  chosen: readonly string[];
  full: boolean;
  release: (value: string) => void;
  restore: (reset: Event) => void;
};

const ChoiceContext = createContext<ChoiceContextValue | null>(null);

export type GiftChoiceProps = Omit<ComponentProps<typeof CheckboxGroup>, "value" | "defaultValue" | "onValueChange"> & {
  /** Each chosen gift submits its `value` under this name. */
  name?: string | undefined;
  value?: string[] | undefined;
  /** The gifts chosen at first. A form reset returns the choice to them. */
  defaultValue?: string[] | undefined;
  onValueChange?: ((value: string[]) => void) | undefined;
  /**
   * How many gifts the shopper may choose. With 1, choosing another gift replaces the choice; above
   * 1, the remaining gifts are disabled once the limit is reached. Default: no limit.
   */
  max?: number | undefined;
};

/**
 * Lets the shopper choose among unlocked gifts. Wrap a GiftList and give each Gift a `value`.
 * A locked gift is disabled and never submitted, and a chosen gift that locks again (the shopper
 * removed a bag) is dropped from the value at once. When its form resets, the choice returns to what it was at first
 * (a controlled one is asked for it through `onValueChange`), so the gifts shown are always the gifts submitted.
 * Name the group with `aria-label`.
 */
export function GiftChoice({ name, value, defaultValue = [], onValueChange, max, className, ...props }: GiftChoiceProps) {
  const [chosen, setChosen] = useControllableState<string[]>({ value, defaultValue, onChange: onValueChange });
  const latest = useRef(chosen);
  latest.current = chosen;
  // Several chosen gifts can lock in one render, and each asks to leave before the next render: the ref takes every
  // release as it comes, so the second one drops its gift from what the first left, never from the stale choice.
  const release = useCallback(
    (gift: string) => {
      if (!latest.current.includes(gift)) return;
      const next = latest.current.filter((entry) => entry !== gift);
      latest.current = next;
      setChosen(next);
    },
    [setChosen],
  );
  // A form reset puts every hidden input back to its first state without telling React. Each gift hears the reset of
  // its own form and asks for the first choice back; the reset is acted on once, however many gifts heard it.
  const first = useRef(chosen);
  const heard = useRef<Event | null>(null);
  const restore = useCallback(
    (reset: Event) => {
      if (heard.current === reset) return;
      heard.current = reset;
      const back = first.current;
      const now = latest.current;
      if (back.length !== now.length || back.some((gift) => !now.includes(gift))) setChosen(back);
    },
    [setChosen],
  );
  const limit = max ?? Number.POSITIVE_INFINITY;
  return (
    <CommerceScope>
      <ChoiceContext.Provider value={{ name, chosen, full: limit > 1 && chosen.length >= limit, release, restore }}>
        <CheckboxGroup
          data-slot="gift-choice" part="gift-choice"
          value={chosen}
          onValueChange={(next) => {
            if (next.length <= limit) setChosen(next);
            else if (limit === 1) setChosen(next.filter((entry) => !latest.current.includes(entry)).slice(-1));
          }}
          className={className}
          {...props}
        />
      </ChoiceContext.Provider>
    </CommerceScope>
  );
}

/* ---- Gift ----------------------------------------------------------------------------------- */

const GiftContext = createContext<{ unlocked: boolean; stateless: boolean; revealDelay: number; choosable: boolean; chosen: boolean }>({
  unlocked: false,
  stateless: false,
  revealDelay: 0,
  choosable: false,
  chosen: false,
});

export type GiftProps = Omit<useRender.ComponentProps<"button">, "value"> & {
  /** Whether the shopper has earned the gift. Leave it out for a gift that has no locked state: it draws no lock or check. */
  unlocked?: boolean | undefined;
  /** Position in a staggered reveal when several gifts unlock at once. */
  revealDelay?: number | undefined;
  /** Inside a GiftChoice: what the form submits when this gift is chosen. */
  value?: string | undefined;
  /**
   * A gift the shopper cannot act on right now: it dims, a button no longer opens, and in a GiftChoice it can be
   * neither ticked nor submitted. A chosen gift keeps its tick, as a disabled checkbox does; lock a gift
   * (`unlocked={false}`) to take it out of the choice.
   */
  disabled?: boolean | undefined;
};

/**
 * One reward. Renders its own list item around a button that usually opens its details; pass
 * `render={<div />}` for a gift that only shows, or a `value` inside a GiftChoice to make it a
 * checkbox the shopper can tick.
 */
export function Gift({ unlocked: unlockedProp, revealDelay = 0, value, disabled = false, className, render, type = "button", ...props }: GiftProps) {
  const unlocked = unlockedProp ?? true;
  const { variant } = useContext(ListContext);
  const choice = useContext(ChoiceContext);
  const choosable = !!choice && value !== undefined;
  const chosen = choosable && choice.chosen.includes(value);
  const shared = {
    "data-slot": "gift", part: "gift",
    "data-variant": variant,
    "data-unlocked": unlocked ? "" : undefined,
    className,
  };
  // A button is disabled by the browser; any other element (`render`) says so to assistive technology instead.
  // Both carry `data-disabled`, the one attribute the styles read, as a checkbox in a choice does.
  const off = disabled || props["aria-disabled"] === true || props["aria-disabled"] === "true";
  const closed = off ? { "data-disabled": "", ...(render ? { "aria-disabled": true } : { disabled }) } : {};
  return (
    <CommerceScope>
      <li data-slot="gift-item" part="gift-item">
        <GiftContext.Provider value={{ unlocked, stateless: unlockedProp === undefined && !choosable, revealDelay, choosable, chosen }}>
          {choosable ? (
            <GiftCheckbox value={value} unlocked={unlocked} disabled={off} shared={shared} props={props} />
          ) : (
            <GiftElement
              render={render}
              props={mergeProps<"button">({ ...shared, ...closed } as object, render ? props : { type, ...props })}
            />
          )}
        </GiftContext.Provider>
      </li>
    </CommerceScope>
  );
}

function GiftElement({ render, props }: { render: GiftProps["render"]; props: object }) {
  return useRender({ defaultTagName: "button", render, props: props as Record<string, unknown> });
}

function GiftCheckbox({
  value,
  unlocked,
  disabled,
  shared,
  props,
}: {
  value: string;
  unlocked: boolean;
  disabled: boolean;
  shared: object;
  props: object;
}) {
  const choice = useContext(ChoiceContext)!;
  const chosen = choice.chosen.includes(value);
  const { release, restore } = choice;
  // A gift that locks while chosen leaves the choice, so it is never submitted for free.
  useEffect(() => {
    if (!unlocked && chosen) release(value);
  }, [unlocked, chosen, release, value]);
  // The form submits the hidden input, and a form reset returns it to its first state on its own: the choice goes
  // back with it, and once the browser has reset the input, the input takes what the gift shows. The listener is on
  // the root node, so it keeps hearing whichever form the input belongs to.
  const input = useRef<HTMLInputElement>(null);
  const shown = useRef(chosen);
  shown.current = chosen;
  useEffect(() => {
    const node = input.current;
    if (!node) return;
    const root = node.getRootNode();
    let settle: ReturnType<typeof setTimeout> | undefined;
    const reset = (event: Event) => {
      if (event.target !== node.form) return;
      restore(event);
      clearTimeout(settle);
      // The event comes before the browser's own reset, so this waits for it.
      settle = setTimeout(() => {
        node.checked = shown.current;
      });
    };
    root.addEventListener("reset", reset);
    return () => {
      clearTimeout(settle);
      root.removeEventListener("reset", reset);
    };
  }, [restore]);
  return (
    <Checkbox.Root
      {...(props as ComponentProps<typeof Checkbox.Root>)}
      {...shared}
      inputRef={input}
      value={value}
      name={choice.name}
      disabled={disabled || !unlocked || (choice.full && !chosen)}
    />
  );
}

/* ---- Content parts -------------------------------------------------------------------------- */

/** The artwork well with a lock or check. Only the artwork moves when the gift unlocks. */
export function GiftMedia({ className, children, ...props }: ComponentProps<"span">) {
  const { unlocked, stateless, revealDelay, choosable, chosen } = useContext(GiftContext);
  const art = useRef<HTMLSpanElement>(null);
  useOnChange(unlocked, (was, now) => {
    const node = art.current;
    if (was || !now || !node || !motionAllowed(node)) return;
    const animation = popIn(node, { delay: revealDelay * motionMs(node, "stagger") });
    return () => animation.cancel();
  });
  const state = !unlocked ? "locked" : choosable && !chosen ? "open" : "included";
  return (
    <span data-slot="gift-media" part="gift-media" aria-hidden="true" className={className} {...props}>
      <span data-slot="gift-art" part="gift-art" ref={art}>
        {children}
      </span>
      {stateless ? null : (
        <span data-slot="gift-state" part="gift-state" data-state={state}>
          {state === "locked" ? <LockIcon /> : state === "included" ? <CheckIcon /> : null}
        </span>
      )}
    </span>
  );
}

/**
 * In a `list` row: the host's own glyph at the row's start, such as a gift icon, where a gift with no `unlocked`
 * draws no check. Decorative; it takes the text color, so color it with a class. Other looks do not draw it.
 */
export function GiftMarker({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="gift-marker" part="gift-marker" aria-hidden="true" className={className} {...props} />;
}

/**
 * In a `list` row: a column for the `GiftTitle` with a `GiftStatus` line under it, in place of the title alone.
 * The status reads as a second line of text there, on a locked gift and an unlocked one alike.
 */
export function GiftContent({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="gift-content" part="gift-content" className={className} {...props} />;
}

export function GiftTitle({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="gift-title" part="gift-title" className={className} {...props} />;
}

/** "Included", "3+ bags · subscribe" and the like. In a card or list it is the hint on a locked gift. */
export function GiftStatus({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="gift-status" part="gift-status" className={className} {...props} />;
}

export type GiftBadgeProps = ComponentProps<"span"> & {
  /** The gift's usual price, struck through beside the badge and announced as the original price. */
  compare?: ReactNode | undefined;
  /** Announced before `compare`. Default “Original price”. */
  compareLabel?: string | undefined;
  /** In a card: across the top edge, the bottom edge, or a full-width band over the art. */
  position?: "top" | "bottom" | "full" | undefined;
  /**
   * Fill role: `sale` (default, unchanged), `solid` (foreground/background), or `accent` (brand hue). In a `list`
   * row, `plain` draws the label as text in the savings color, with no fill.
   */
  variant?: "sale" | "solid" | "accent" | "plain" | undefined;
  /** Whether `compare` renders before (`start`, default "$34.95 FREE") or after (`end`, "FREE $34.95") children. */
  comparePosition?: "start" | "end" | undefined;
};

/**
 * What the gift costs the shopper: its usual price struck through and “Free”. By default the struck-through price
 * precedes the label (`comparePosition="start"`); set `comparePosition="end"` to lead with the label (“FREE $34.95”).
 */
export function GiftBadge({
  compare,
  compareLabel,
  position = "full",
  variant = "sale",
  comparePosition = "start",
  className,
  children,
  ...props
}: GiftBadgeProps) {
  const compareNode =
    compare != null ? (
      <span data-slot="gift-badge-compare" part="gift-badge-compare">
        <CompareAtText label={compareLabel}>{compare}</CompareAtText>
      </span>
    ) : null;
  const labelNode = (
    <span data-slot="gift-badge-label" part="gift-badge-label">
      {children}
    </span>
  );
  return (
    <span
      data-slot="gift-badge" part="gift-badge"
      data-position={position}
      data-variant={variant}
      className={className}
      {...props}
    >
      {comparePosition === "end" ? (
        <>
          {labelNode}
          {compareNode}
        </>
      ) : (
        <>
          {compareNode}
          {labelNode}
        </>
      )}
    </span>
  );
}

export type GiftMoreProps = ComponentProps<"button"> & {
  /** Drawn in the well in place of artwork, such as a gift icon. Decorative. */
  icon?: ReactNode | undefined;
  /**
   * Among tiles: the label takes every row under the well, so a label longer than the gifts' titles does not make
   * their shared title row taller.
   */
  spanRows?: boolean | undefined;
};

/**
 * A last tile that opens more gifts, such as next month's: give it to a `DialogTrigger` as its `render`. Its words
 * name what opens, so it is announced as a button with that name.
 */
export function GiftMore({ icon, spanRows, type = "button", className, children, ...props }: GiftMoreProps) {
  const { variant } = useContext(ListContext);
  return (
    <CommerceScope>
      <li data-slot="gift-item" part="gift-item">
        <button type={type} data-slot="gift-more" part="gift-more" data-variant={variant} data-span-rows={spanRows || undefined} className={className} {...props}>
          <span data-slot="gift-more-media" part="gift-more-media" aria-hidden="true">
            {icon}
          </span>
          <span data-slot="gift-more-label" part="gift-more-label">
            {children}
          </span>
        </button>
      </li>
    </CommerceScope>
  );
}

/** An info glyph in the corner of a card's or a tile's well, saying the gift opens details. Decorative. */
export function GiftInfo({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="gift-info" part="gift-info" aria-hidden="true" className={className} {...props}>
      <InfoIcon weight={1.2} />
    </span>
  );
}

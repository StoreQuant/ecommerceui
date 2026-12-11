"use client";

import { Checkbox } from "@base-ui/react/checkbox";
import { Radio } from "@base-ui/react/radio";
import { Switch } from "@base-ui/react/switch";
import { Children, isValidElement, useContext, useEffect, useMemo, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { CARD_INTERACTIVE_SELECTOR as INTERACTIVE, CardContext, CardLabels, useCard, type CardContextValue } from "../primitives/_lib/card-context";
import { ChoiceGroup, useChoice, type ChoiceGroupProps } from "../primitives/_lib/choice";
import { CommerceScope } from "../primitives/_lib/scope";
import "./selector.css";
import { CheckIcon } from "../primitives/_lib/icons";
import { createLabelScope } from "../primitives/_lib/labels";
import { cn, useControllableState } from "../primitives/_lib/utils";
import { Badge, type BadgeProps } from "../primitives/badge";
import { SwitchThumb } from "../primitives/switch";
import { toneStyle, type CommerceStyle } from "../primitives/tokens";

const GroupLabels = createLabelScope("SelectorGroup", ["SelectorGroupHeading"]);

const MEDIA_RATIOS: Record<string, string> = {
  square: "1 / 1",
  video: "16 / 9",
  landscape: "4 / 3",
  auto: "auto",
};

type RevealPhase = "closed" | "entering" | "open" | "closing";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function SelectorCardReveal({
  part,
  reveal,
  variant,
  children,
}: {
  part: string;
  reveal: "selected" | undefined;
  variant?: SelectorCardStripProps["variant"] | undefined;
  children: ReactNode;
}) {
  const card = useContext(CardContext);
  if (reveal !== "selected") return <>{children}</>;
  if (!card) throw new Error(`<${part}> with reveal="selected" must be inside <SelectorCard> or <CheckboxCard>.`);
  return (
    <SelectorCardRevealTransition part={part} variant={variant} open={card.checked}>
      {children}
    </SelectorCardRevealTransition>
  );
}

function SelectorCardRevealTransition({
  part,
  variant,
  open,
  children,
}: {
  part: string;
  variant?: SelectorCardStripProps["variant"] | undefined;
  open: boolean;
  children: ReactNode;
}) {
  // Start settled on mount/SSR so settled states never animate on initial render.
  const [phase, setPhase] = useState<RevealPhase>(open ? "open" : "closed");
  const [settling, setSettling] = useState(false);
  const prevOpen = useRef(open);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prevOpen.current === open) return;
    prevOpen.current = open;
    if (prefersReducedMotion()) {
      setSettling(false);
      setPhase(open ? "open" : "closed");
      return;
    }
    if (open) {
      setSettling(true);
      setPhase((current) => (current === "closing" ? "open" : "entering"));
    } else {
      setSettling(true);
      setPhase((current) => (current === "closed" ? "closed" : "closing"));
    }
  }, [open]);

  useEffect(() => {
    if (phase !== "entering") return;
    if (ref.current) void ref.current.offsetHeight;
    const frame = requestAnimationFrame(() => {
      setPhase("open");
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    if (phase === "closing") {
      const timer = setTimeout(() => {
        setSettling(false);
        setPhase("closed");
      }, 260);
      return () => clearTimeout(timer);
    }
    if (phase === "open" && settling) {
      const timer = setTimeout(() => setSettling(false), 260);
      return () => clearTimeout(timer);
    }
  }, [phase, settling]);

  if (phase === "closed") return null;

  const inactive = phase === "closing" || phase === "entering";

  return (
    <div
      ref={ref}
      data-slot="selector-card-reveal"
      part="selector-card-reveal"
      data-part={part}
      data-variant={variant}
      data-reveal={phase}
      data-settling={settling || undefined}
      aria-hidden={phase === "closing" || undefined}
      inert={inactive || undefined}
      onTransitionEnd={(event) => {
        if (event.target !== ref.current || event.propertyName !== "grid-template-rows") return;
        setSettling(false);
        if (phase === "closing") setPhase("closed");
      }}
    >
      <div data-slot="selector-card-reveal-inner" part="selector-card-reveal-inner">
        {children}
      </div>
    </div>
  );
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M3.5 8h9" />
    </svg>
  );
}

/* ---------------------------------------------------------------------------------------------
 * SelectorGroup: one choice among cards (a native radio group underneath).
 * ------------------------------------------------------------------------------------------- */

export type SelectorGroupProps = Omit<ChoiceGroupProps, "labels"> & {
  /**
   * `joined` merges the cards into one bordered list, or one bordered grid when `columns` is above 1. `segmented`
   * is a pill track with one lane per card, the chosen card its thumb: for two or three short options.
   */
  layout?: "list" | "grid" | "joined" | "segmented";
  /**
   * Grid: this many columns (default 2) while each is at least `--cui-selector-column-min-width` wide; in a
   * narrower container a list, and four columns become two first, so no card is left alone on a row. `column`
   * cards in a grid share their rows, so titles, photos and prices line up across a row whichever of them wraps
   * (not where a card carries a header: each card keeps its own height there). Joined: exactly this many columns
   * (default 1, a list).
   */
  columns?: 1 | 2 | 3 | 4 | undefined;
  /** Cross-axis alignment of cards in a grid row (e.g. `end` when one card carries a featured header). */
  align?: "start" | "center" | "end" | "stretch" | undefined;
  /** Inter-card gap step; maps to --cui-group-gap (zero new --ec-* tokens). */
  spacing?: "none" | "xs" | "sm" | "md" | "lg" | undefined;
  /** Grid: `false` keeps `columns` at every width instead of becoming a list in a narrow container, for short tiles that fit three or four across a phone. */
  collapse?: boolean | undefined;
  /** Segmented: the track's height and title step. `sm` is compact, `lg` is 44px tall with body-size titles. */
  size?: "sm" | "md" | "lg" | undefined;
  /** `inverse` sits the cards on a dark band: they take the kit's on-dark scope (`onDarkRoles`), and a brand's chosen text, option fill and control track are cleared. */
  tone?: "default" | "inverse" | undefined;
  /**
   * The chosen card's look in this group, apart from the page's `roles.selected`: `tint` (default) is the brand's
   * chosen fill and ring; `plain` keeps the resting fill and draws the chosen edge at the card's border width; `ring`
   * keeps the resting fill and draws the chosen ring in the ink.
   */
  selectedLook?: "tint" | "plain" | "ring" | undefined;
  /**
   * `center` sets each card's parts in the middle of the card when it is taller than they are: a fixed tile height
   * (`--cui-selector-min-height`) or a row of a grid. Unset, the room goes under them, and grid cards share rows.
   */
  contentAlign?: "center" | undefined;
};

/**
 * A chosen look per group: roles scoped on the group (inline, as `tone` does), so every reader of the chosen fill, ring
 * and text follows. `--ec-selected-fg: initial` keeps a brand's chosen text colour for its own fill off the resting fill.
 */
const SELECTED_LOOKS = {
  plain: {
    "--ec-selected-bg": "var(--ec-option-bg, var(--ec-bg))",
    "--ec-selected-fg": "initial",
    "--ec-selected-width": "var(--cui-selector-border-width)",
  },
  ring: {
    "--ec-selected-bg": "var(--ec-option-bg, var(--ec-bg))",
    "--ec-selected-fg": "initial",
    "--ec-selected-border": "var(--ec-ink)",
    "--ec-selected-border-fg": "var(--ec-bg)",
  },
} satisfies Record<"plain" | "ring", CommerceStyle>;

export function SelectorGroup({
  layout = "list",
  columns,
  align,
  spacing,
  collapse,
  size,
  tone = "default",
  selectedLook = "tint",
  contentAlign,
  style,
  children,
  ...props
}: SelectorGroupProps) {
  const count = columns ?? (layout === "grid" ? 2 : 1);
  const labels = GroupLabels.useScope();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const hasDirectHeading = Children.toArray(children).some((child) => isValidElement(child) && child.type === SelectorGroupHeading);
  const activeLabels = hasDirectHeading || mounted ? labels : undefined;
  return (
    <CommerceScope>
      <GroupLabels.Provider value={labels}>
        <ChoiceGroup
          data-slot="selector-group"
          part="selector-group"
          data-layout={layout}
          data-columns={layout === "segmented" || (layout === "list" && spacing !== "none") ? undefined : count}
          data-align={align}
          data-spacing={spacing}
          data-collapse={layout === "grid" && collapse === false ? "false" : undefined}
          data-size={layout === "segmented" && size && size !== "md" ? size : undefined}
          data-tone={tone === "inverse" ? tone : undefined}
          data-selected-look={selectedLook === "tint" ? undefined : selectedLook}
          data-content-align={contentAlign}
          labels={activeLabels}
          style={
            {
              "--_cui-columns": count,
              ...(selectedLook === "tint" ? undefined : (SELECTED_LOOKS[selectedLook] as CSSProperties)),
              ...toneStyle(tone, style as CSSProperties),
            } as CSSProperties
          }
          {...props}
        >
          {children}
        </ChoiceGroup>
      </GroupLabels.Provider>
    </CommerceScope>
  );
}

/** Accessible heading wired to SelectorGroup's aria-labelledby via internal label scope. */
export type SelectorGroupHeadingProps = ComponentProps<"div"> & {
  align?: "start" | "center" | undefined;
};

export function SelectorGroupHeading({ align = "start", className, id: ownId, ...props }: SelectorGroupHeadingProps) {
  const id = GroupLabels.usePart("name", "SelectorGroupHeading", ownId);
  return (
    <div
      data-slot="selector-group-heading"
      part="selector-group-heading"
      data-align={align}
      className={className}
      {...props}
      id={id}
    />
  );
}

/* ---------------------------------------------------------------------------------------------
 * SelectorCard: a card whose whole surface selects it. Parts render in the order written.
 * ------------------------------------------------------------------------------------------- */

type SelectorCardBaseProps = Omit<ComponentProps<"div">, "onChange" | "defaultChecked" | "defaultValue"> & {
  disabled?: boolean | undefined;
  /** `sm` tightens the padding, for dense grids. */
  size?: "sm" | "md" | undefined;
  /** `column` stacks media above content, as in a product grid. */
  orientation?: "row" | "column";
  /** Cross-axis alignment of the row's parts. */
  align?: "start" | "center" | "end";
  /** Accessible name when the card has no `SelectorCardTitle`. */
  label?: string | undefined;
};
export type SelectorCardProps =
  | (SelectorCardBaseProps & {
      /** Inside a `SelectorGroup`: the value this card selects. */
      type?: "radio";
      value: string;
    })
  | (SelectorCardBaseProps & {
      /** A standalone yes/no card, such as an add-on. */
      type: "checkbox";
      name?: string | undefined;
      value?: string | undefined;
      checked?: boolean | undefined;
      defaultChecked?: boolean | undefined;
      onCheckedChange?: ((checked: boolean) => void) | undefined;
    });

export function SelectorCard(props: SelectorCardProps) {
  const group = useChoice();
  const {
    type = "radio",
    value,
    disabled: ownDisabled,
    size = "md",
    orientation = "row",
    align = "center",
    label,
    className,
    onClick,
    children,
    name,
    checked: checkedProp,
    defaultChecked,
    onCheckedChange,
    ...divProps
  } = props as SelectorCardBaseProps & {
    type?: "radio" | "checkbox";
    value?: string | undefined;
    name?: string | undefined;
    checked?: boolean | undefined;
    defaultChecked?: boolean | undefined;
    onCheckedChange?: ((checked: boolean) => void) | undefined;
  };
  const [boxChecked, setBoxChecked] = useControllableState<boolean>({
    value: checkedProp,
    defaultValue: defaultChecked ?? false,
    onChange: onCheckedChange,
  });
  const checked = type === "radio" ? group !== null && group.value === value : boxChecked;
  const disabled = !!ownDisabled || !!group?.disabled;
  const control = useRef<HTMLElement | null>(null);
  const labels = CardLabels.useScope();
  const context = useMemo<CardContextValue>(
    () => ({ type, value, name, checked, disabled, setChecked: setBoxChecked, label, control }),
    [type, value, name, checked, disabled, setBoxChecked, label],
  );
  return (
    <CommerceScope>
      <CardLabels.Provider value={labels}>
      <CardContext.Provider value={context}>
        <div
          data-slot="selector-card" part="selector-card"
          data-value={value}
          data-size={size}
          data-orientation={orientation}
          data-align={align}
          data-checked={checked || undefined}
          data-disabled={disabled || undefined}
          className={className}
          onClick={(event) => {
            onClick?.(event);
            const target = event.target as Element;
            if (
              disabled ||
              event.defaultPrevented ||
              target.closest(INTERACTIVE) ||
              target.closest("[data-slot=selector-card]") !== event.currentTarget ||
              window.getSelection()?.toString()
            )
              return;
            // A pointer choice is not a keyboard focus: no ring (browsers without the option ignore it).
            control.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
            control.current?.click();
          }}
          {...divProps}
        >
          {children}
        </div>
      </CardContext.Provider>
      </CardLabels.Provider>
    </CommerceScope>
  );
}

export type SelectorCardIndicatorProps = {
  /** How the mark looks; a radio stays a radio and a checkbox a checkbox. `switch` (checkbox cards) is a switch. */
  appearance?: "dot" | "check" | "checkbox" | "switch" | undefined;
  /**
   * The switch's look, as on Switch: `solid` (the default: the track fills when on), `outline` or `plain` (fills, no
   * mark). On a radio or a checkbox, `outline` draws the chosen ring and its dot or check in the mark color on the
   * card's fill instead of a filled mark.
   */
  variant?: "outline" | "solid" | "plain" | undefined;
  /** Optional indicator diameter (`sm` 16px, `md` 18px default, `lg` 20px, `xl` 24px). */
  size?: "sm" | "md" | "lg" | "xl" | undefined;
  /** Independent cross-axis alignment inside a row card (overrides card `align`). */
  align?: "start" | "center" | "end" | undefined;
  /** Hide the mark but keep it focusable and selectable; the card shows focus instead. */
  hidden?: boolean | undefined;
  className?: string | undefined;
};

/** The native control of the card. Every card has exactly one, even when it is hidden. */
export function SelectorCardIndicator({ appearance, variant, size, align, hidden = false, className }: SelectorCardIndicatorProps) {
  const card = useCard("SelectorCardIndicator");
  const labels = CardLabels.useLabels();
  const isSwitch = card.type === "checkbox" && appearance === "switch";
  // A form reset puts a checkbox card's hidden input back to its first state without telling React, so the card would
  // show one thing and the form submit another. The card follows the reset (a controlled one asks its owner through
  // `onCheckedChange`), and once the browser has reset the input, the input takes what the card shows. The listener
  // is on the root node, so it keeps hearing whichever form the input belongs to. A radio card's value is its group's.
  const input = useRef<HTMLInputElement>(null);
  const shown = useRef(card.checked);
  shown.current = card.checked;
  const { type, setChecked } = card;
  useEffect(() => {
    const node = input.current;
    if (type !== "checkbox" || !node) return;
    const root = node.getRootNode();
    let settle: ReturnType<typeof setTimeout> | undefined;
    const reset = (event: Event) => {
      if (event.target !== node.form) return;
      if (node.defaultChecked !== shown.current) setChecked(node.defaultChecked);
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
  }, [type, isSwitch, setChecked]);
  const shared = {
    "data-slot": "selector-card-indicator", part: "selector-card-indicator",
    "data-appearance": appearance ?? (card.type === "checkbox" ? "checkbox" : "dot"),
    "data-size": size,
    "data-align": align,
    "data-hidden": hidden || undefined,
    className: cn(hidden && "cui-sr-only", className),
    disabled: card.disabled,
    ref: (node: HTMLElement | null) => {
      card.control.current = node;
    },
    ...(card.label ? { "aria-label": card.label } : { "aria-labelledby": labels?.labelledBy }),
    "aria-describedby": labels?.describedBy,
  };
  const mark = <CheckIcon data-slot="selector-card-check" part="selector-card-check" />;
  // A checkbox card may look like a switch; it is then announced as one (Base UI Switch).
  if (isSwitch)
    return (
      <Switch.Root
        {...shared}
        inputRef={input}
        data-variant={variant ?? "solid"}
        name={card.name}
        value={card.value}
        checked={card.checked}
        onCheckedChange={(next) => card.setChecked(next)}
      >
        <SwitchThumb />
      </Switch.Root>
    );
  const outline = variant === "outline" ? { "data-variant": "outline" } : {};
  if (card.type === "checkbox")
    return (
      <Checkbox.Root
        {...shared}
        {...outline}
        inputRef={input}
        name={card.name}
        value={card.value}
        checked={card.checked}
        onCheckedChange={(next) => card.setChecked(next)}
      >
        <Checkbox.Indicator data-slot="selector-card-mark" part="selector-card-mark" keepMounted>
          {mark}
        </Checkbox.Indicator>
      </Checkbox.Root>
    );
  return (
    <Radio.Root {...shared} {...outline} value={card.value}>
      <Radio.Indicator data-slot="selector-card-mark" part="selector-card-mark" keepMounted>
        {mark}
      </Radio.Indicator>
    </Radio.Root>
  );
}

export type SelectorCardStripProps = ComponentProps<"div"> & {
  /**
   * `muted` is a quiet strip. `solid` and `accent` are banners in the colors of the Badge variants of the same
   * names: the foreground, or the brand's accent. `--ec-banner-bg` and `--ec-banner-fg` recolor both banners, and
   * `--ec-banner-selected-bg` and `-fg` the banner of the chosen card. `plain` is a divided row without a fill.
   */
  variant?: "muted" | "solid" | "accent" | "plain" | undefined;
  /**
   * `center` centers the content; otherwise the first child starts the line and a second one ends it. The words
   * after a `SelectorCardMedia` take the rest of the line.
   */
  justify?: "start" | "center" | undefined;
};

export type SelectorCardHeaderProps = SelectorCardStripProps & {
  reveal?: "selected" | undefined;
};

/** A full-width strip across the top edge, such as a “Subscribe & save 15%” banner. */
export function SelectorCardHeader({ variant = "muted", justify = "start", reveal, className, ...props }: SelectorCardHeaderProps) {
  return (
    <SelectorCardReveal part="selector-card-header" reveal={reveal} variant={variant}>
      <div data-slot="selector-card-header" part="selector-card-header" data-variant={variant} data-justify={justify} className={className} {...props} />
    </SelectorCardReveal>
  );
}

export type SelectorCardMediaProps = ComponentProps<"div"> & {
  /**
   * `thumbnail` is a small square beside the content (the row default). `full` takes the card's width at the
   * media ratio. `bleed` runs to the card's edges: side to side in a column, or down the end edge of a row.
   */
  layout?: "thumbnail" | "full" | "bleed" | undefined;
  /** Aspect ratio override for `full`/`bleed` media ("square" | "video" | "landscape" | "auto" | CSS ratio). */
  ratio?: "square" | "video" | "landscape" | "auto" | (string & {}) | undefined;
  radius?: "none" | "sm" | "md" | "lg" | "full" | undefined;
  /** Set true when media contains an interactive child (e.g. info button) so aria-hidden is omitted. */
  interactive?: boolean | undefined;
  reveal?: "selected" | undefined;
};

/** Product art beside the content, or above it in a column card. Decorative by default. */
export function SelectorCardMedia({ layout, ratio, radius, interactive, reveal, style, className, ...props }: SelectorCardMediaProps) {
  const resolvedRatio = ratio ? (MEDIA_RATIOS[ratio] ?? ratio) : undefined;
  return (
    <SelectorCardReveal part="selector-card-media" reveal={reveal}>
      <div
        data-slot="selector-card-media"
        part="selector-card-media"
        data-layout={layout}
        data-ratio={ratio}
        data-radius={radius}
        data-interactive={interactive || undefined}
        aria-hidden={interactive ? undefined : "true"}
        style={resolvedRatio ? ({ "--_cui-media-ratio": resolvedRatio, ...(style as CSSProperties) } as CSSProperties) : style}
        className={className}
        {...props}
      />
    </SelectorCardReveal>
  );
}

/** Title, description and anything else that describes the choice. */
export function SelectorCardContent({
  justify,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Inline alignment of the text, for example `center` beside an indicator. */
  justify?: "start" | "center" | "end" | undefined;
}) {
  return <div data-slot="selector-card-content" part="selector-card-content" data-justify={justify} className={className} {...props} />;
}

/** Muted uppercase kicker line placed above SelectorCardTitle (e.g. "2 DAILY ESSENTIALS"). */
export type SelectorCardEyebrowProps = ComponentProps<"div"> & {
  reveal?: "selected" | undefined;
};

function SelectorCardEyebrowInner({ className, id: ownId, ...props }: Omit<SelectorCardEyebrowProps, "reveal">) {
  const id = CardLabels.usePart("description", "SelectorCardEyebrow", ownId);
  return <div data-slot="selector-card-eyebrow" part="selector-card-eyebrow" className={className} {...props} id={id} />;
}

export function SelectorCardEyebrow({ reveal, ...props }: SelectorCardEyebrowProps) {
  return (
    <SelectorCardReveal part="selector-card-eyebrow" reveal={reveal}>
      <SelectorCardEyebrowInner {...props} />
    </SelectorCardReveal>
  );
}

/** The card's accessible name. An inline `Badge` inside it becomes part of that name. */
export function SelectorCardTitle({ className, id: ownId, ...props }: ComponentProps<"div">) {
  const id = CardLabels.usePart("name", "SelectorCardTitle", ownId);
  return <div data-slot="selector-card-title" part="selector-card-title" className={className} {...props} id={id} />;
}

export type SelectorCardDescriptionProps = ComponentProps<"div"> & {
  density?: "default" | "sm" | undefined;
  reveal?: "selected" | undefined;
};

function SelectorCardDescriptionInner({ density, className, id: ownId, ...props }: Omit<SelectorCardDescriptionProps, "reveal">) {
  const id = CardLabels.usePart("description", "SelectorCardDescription", ownId);
  return (
    <div
      data-slot="selector-card-description"
      part="selector-card-description"
      data-density={density}
      className={className}
      {...props}
      id={id}
    />
  );
}

export function SelectorCardDescription({ reveal, ...props }: SelectorCardDescriptionProps) {
  return (
    <SelectorCardReveal part="selector-card-description" reveal={reveal}>
      <SelectorCardDescriptionInner {...props} />
    </SelectorCardReveal>
  );
}

/** Vertical hairline separator between subtitle segments (e.g. "6 BOTTLES | Choose 6 Flavors"). */
export function SelectorCardDescriptionDivider({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="selector-card-description-divider"
      part="selector-card-description-divider"
      aria-hidden="true"
      className={className}
      {...props}
    />
  );
}

/** Supporting note line inside SelectorCard, SelectorCardContent, or SelectorCardExtra. */
export type SelectorCardNoteProps = ComponentProps<"div"> & {
  tone?: "default" | "muted" | "sale" | undefined;
  size?: "xs" | "sm" | undefined;
  reveal?: "selected" | undefined;
};

function SelectorCardNoteInner({ tone = "default", size = "sm", className, id: ownId, ...props }: Omit<SelectorCardNoteProps, "reveal">) {
  const id = CardLabels.usePart("description", "SelectorCardNote", ownId);
  return (
    <div
      data-slot="selector-card-note"
      part="selector-card-note"
      data-tone={tone}
      data-size={size}
      className={className}
      {...props}
      id={id}
    />
  );
}

export function SelectorCardNote({ reveal, ...props }: SelectorCardNoteProps) {
  return (
    <SelectorCardReveal part="selector-card-note" reveal={reveal}>
      <SelectorCardNoteInner {...props} />
    </SelectorCardReveal>
  );
}

/** The trailing column, usually a `Price`. Announced as part of the card's description. */
export function SelectorCardAside({
  align,
  className,
  id: ownId,
  ...props
}: ComponentProps<"div"> & {
  /** Overrides the card's `align` for this column, for example `end` to sit the price on the last line. */
  align?: "start" | "center" | "end" | undefined;
}) {
  const id = CardLabels.usePart("description", "SelectorCardAside", ownId);
  return <div data-slot="selector-card-aside" part="selector-card-aside" data-align={align} className={className} {...props} id={id} />;
}

export type SelectorCardFeaturesProps = ComponentProps<"ul"> & {
  size?: "sm" | "md" | "lg" | undefined;
  reveal?: "selected" | undefined;
};

function SelectorCardFeaturesInner({ size, className, id: ownId, ...props }: Omit<SelectorCardFeaturesProps, "reveal">) {
  const id = CardLabels.usePart("description", "SelectorCardFeatures", ownId);
  return <ul data-slot="selector-card-features" part="selector-card-features" data-size={size} className={className} {...props} id={id} />;
}

/**
 * Selling points as short lines, each with a check or its own icon. Announced with the description. Inside
 * `SelectorCardContent` the list sits under the title; directly in the card it takes a line of its own.
 */
export function SelectorCardFeatures({ reveal, ...props }: SelectorCardFeaturesProps) {
  return (
    <SelectorCardReveal part="selector-card-features" reveal={reveal}>
      <SelectorCardFeaturesInner {...props} />
    </SelectorCardReveal>
  );
}

export type SelectorCardFeatureProps = ComponentProps<"li"> & {
  /** Replaces the check, for perks such as free shipping or cancel anytime. Decorative. */
  icon?: ReactNode;
  /** `crossed` renders a minus icon, muted strikethrough copy, and sr-only "Not included:" prefix. */
  state?: "enabled" | "crossed" | undefined;
  /** Accessible prefix announced for `state="crossed"`. Default "Not included:". */
  excludedLabel?: string | undefined;
};

export function SelectorCardFeature({
  icon,
  state,
  excludedLabel = "Not included:",
  className,
  children,
  ...props
}: SelectorCardFeatureProps) {
  const crossed = state === "crossed";
  return (
    <li
      data-slot="selector-card-feature"
      part="selector-card-feature"
      data-icon={icon ? "custom" : crossed ? "crossed" : "check"}
      data-state={crossed ? "crossed" : undefined}
      className={className}
      {...props}
    >
      <span data-slot="selector-card-feature-icon" part="selector-card-feature-icon" aria-hidden="true">
        {icon ?? (crossed ? <MinusIcon /> : <CheckIcon weight={1.5} />)}
      </span>
      <span data-slot="selector-card-feature-text" part="selector-card-feature-text">
        {crossed ? <span className="cui-sr-only">{excludedLabel} </span> : null}
        {children}
      </span>
    </li>
  );
}

export type SelectorCardProductsProps = ComponentProps<"ul"> & {
  reveal?: "selected" | undefined;
};

/** What the option contains, one product per line, below a divider. */
export function SelectorCardProducts({ reveal, className, ...props }: SelectorCardProductsProps) {
  return (
    <SelectorCardReveal part="selector-card-products" reveal={reveal}>
      <ul data-slot="selector-card-products" part="selector-card-products" className={className} {...props} />
    </SelectorCardReveal>
  );
}

/** One product: a `SelectorCardMedia`, its name and quantity, then a `Price` at the end of the line. */
export function SelectorCardProduct({ className, ...props }: ComponentProps<"li">) {
  return <li data-slot="selector-card-product" part="selector-card-product" className={className} {...props} />;
}

/** Tabular quantity prefix inside a `SelectorCardProduct` row (e.g. "6 ×"). */
export function SelectorCardProductQuantity({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="selector-card-product-quantity" part="selector-card-product-quantity" className={className} {...props} />;
}

/** Horizontal hairline rule or centered-label divider ("─── FREE WELCOME KIT ───"). */
export type SelectorCardDividerProps = ComponentProps<"div"> & {
  /** Where a label sits: centered between two rules, or at the start with one rule after it. */
  align?: "center" | "start" | undefined;
  /** `false` drops the rules beside a label, leaving the label alone on its line. */
  rules?: boolean | undefined;
  reveal?: "selected" | undefined;
};

export function SelectorCardDivider({ align, rules = true, reveal, className, children, ...props }: SelectorCardDividerProps) {
  const isPlain = children === undefined || children === null || children === false || (typeof children === "string" && children.trim() === "");
  return (
    <SelectorCardReveal part="selector-card-divider" reveal={reveal}>
      <div
        data-slot="selector-card-divider"
        part="selector-card-divider"
        data-plain={isPlain || undefined}
        data-align={isPlain ? undefined : align}
        data-rules={isPlain || rules ? undefined : "none"}
        role={isPlain ? "separator" : undefined}
        aria-orientation={isPlain ? "horizontal" : undefined}
        className={className}
        {...props}
      >
        {isPlain ? null : children}
      </div>
    </SelectorCardReveal>
  );
}

/**
 * A short line under the card, outside its border, such as a unit price under a grid card. It stays on one
 * line and is announced with the description.
 */
export function SelectorCardCaption({ className, id: ownId, ...props }: ComponentProps<"div">) {
  const id = CardLabels.usePart("description", "SelectorCardCaption", ownId);
  return <div data-slot="selector-card-caption" part="selector-card-caption" className={className} {...props} id={id} />;
}

/**
 * A full-width row below the body: variants, gifts or a quantity. With `reveal="selected"` it
 * unmounts while the card is not chosen, so keep any value it edits in the caller's state. With `surface`, what it
 * holds sits on a surface of its own (a raised panel, a white box): the chosen card's text colour stops there and
 * the text inside keeps the page inks.
 */
export function SelectorCardExtra({
  reveal,
  surface,
  className,
  ...props
}: ComponentProps<"div"> & { reveal?: "selected" | undefined; surface?: boolean | undefined }) {
  useCard("SelectorCardExtra");
  return (
    <SelectorCardReveal part="selector-card-extra" reveal={reveal}>
      <div data-slot="selector-card-extra" part="selector-card-extra" data-surface={surface ? "own" : undefined} className={className} {...props} />
    </SelectorCardReveal>
  );
}

export type SelectorCardFooterProps = SelectorCardStripProps & {
  reveal?: "selected" | undefined;
};

/**
 * A full-width strip across the bottom edge, for savings, delivery notes or perks. With `reveal="selected"` it
 * shows only on the chosen card.
 */
export function SelectorCardFooter({
  variant = "muted",
  justify = "start",
  reveal,
  className,
  ...props
}: SelectorCardFooterProps) {
  useCard("SelectorCardFooter");
  return (
    <SelectorCardReveal part="selector-card-footer" reveal={reveal} variant={variant}>
      <div data-slot="selector-card-footer" part="selector-card-footer" data-variant={variant} data-justify={justify} className={className} {...props} />
    </SelectorCardReveal>
  );
}

export type SelectorCardLabelProps = Omit<BadgeProps, "render"> & {
  position?:
    | "top-start"
    | "top-center"
    | "top-end"
    | "bottom-start"
    | "bottom-center"
    | "bottom-end"
    | "start-top"
    | "start-center"
    | "start-bottom";
  /** `overlap` straddles the border; `inside` sits within the padding; `outside` is a tab on the edge. */
  placement?: "overlap" | "inside" | "outside";
  /** Respect Badge `shape="pill" | "rounded"` across overlap, inside, and outside placements. */
  shape?: "pill" | "rounded" | undefined;
  children: ReactNode;
};

/**
 * A `sm` badge pinned to an edge of the card, such as "Best value". Announced with the description. It is `accent`
 * by default, the Badge's role for the option you want chosen; pass `sale` for a saving and `neutral` for a reason
 * such as "Sold out".
 */
export function SelectorCardLabel({
  position = "top-end",
  placement = "overlap",
  variant = "accent",
  size = "sm",
  shape,
  className,
  id: ownId,
  ...props
}: SelectorCardLabelProps) {
  const id = CardLabels.usePart("description", "SelectorCardLabel", ownId);
  return (
    <span
      data-slot="selector-card-label"
      part="selector-card-label"
      data-position={position}
      data-placement={placement}
      data-shape={shape}
    >
      <Badge variant={variant} size={size} shape={shape} className={className} {...props} id={id} />
    </span>
  );
}

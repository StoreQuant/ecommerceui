"use client";

import { createContext, useContext, useEffect, useId, useRef, type ComponentProps, type CSSProperties, type ReactNode, type SVGProps } from "react";
import { CommerceScope } from "../primitives/_lib/scope";
import { useControllableState } from "../primitives/_lib/utils";
import "./prize-cards.css";

/* ---------------------------------------------------------------------------------------------
 * PrizeCards: face-down cards the shopper flips to reveal prizes, up to `max` flips. A flipped
 * card stays face up; once the flips run out the rest cannot be turned. With `name`, the form
 * receives one `name=value` per flipped card, so the cart knows what was won. The host decides
 * what each card holds; nothing here draws, shuffles or applies a prize.
 * ------------------------------------------------------------------------------------------- */

type PrizeContextValue = { flipped: readonly string[]; full: boolean; flip: (value: string) => void };
const PrizeContext = createContext<PrizeContextValue | null>(null);

function usePrizes(part: string) {
  const context = useContext(PrizeContext);
  if (!context) throw new Error(`<${part}> must be inside <PrizeCards>.`);
  return context;
}

export type PrizeCardsProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** Flipped cards, controlled, in the order they were flipped. */
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  /** Called with every flipped card after each flip. */
  onValueChange?: ((value: string[]) => void) | undefined;
  /** How many cards the shopper may flip. */
  max?: number | undefined;
  /** Submits one `name=value` per flipped card with its form. */
  name?: string | undefined;
  /** The most columns; fewer fit when the container is narrow. */
  columns?: 2 | 3 | 4 | undefined;
};

/** The deck: a group of `PrizeCard`s. Name it with `aria-label`. */
export function PrizeCards({
  value,
  defaultValue = [],
  onValueChange,
  max = 1,
  name,
  columns = 3,
  className,
  style,
  children,
  ...props
}: PrizeCardsProps) {
  const [flipped, setFlipped] = useControllableState<readonly string[]>({
    value,
    defaultValue,
    onChange: (next) => onValueChange?.([...next]),
  });
  const full = flipped.length >= max;
  const flip = (card: string) => {
    if (full || flipped.includes(card)) return;
    setFlipped([...flipped, card]);
  };
  return (
    <CommerceScope>
      <PrizeContext.Provider value={{ flipped, full, flip }}>
        <div
          role="group"
          data-slot="prize-cards" part="prize-cards"
          data-full={full || undefined}
          className={className}
          style={{ "--_cui-prize-columns": columns, ...style } as CSSProperties}
          {...props}
        >
          {children}
          {name ? flipped.map((card) => <input key={card} type="hidden" name={name} value={card} />) : null}
        </div>
      </PrizeContext.Provider>
    </CommerceScope>
  );
}

function GiftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3.5" y="8" width="17" height="4" rx="1" />
      <path d="M5 12v7.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V12M12 8v12.5" />
      <path d="M12 8C10.5 5 7.5 4.5 7 6.5 6.6 8 9.5 8 12 8Zm0 0c1.5-3 4.5-3.5 5-1.5.4 1.5-2.5 1.5-5 1.5Z" />
    </svg>
  );
}

export type PrizeCardProps = Omit<ComponentProps<"div">, "children"> & {
  /** What this card submits once flipped. */
  value: string;
  /** Names the card, such as “Card 3”: the face-down button, and the start of the prize's name once flipped. */
  label: string;
  /** The face-down button's name, in the store's language. Default: the `label` and “face down”. */
  faceDownLabel?: string | undefined;
  /** The prize on the card's face: `PrizeCardMedia`, `PrizeCardTitle`, `PrizeCardStatus`. */
  children?: ReactNode;
};

/** One card: a face-down button, and the prize on its face once flipped. */
export function PrizeCard({ value, label, faceDownLabel, className, children, ...props }: PrizeCardProps) {
  const { flipped, full, flip } = usePrizes("PrizeCard");
  const isFlipped = flipped.includes(value);
  const disabled = !isFlipped && full;
  const face = useRef<HTMLDivElement | null>(null);
  const faceId = useId();
  const flippedHere = useRef(false);
  // The flip hides the button the shopper just pressed, so focus moves to the prize and it is read out.
  useEffect(() => {
    if (!isFlipped || !flippedHere.current) return;
    flippedHere.current = false;
    face.current?.focus({ preventScroll: true });
  }, [isFlipped]);
  return (
    <div data-slot="prize-card" part="prize-card" data-value={value} data-flipped={isFlipped || undefined} data-disabled={disabled || undefined} className={className} {...props}>
      <div data-slot="prize-card-inner" part="prize-card-inner">
        <button
          type="button"
          data-slot="prize-card-back" part="prize-card-back"
          aria-label={faceDownLabel ?? `${label}, face down`}
          disabled={isFlipped || disabled}
          aria-hidden={isFlipped || undefined}
          onClick={() => {
            flippedHere.current = true;
            flip(value);
          }}
        >
          <GiftIcon data-slot="prize-card-icon" part="prize-card-icon" />
        </button>
        {/* Named by its own content, the label first: focus landing here reads “Card 3: Shaker bottle, Free gift”. */}
        <div
          ref={face}
          id={faceId}
          data-slot="prize-card-face" part="prize-card-face"
          role="group"
          aria-labelledby={faceId}
          aria-hidden={!isFlipped || undefined}
          inert={!isFlipped || undefined}
          tabIndex={isFlipped ? -1 : undefined}
        >
          <span className="cui-sr-only">{label}: </span>
          {children}
        </div>
      </div>
    </div>
  );
}

/** The prize's picture, usually a `Placeholder` or product image. Decorative. */
export function PrizeCardMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="prize-card-media" part="prize-card-media" aria-hidden="true" className={className} {...props} />;
}

/** The prize's name, such as “Shaker bottle”; up to two lines. */
export function PrizeCardTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="prize-card-title" part="prize-card-title" className={className} {...props} />;
}

/** One short line under the title, such as “Free gift” or “Won”. */
export function PrizeCardStatus({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="prize-card-status" part="prize-card-status" className={className} {...props} />;
}

import type { ComponentProps, ReactNode } from "react";

/* ---------------------------------------------------------------------------------------------
 * The marks every part draws. One drawing each, on a 16-unit grid, in currentColor: a part
 * chooses only the stroke weight, and sizes the svg from its own CSS through its data-slot.
 * All are decorative (aria-hidden); the control or the text beside them carries the meaning.
 * ------------------------------------------------------------------------------------------- */

type IconProps = Omit<ComponentProps<"svg">, "children"> & {
  /** Stroke width in grid units. */
  weight?: number | undefined;
};

function Icon({ weight, defaultWeight, children, ...svg }: IconProps & { defaultWeight: number; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight ?? defaultWeight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...svg}
    >
      {children}
    </svg>
  );
}

/** The check: a chosen option, an included gift, a completed step. */
export function CheckIcon(props: IconProps) {
  return (
    <Icon defaultWeight={2} {...props}>
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon defaultWeight={1.6} {...props}>
      <path d="m4 4 8 8m0-8-8 8" />
    </Icon>
  );
}

/** A gift or tier the shopper has not reached. */
export function LockIcon(props: IconProps) {
  return (
    <Icon defaultWeight={1.4} {...props}>
      <rect x="3.5" y="7" width="9" height="7" rx="2" />
      <path d="M5 7V5a3 3 0 0 1 6 0v2" />
    </Icon>
  );
}

/** Says a part opens details. */
export function InfoIcon(props: IconProps) {
  return (
    <Icon defaultWeight={1.25} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.25v4M8 4.9v.1" />
    </Icon>
  );
}

/** Trailing arrow for primary conversion CTAs; carries the weight of a 16px semibold label in a 20px icon slot. */
export function ArrowRightIcon({ weight = 2, ...svg }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...svg}
    >
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}

/** Points to the previous or next item in a row: a carousel's arrows. Flipped in right-to-left text by its part's CSS. */
export function ChevronIcon({ direction = "next", ...props }: IconProps & { direction?: "previous" | "next" | undefined }) {
  return (
    <Icon defaultWeight={1.6} {...props}>
      <path d={direction === "next" ? "M6 3.5 10.5 8 6 12.5" : "M10 3.5 5.5 8 10 12.5"} />
    </Icon>
  );
}

/** Stops moving content: a slideshow or a marquee. */
export function PauseIcon(props: IconProps) {
  return (
    <Icon defaultWeight={1.6} {...props}>
      <path d="M5.5 3.5v9M10.5 3.5v9" />
    </Icon>
  );
}

/** Starts moving content again. */
export function PlayIcon(props: IconProps) {
  return (
    <Icon defaultWeight={1.4} {...props}>
      <path d="M5 3.25v9.5L12.5 8 5 3.25Z" />
    </Icon>
  );
}

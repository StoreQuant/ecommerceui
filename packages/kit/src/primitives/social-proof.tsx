"use client";

import type { ComponentProps } from "react";
import { CommerceScope } from "./_lib/scope";
import "./social-proof.css";

/* ---------------------------------------------------------------------------------------------
 * SocialProof: a short stack of customer avatars and one line about how many bought or what they
 * said, under a buy button or a headline. The avatars are decoration (hidden from assistive
 * technology); the line carries the meaning, and a `Rating` can sit in it. The count and the score
 * are the host's.
 * ------------------------------------------------------------------------------------------- */

export type SocialProofProps = ComponentProps<"div"> & {
  /**
   * Where the avatars and the line sit in the row. Centred, a single `SocialProofText` sits beside the avatars and
   * moves under them in a column too narrow for both; a `SocialProofContent` always sits under them, each line centred.
   */
  align?: "start" | "center" | undefined;
};

export function SocialProof({ align = "start", className, ...props }: SocialProofProps) {
  return (
    <CommerceScope>
      <div data-slot="social-proof" part="social-proof" data-align={align} className={className} {...props} />
    </CommerceScope>
  );
}

/** The overlapping avatars. Three to five read as a crowd; more only widens the row. */
export function SocialProofAvatars({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="social-proof-avatars" part="social-proof-avatars" aria-hidden="true" className={className} {...props} />;
}

/**
 * One customer: up to two initials, drawn in capitals, or a photo, an `img` with an empty `alt` that fills the
 * circle. The circle has room for two letters; a third runs to its edge.
 */
export function SocialProofAvatar({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="social-proof-avatar" part="social-proof-avatar" className={className} {...props} />;
}

/** The lines beside the avatars: a `Rating`, then a `SocialProofText`. In a centred row they sit under the avatars. */
export function SocialProofContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="social-proof-content" part="social-proof-content" className={className} {...props} />;
}

/** The claim: “Loved by 12,400 customers”. A `strong` inside takes the foreground color. Two lines break evenly. */
export function SocialProofText({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="social-proof-text" part="social-proof-text" className={className} {...props} />;
}

import type { ComponentTokens } from "./tokens";

/**
 * SocialProof's own values. Read with a fallback and unset by default, so they follow a scoped dark band:
 * --cui-social-proof-avatar-background, the fill behind a customer's initials (the ink at 10% over the ground: one step
 * off the page in every theme; a photo covers it); --cui-social-proof-avatar-foreground, the initials (the ink);
 * --cui-social-proof-ring, the ring that separates overlapping avatars (the ground; set it to the surface the row sits on).
 */
export const tokens = {
  "social-proof-avatar-size": {
    value: "40px",
    group: "Space",
    description: "A customer avatar in a social-proof row; wide enough that two initials keep clear room in the part an overlap leaves showing.",
  },
  "social-proof-overlap": {
    value: "var(--cui-space-1-5)",
    group: "Space",
    description: "How far each avatar sits over the one before it; small enough that two initials stay whole. Photos can take more.",
  },
} satisfies ComponentTokens;

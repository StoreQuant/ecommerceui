import { type CommerceStyle } from "../primitives/tokens";
import { Badge } from "../primitives/badge";

/** The pairs a brand.json `roles.accentBadge` and `roles.info` set, scoped here on a wrapper. */
const ROLES = {
  "--ec-badge-accent-bg": "var(--ec-accent)",
  "--ec-badge-accent-fg": "var(--ec-accent-fg)",
  "--ec-info-bg": "var(--ec-accent-subtle)",
  "--ec-info-fg": "var(--ec-accent-ink)",
} as CommerceStyle;

export const previews = [
  { label: "Defaults", props: {} },
  { label: "Brand roles", props: { roles: true } },
];

/**
 * `variant="brand"` fills with the brand color. `accent` and `info` each read a pair of their own, so a brand can
 * color the highlight badge apart from the chosen ring and the note badge apart from the brand tint; unset, both keep
 * today's colors.
 */
export default function BadgeBrandRoles({ roles = false }: { roles?: boolean }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--cui-space-2)", ...(roles ? ROLES : undefined) }}>
      <Badge variant="brand">Bestseller</Badge>
      <Badge variant="accent">Most popular</Badge>
      <Badge variant="info">Ships in 2 days</Badge>
    </div>
  );
}

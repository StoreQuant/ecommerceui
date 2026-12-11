import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "../primitives/item";
import { type CommerceStyle } from "../primitives/tokens";
import { Placeholder } from "./_lib/placeholder";

export const previews = [
  { label: "Divided", props: {} },
  { label: "Dividers in a rule colour", props: { rule: true } },
];

const LINES = [
  { key: "greens", title: "Daily Greens", note: "30 servings · Subscribe & save" },
  { key: "shaker", title: "Glass shaker", note: "Free with your first order" },
  { key: "guide", title: "Recipe guide", note: "Twelve smoothie recipes" },
];

/**
 * `divided` on a list ItemGroup: the rows close up and a hairline parts them. The line reads --ec-rule (`roles.rule`
 * in brand.json), else --ec-border; here it is scoped on the group to show the split.
 */
export default function ItemGroupDivided({ rule = false }: { rule?: boolean }) {
  return (
    <ItemGroup
      divided
      aria-label="In your order"
      style={{ width: "100%", maxWidth: 480, margin: "0 auto", ...(rule ? ({ "--ec-rule": "var(--ec-border-strong)" } as CommerceStyle) : null) }}
    >
      {LINES.map((line) => (
        <Item key={line.key} variant="plain">
          <ItemMedia>
            <Placeholder ratio="square-1x1" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{line.title}</ItemTitle>
            <ItemDescription>{line.note}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}

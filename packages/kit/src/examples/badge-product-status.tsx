import { Badge } from "../primitives/badge";
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "../primitives/item";
import { Placeholder } from "./_lib/placeholder";

const STATUS = {
  "in-stock": { variant: "positive", text: "In stock" },
  "low-stock": { variant: "urgency", text: "Only 3 left" },
  new: { variant: "outline", text: "New" },
} as const;

type Status = keyof typeof STATUS;

export const previews = [
  { label: "In stock", props: { status: "in-stock" } },
  { label: "Low stock", props: { status: "low-stock" } },
  { label: "New", props: { status: "new" } },
];

/** A small status badge placed beside a product name inside an item row. */
export default function BadgeProductStatus({ status = "in-stock" }: { status?: Status }) {
  const badge = STATUS[status];
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <Item>
        <ItemMedia>
          <Placeholder ratio="square-1x1" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>
            Daily Greens
            <Badge variant={badge.variant} size="sm">
              {badge.text}
            </Badge>
          </ItemTitle>
          <ItemDescription>30 servings · Citrus</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  );
}

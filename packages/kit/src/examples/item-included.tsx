import { Badge } from "../primitives/badge";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "../primitives/item";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

const INCLUDED = [
  { key: "shaker", title: "Glass shaker", note: `${money(1800, 2)} value, with your first order` },
  { key: "guide", title: "Recipe guide", note: "Twelve smoothie recipes" },
];

/** Muted small rows for free gifts included with an order. */
export default function ItemIncluded() {
  return (
    <ItemGroup aria-label="Included with your order">
      {INCLUDED.map((gift) => (
        <Item key={gift.key} variant="muted" size="sm">
          <ItemMedia>
            <Placeholder ratio="square-1x1" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>
              {gift.title}
              <Badge variant="positive" size="sm">
                Free
              </Badge>
            </ItemTitle>
            <ItemDescription>{gift.note}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}

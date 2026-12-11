import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "../primitives/item";
import { Price, PriceAmount } from "../primitives/price";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

// An order that leaves in two shipments: each line says when it ships on a line of its own, above the product.
const LINES = [
  { key: "greens", ships: "Ships today", arrives: "Arrives in 2 to 4 days", title: "Daily Greens", option: "Citrus · 30 servings", price: 7900 },
  { key: "shaker", ships: "Backordered", arrives: "Ships in 2 weeks", title: "Glass shaker", option: "20 oz", price: 1800 },
];

/** Plain order lines with a shipment header above each product. */
export default function ItemPlainHeader() {
  return (
    <ItemGroup aria-label="Your order">
      {LINES.map((line) => (
        <Item key={line.key} variant="plain">
          <ItemHeader>
            <span style={{ fontWeight: "var(--cui-weight-semibold)" }}>{line.ships}</span>
            <span style={{ color: "var(--cui-muted-foreground)" }}>{line.arrives}</span>
          </ItemHeader>
          <ItemMedia>
            <Placeholder ratio="square-1x1" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{line.title}</ItemTitle>
            <ItemDescription>{line.option}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Price>
              <PriceAmount>{money(line.price, 2)}</PriceAmount>
            </Price>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}

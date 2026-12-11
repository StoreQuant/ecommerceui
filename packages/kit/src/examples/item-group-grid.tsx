"use client";

import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { useState } from "react";
import { Placeholder } from "./_lib/placeholder";

// Six flavors fill whole rows at three across and at two.
const FLAVORS = ["Citrus", "Berry", "Mint", "Peach", "Vanilla", "Unflavored"];

export const previews = [
  { label: "3 columns", props: { columns: 3 } },
  { label: "2 columns", props: { columns: 2 } },
];

/** Flavor tiles in a responsive grid group, each with an expanding quantity stepper. */
export default function ItemGroupGrid({ columns = 3 }: { columns?: 2 | 3 | 4 }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  return (
    <ItemGroup layout="grid" columns={columns} aria-label="Flavors" style={{ width: "100%" }}>
      {FLAVORS.map((flavor) => {
        const count = counts[flavor] ?? 0;
        return (
          <Item key={flavor} selected={count > 0}>
            <ItemMedia>
              <Placeholder ratio="square-1x1" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{flavor}</ItemTitle>
            </ItemContent>
            <ItemActions>
              <QuantityStepper
                variant="expand"
                size="sm"
                label={flavor}
                name={flavor.toLowerCase()}
                value={count}
                max={6}
                onValueChange={(value) => setCounts({ ...counts, [flavor]: value })}
              />
            </ItemActions>
          </Item>
        );
      })}
    </ItemGroup>
  );
}

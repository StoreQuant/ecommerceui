"use client";

import { Button } from "../primitives/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemMedia, ItemTitle } from "../primitives/item";
import { QuantityStepper } from "../primitives/quantity-stepper";
import { Price, PriceAmount, PriceCompare } from "../primitives/price";
import { useState } from "react";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

// The host prices the line; here a pouch is $79.00 on subscription, down from $99.00.
const UNIT = 7900;
const COMPARE_AT = 9900;

/** A cart line with stacked compare-at and current pricing, a quantity stepper and a remove action in the footer. */
export default function ItemCartLine() {
  const [count, setCount] = useState(2);
  return (
    <Item>
      <ItemMedia>
        <Placeholder ratio="square-1x1" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Daily Greens</ItemTitle>
        <ItemDescription>Citrus · Delivered every 30 days</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Price layout="stacked" align="end">
          <PriceCompare>{money(COMPARE_AT * count, 2)}</PriceCompare>
          <PriceAmount>{money(UNIT * count, 2)}</PriceAmount>
        </Price>
      </ItemActions>
      <ItemFooter>
        <QuantityStepper size="sm" label="Daily Greens" name="greens" min={1} max={6} value={count} onValueChange={setCount} />
        <Button variant="link" size="sm">
          Remove
        </Button>
      </ItemFooter>
    </Item>
  );
}

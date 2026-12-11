import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "../primitives/item";
import { Rating } from "../primitives/rating";
import { Placeholder } from "./_lib/placeholder";

/** A rating placed in an item description under the product name. */
export default function RatingInItem() {
  return (
    <div style={{ width: "100%", maxWidth: 380, margin: "0 auto" }}>
      <Item>
        <ItemMedia>
          <Placeholder ratio="square-1x1" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Daily Greens</ItemTitle>
          <ItemDescription>
            <Rating count="(8,242 reviews)" label="Rated 4.8 out of 5 from 8,242 reviews">
              4.8
            </Rating>
          </ItemDescription>
        </ItemContent>
      </Item>
    </div>
  );
}

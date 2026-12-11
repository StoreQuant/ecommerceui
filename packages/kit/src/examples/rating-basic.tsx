import { Rating } from "../primitives/rating";

/** A single star with a formatted score and review count. */
export default function RatingBasic() {
  return (
    <Rating count="(8,242)" label="Rated 4.8 out of 5 from 8,242 reviews">
      4.8
    </Rating>
  );
}

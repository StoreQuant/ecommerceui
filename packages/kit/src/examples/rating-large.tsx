import { Rating } from "../primitives/rating";

export const previews = [
  { label: "Stars", props: { stars: true } },
  { label: "Single star", props: { stars: false } },
];

/** `size="lg"`: 24px stars and body-size text, for the rating that leads a hero or a review summary. */
export default function RatingLarge({ stars = true }: { stars?: boolean }) {
  return (
    <Rating size="lg" stars={stars ? 4.8 : undefined} count="(8,242)" label="Rated 4.8 out of 5 from 8,242 reviews">
      4.8
    </Rating>
  );
}

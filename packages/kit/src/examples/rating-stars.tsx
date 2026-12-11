import { Rating } from "../primitives/rating";

export const previews = [
  { label: "4.8", props: { score: 4.8, count: "8,242" } },
  { label: "3.5", props: { score: 3.5, count: "126" } },
];

/** Five-star ratings drawn to the nearest half star beside the exact score and count. */
export default function RatingStars({ score = 4.8, count = "8,242" }: { score?: number; count?: string }) {
  return (
    <Rating stars={score} count={`(${count})`} label={`Rated ${score} out of 5 from ${count} reviews`}>
      {score}
    </Rating>
  );
}

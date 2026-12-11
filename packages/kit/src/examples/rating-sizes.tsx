import { Rating } from "../primitives/rating";

export const previews = [
  { label: "Medium", props: { size: "md", stars: false } },
  { label: "Small", props: { size: "sm", stars: false } },
  { label: "Medium stars", props: { size: "md", stars: true } },
  { label: "Small stars", props: { size: "sm", stars: true } },
];

/** Medium and small ratings with either a single star or five stars. */
export default function RatingSizes({ size = "md", stars = false }: { size?: "sm" | "md"; stars?: boolean }) {
  return (
    <Rating size={size} stars={stars ? 4.6 : undefined} count="(1,204)" label="Rated 4.6 out of 5 from 1,204 reviews">
      4.6
    </Rating>
  );
}

import { Rating } from "../primitives/rating";
import {
  SocialProof,
  SocialProofAvatar,
  SocialProofAvatars,
  SocialProofContent,
  SocialProofText,
} from "../primitives/social-proof";

const CUSTOMERS = ["EN", "BH", "KO", "LV"];

/** Centered avatars above a stacked rating and repeat-order claim. */
export default function SocialProofCentered() {
  return (
    <SocialProof align="center">
      <SocialProofAvatars>
        {CUSTOMERS.map((initials) => (
          <SocialProofAvatar key={initials}>{initials}</SocialProofAvatar>
        ))}
      </SocialProofAvatars>
      <SocialProofContent>
        <Rating stars={4.9} size="sm" count="(3,612)" label="Rated 4.9 out of 5 from 3,612 reviews">
          4.9
        </Rating>
        <SocialProofText>
          <strong>9 in 10 customers</strong> order again
        </SocialProofText>
      </SocialProofContent>
    </SocialProof>
  );
}

import { Rating } from "../primitives/rating";
import {
  SocialProof,
  SocialProofAvatar,
  SocialProofAvatars,
  SocialProofContent,
  SocialProofText,
} from "../primitives/social-proof";

const CUSTOMERS = ["JM", "AR", "TK"];

/** Overlapping customer initials beside a five-star rating and customer count claim. */
export default function SocialProofBasic() {
  return (
    <SocialProof>
      <SocialProofAvatars>
        {CUSTOMERS.map((initials) => (
          <SocialProofAvatar key={initials}>{initials}</SocialProofAvatar>
        ))}
      </SocialProofAvatars>
      <SocialProofContent>
        <Rating stars={4.8} size="sm" label="Rated 4.8 out of 5">
          4.8
        </Rating>
        <SocialProofText>
          Loved by <strong>12,400 customers</strong>
        </SocialProofText>
      </SocialProofContent>
    </SocialProof>
  );
}

import { Button } from "../primitives/button";
import { SocialProof, SocialProofAvatar, SocialProofAvatars, SocialProofText } from "../primitives/social-proof";
import { ButtonFrame } from "./_lib/button-frame";

const CUSTOMERS = ["SL", "DW", "MP"];

/** Centered customer avatars and a one-line claim below a full-width buy button. */
export default function SocialProofUnderButton() {
  return (
    <ButtonFrame>
      <Button size="xl" block>
        Try it for 30 days
      </Button>
      <SocialProof align="center">
        <SocialProofAvatars>
          {CUSTOMERS.map((initials) => (
            <SocialProofAvatar key={initials}>{initials}</SocialProofAvatar>
          ))}
        </SocialProofAvatars>
        <SocialProofText>
          <strong>2,180 people</strong> started this month
        </SocialProofText>
      </SocialProof>
    </ButtonFrame>
  );
}

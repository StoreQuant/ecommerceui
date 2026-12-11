import {
  Gift,
  GiftBadge,
  GiftList,
  GiftMedia,
  GiftPanel,
  GiftPanelHeader,
  GiftStatus,
  GiftTitle,
} from "../widgets/gift";
import { money } from "./_lib/money";
import { Placeholder } from "./_lib/placeholder";

export const previews = [
  { label: "With header", props: { header: true } },
  { label: "Without header", props: { header: false } },
];

function TagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 11.2V4a1 1 0 0 1 1-1h7.2a1 1 0 0 1 .7.3l8.8 8.8a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0l-8.8-8.8a1 1 0 0 1-.3-.7Z" />
      <path d="M7.5 7.5h.01" />
    </svg>
  );
}

const rewards = [
  { key: "ebook", name: "Recipe e-book", price: 995, unlocked: true },
  { key: "shipping", name: "Standard shipping", price: 595, unlocked: true },
  { key: "tumbler", name: "Insulated tumbler", price: 2495, unlocked: false, hint: "Add 2 more bags" },
];

/** A bordered panel of stacked reward rows with an optional promotional header. */
export default function GiftListRows({ header = true }: { header?: boolean }) {
  return (
    <div style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
      <GiftPanel>
        {header ? <GiftPanelHeader icon={<TagIcon />}>Weekend special: buy more, get more</GiftPanelHeader> : null}
        <GiftList variant="list" aria-label="Free with your order">
          {rewards.map((reward) => (
            <Gift key={reward.key} unlocked={reward.unlocked} render={<div />}>
              <GiftMedia>
                <Placeholder ratio="square-1x1" />
              </GiftMedia>
              <GiftTitle>{reward.name}</GiftTitle>
              {reward.unlocked ? <GiftBadge compare={money(reward.price)}>Free</GiftBadge> : <GiftStatus>{reward.hint}</GiftStatus>}
            </Gift>
          ))}
        </GiftList>
      </GiftPanel>
    </div>
  );
}

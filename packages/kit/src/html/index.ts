/**
 * `@ecommerceui/kit/html`: the storefront families (and the whole offer they compose, `renderOffer`) as pure functions, formatted values in and an HTML string out,
 * with the same `data-slot` and `part` anatomy as the React components. They render a shadow tree's content, styled by
 * `shadow.css`; `declarativeRoot` wraps one in a host with a declarative shadow root. No React, no DOM, no formatting.
 */
export { BASE_CRITICAL, declarativeRoot, DEFAULT_STYLESHEET_URL, STYLESHEET_PLACEHOLDER, type DeclarativeRootOptions } from "./root";
export { PRICE_COPY, PRICE_CRITICAL, priceParts, renderPrice, type PriceCopy, type PriceHtml, type PriceHtmlOptions } from "./price";
export { renderSaleBadge, SALE_BADGE_COPY, SALE_BADGE_CRITICAL, type SaleBadgeCopy, type SaleBadgeHtml, type SaleBadgeHtmlOptions } from "./sale-badge";
export {
  renderVolumePicker,
  VOLUME_PICKER_COPY,
  VOLUME_PICKER_CRITICAL,
  volumePickerParts,
  type VolumePickerCopy,
  type VolumePickerHtmlOptions,
  type VolumePickerOptionHtml,
} from "./volume-picker";
export { renderVolumeTable, VOLUME_TABLE_COPY, VOLUME_TABLE_CRITICAL, type VolumeTableCopy, type VolumeTableHtmlOptions, type VolumeTableRowHtml } from "./volume-table";
export { renderRewards, REWARDS_COPY, REWARDS_CRITICAL, type RewardsCopy, type RewardsHtml, type RewardsHtmlOptions, type RewardTierHtml } from "./rewards";
export { pickGroupParts, PICKS_CRITICAL, QUICKVIEW_COPY, QUICKVIEW_CRITICAL, quickviewBody, renderQuickview, type QuickviewCopy, type QuickviewHtml, type QuickviewHtmlOptions, type QuickviewPickGroupHtml, type QuickviewPickHtml } from "./quickview";
export {
  OFFER_COPY,
  OFFER_CRITICAL,
  renderOffer,
  type OfferAddOnHtml,
  type OfferCopy,
  type OfferGiftHtml,
  type OfferHtml,
  type OfferHtmlOptions,
  type OfferPurchaseHtml,
} from "./offer";

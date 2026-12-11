import { type CommerceStyle } from "../primitives/tokens";
import { Countdown, CountdownClock, CountdownLabel } from "../primitives/countdown";

/** A panel with its own edge and corners and heavier figures: --cui-countdown-panel-border, -panel-radius, -value-weight. */
const PANEL = {
  "--cui-countdown-panel-border": "var(--ec-border-width) solid var(--ec-border-strong)",
  "--cui-countdown-panel-radius": "var(--ec-radius-sm)",
  "--cui-countdown-value-weight": "800",
} as CommerceStyle;

/**
 * Three clock looks: four tiles without colons (`separator="none"`), a panel with an edge, and small tiles that follow
 * their figures with the captions under them (`caption="below"`, `tile="fit"`, padded by --cui-countdown-tile-padding).
 */
export default function CountdownLooks() {
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "var(--cui-space-6)", width: "100%" }}>
      <Countdown duration={2 * 86400 + 5 * 3600 + 41 * 60 + 9} layout="stacked">
        <CountdownLabel>Sale ends in</CountdownLabel>
        <CountdownClock variant="boxed" separator="none" />
      </Countdown>
      <Countdown duration={5 * 3600 + 41 * 60 + 9} layout="stacked" style={PANEL}>
        <CountdownLabel>Offer reserved for</CountdownLabel>
        <CountdownClock variant="panel" units={["hours", "minutes", "seconds"]} />
      </Countdown>
      <Countdown duration={5 * 3600 + 41 * 60 + 9}>
        <CountdownLabel>Free gift ends in</CountdownLabel>
        <CountdownClock variant="boxed" size="sm" caption="below" tile="fit" units={["hours", "minutes", "seconds"]} />
      </Countdown>
    </div>
  );
}

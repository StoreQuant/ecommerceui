import { Countdown, CountdownLabel, CountdownTime } from "../primitives/countdown";

/** A deal that renews every day: `"midnight"` rolls over to the next day and never expires, so there is no expired line to write. */
export default function CountdownInline() {
  return (
    <Countdown to="midnight" tone="urgency">
      <CountdownLabel>Today's deal ends in</CountdownLabel>
      <CountdownTime fallback="less than a day" />
    </Countdown>
  );
}

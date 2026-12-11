import { Countdown, CountdownExpired, CountdownExtend, CountdownLabel, CountdownTime } from "../primitives/countdown";

export const previews = [
  { label: "10 min", props: { seconds: 600 } },
  { label: "5 s", props: { seconds: 5 } },
];

/** The cart is held for a while; when the time runs out, one button asks for more. The host keeps or releases the stock. */
export default function CountdownReservation({ seconds = 600 }: { seconds?: number }) {
  return (
    <Countdown key={seconds} duration={seconds} tone="urgency">
      <CountdownLabel>Your cart is reserved for</CountdownLabel>
      <CountdownTime units={["minutes", "seconds"]} />
      <CountdownExpired>
        Reservation ended
        <CountdownExtend by={600}>Hold 10 more min</CountdownExtend>
      </CountdownExpired>
    </Countdown>
  );
}

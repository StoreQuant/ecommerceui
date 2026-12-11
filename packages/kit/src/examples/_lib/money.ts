/**
 * Formats example amounts. Every example keeps its prices as integer cents and formats them here; the kit itself never
 * formats money inside a part, the host does. Whole amounts print without cents ("$90"), as a price tag does; pass
 * `digits: 2` where a column of totals must keep its cents ("$24.00").
 */
const WHOLE = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });
const CENTS = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function money(cents: number, digits?: 0 | 2): string {
  if (!Number.isInteger(cents)) throw new Error(`money() takes integer cents, got ${cents}.`);
  const whole = digits === undefined ? cents % 100 === 0 : digits === 0;
  return (whole ? WHOLE : CENTS).format(cents / 100);
}

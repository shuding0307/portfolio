/** Splits "2024.06 – 2026.10 · 프론트엔드" into the period and the rest. */
export function splitWhen(when: string): { date: string; rest: string } {
  const i = when.indexOf(" · ");
  return i < 0 ? { date: when, rest: "" } : { date: when.slice(0, i), rest: when.slice(i + 3) };
}

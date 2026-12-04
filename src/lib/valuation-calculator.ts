// The same fixed illustrative EV/EBITDA assumptions as the calculator at arvonmaaritys.fi.
export const industries = [
  { label: "Software and SaaS", low: 8, high: 15 },
  { label: "Industrial technology", low: 7, high: 13 },
  { label: "Business services", low: 5, high: 9 },
  { label: "Health technology", low: 6, high: 13 },
];

export type CalculatorInput = { revenue: number; margin: number; netDebt: number; low: number; high: number };

export function estimateValue({ revenue, margin, netDebt, low, high }: CalculatorInput) {
  if (![revenue, margin, netDebt, low, high].every(Number.isFinite)) return { status: "incomplete" as const };
  if (revenue < 0 || low <= 0 || low > high) return { status: "invalid" as const };
  const ebitda = (revenue * margin) / 100;
  if (ebitda <= 0) return { status: "no-earnings" as const };
  const ev = [ebitda * low, ebitda * high];
  return { status: "ok" as const, ebitda, ev, equity: ev.map((value) => value - netDebt) };
}

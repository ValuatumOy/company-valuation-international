import assert from "node:assert/strict";
import test from "node:test";
import { estimateValue, industries } from "../src/lib/valuation-calculator.ts";

const input = { revenue: 800_000, margin: 12.5, netDebt: 80_000, low: 5, high: 9 };

test("calculator turns EBITDA and multiples into enterprise and equity ranges", () => {
  assert.deepEqual(estimateValue(input), { status: "ok", ebitda: 100_000, ev: [500_000, 900_000], equity: [420_000, 820_000] });
  assert.deepEqual(estimateValue({ ...input, netDebt: -50_000 }).equity, [550_000, 950_000]);
});

test("calculator refuses input that an EBITDA multiple cannot value", () => {
  assert.equal(estimateValue({ ...input, revenue: NaN }).status, "incomplete");
  assert.equal(estimateValue({ ...input, margin: -3 }).status, "no-earnings");
  assert.equal(estimateValue({ ...input, revenue: 0 }).status, "no-earnings");
  assert.equal(estimateValue({ ...input, low: 10 }).status, "invalid");
  assert.equal(estimateValue({ ...input, low: 0 }).status, "invalid");
  for (const { low, high } of industries) assert.ok(low > 0 && low < high);
});

import assert from "node:assert/strict";
import test from "node:test";
import { calculateOffer } from "../src/lib/offer-calculator.ts";

const equityOffer = {
  basis: "equity",
  offeredAmount: 1_000_000,
  adjustedEbitda: 200_000,
  cash: 100_000,
  interestBearingDebt: 300_000,
};

test("an equity offer adds net debt to reach enterprise value", () => {
  assert.deepEqual(calculateOffer(equityOffer), {
    status: "ok",
    ...equityOffer,
    netDebt: 200_000,
    enterpriseValue: 1_200_000,
    equityValue: 1_000_000,
    evEbitda: 6,
  });
});

test("an enterprise value offer subtracts net debt to reach equity value", () => {
  const result = calculateOffer({ ...equityOffer, basis: "enterprise", offeredAmount: 1_200_000 });
  assert.equal(result.status, "ok");
  assert.equal(result.enterpriseValue, 1_200_000);
  assert.equal(result.equityValue, 1_000_000);
  assert.equal(result.netDebt, 200_000);
});

test("net cash lowers EV for an equity offer and increases equity for an EV offer", () => {
  const equityResult = calculateOffer({
    ...equityOffer,
    offeredAmount: 1_000_000,
    cash: 300_000,
    interestBearingDebt: 100_000,
  });
  assert.equal(equityResult.status, "ok");
  assert.equal(equityResult.netDebt, -200_000);
  assert.equal(equityResult.enterpriseValue, 800_000);
  assert.equal(equityResult.equityValue, 1_000_000);

  const result = calculateOffer({
    ...equityOffer,
    basis: "enterprise",
    offeredAmount: 1_000_000,
    cash: 300_000,
    interestBearingDebt: 100_000,
  });
  assert.equal(result.status, "ok");
  assert.equal(result.netDebt, -200_000);
  assert.equal(result.equityValue, 1_200_000);
  assert.equal(result.enterpriseValue, 1_000_000);
});

test("negative offers, cash and interest-bearing debt are invalid", () => {
  for (const change of [
    { offeredAmount: -1 },
    { cash: -1 },
    { interestBearingDebt: -1 },
  ]) {
    assert.equal(calculateOffer({ ...equityOffer, ...change }).status, "invalid");
  }
});

test("missing amounts are incomplete while signed EBITDA is accepted", () => {
  assert.equal(calculateOffer({ ...equityOffer, adjustedEbitda: Number.NaN }).status, "incomplete");
  const result = calculateOffer({ ...equityOffer, adjustedEbitda: -50_000 });
  assert.equal(result.status, "ok");
  assert.equal(result.evEbitda, null);
});

test("zero EBITDA and negative enterprise value do not show a multiple", () => {
  const zeroEbitda = calculateOffer({ ...equityOffer, adjustedEbitda: 0 });
  assert.equal(zeroEbitda.status, "ok");
  assert.equal(zeroEbitda.evEbitda, null);

  const negativeEnterpriseValue = calculateOffer({
    ...equityOffer,
    offeredAmount: 50,
    adjustedEbitda: 100,
    cash: 100,
    interestBearingDebt: 0,
  });
  assert.equal(negativeEnterpriseValue.status, "ok");
  assert.equal(negativeEnterpriseValue.enterpriseValue, -50);
  assert.equal(negativeEnterpriseValue.evEbitda, null);
});

test("zero enterprise value still has a zero EV/EBITDA multiple when EBITDA is positive", () => {
  const result = calculateOffer({
    ...equityOffer,
    offeredAmount: 100,
    adjustedEbitda: 50,
    cash: 100,
    interestBearingDebt: 0,
  });
  assert.equal(result.status, "ok");
  assert.equal(result.enterpriseValue, 0);
  assert.equal(result.evEbitda, 0);
});

test("non-finite derived values are rejected", () => {
  assert.equal(calculateOffer({
    ...equityOffer,
    offeredAmount: 9e307,
    interestBearingDebt: 9e307,
  }).status, "overflow");
  assert.equal(calculateOffer({
    ...equityOffer,
    offeredAmount: 9e307,
    adjustedEbitda: 1e-308,
    cash: 0,
    interestBearingDebt: 0,
  }).status, "overflow");
});

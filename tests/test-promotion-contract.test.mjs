import assert from "node:assert/strict";
import test from "node:test";
import { isApprovedZeroTotalTestSession, productTag, fulfilOrderSession, testPromotionEnabled, verifyTestPromotionCode } from "../src/lib/orders.ts";

const originalEnv = {
  secret: process.env.STRIPE_SECRET_KEY,
  promotion: process.env.INTERNATIONAL_TEST_PROMOTION_ID,
  code: process.env.INTERNATIONAL_TEST_PROMOTION_CODE,
};

function validZeroSession() {
  return {
    id: "cs_test_internal_zero",
    status: "complete",
    mode: "payment",
    currency: "eur",
    amount_total: 0,
    amount_subtotal: 7900,
    total_details: { amount_discount: 7900, amount_tax: 0, amount_shipping: null },
    payment_status: "no_payment_required",
    customer_email: "tester@example.com",
    customer_details: { email: "tester@example.com" },
    metadata: {
      internalTestPromotion: "promo_test_internal",
      product: productTag,
      kind: "existing",
      country: "DK",
      reportLanguage: "en",
      reportCurrency: "DKK",
      businessId: "24256790",
      fid: "349862",
      companyName: "Test Company A/S",
      customerEmail: "tester@example.com",
    },
  };
}

test("test promotion fulfilment requires the exact configured zero-total Checkout session", async (t) => {
  process.env.STRIPE_SECRET_KEY = "sk_test_mock";
  process.env.INTERNATIONAL_TEST_PROMOTION_ID = "promo_test_internal";
  process.env.INTERNATIONAL_TEST_PROMOTION_CODE = "ValuTest";
  t.after(() => {
    if (originalEnv.secret === undefined) delete process.env.STRIPE_SECRET_KEY;
    else process.env.STRIPE_SECRET_KEY = originalEnv.secret;
    if (originalEnv.promotion === undefined) delete process.env.INTERNATIONAL_TEST_PROMOTION_ID;
    else process.env.INTERNATIONAL_TEST_PROMOTION_ID = originalEnv.promotion;
    if (originalEnv.code === undefined) delete process.env.INTERNATIONAL_TEST_PROMOTION_CODE;
    else process.env.INTERNATIONAL_TEST_PROMOTION_CODE = originalEnv.code;
  });

  assert.equal(verifyTestPromotionCode(" valutest "), "promo_test_internal");
  for (const code of ["wrong", "", "promo_test_internal"]) assert.throws(() => verifyTestPromotionCode(code), /invalid or unavailable/);
  for (const unset of ["", " "]) {
    process.env.INTERNATIONAL_TEST_PROMOTION_CODE = unset;
    assert.equal(testPromotionEnabled(), false);
    assert.throws(() => verifyTestPromotionCode(""), /unavailable/);
    assert.equal(isApprovedZeroTotalTestSession(validZeroSession()), false);
  }
  process.env.INTERNATIONAL_TEST_PROMOTION_CODE = "ValuTest";

  const valid = validZeroSession();
  assert.equal(isApprovedZeroTotalTestSession(valid), true);
  assert.equal(isApprovedZeroTotalTestSession({ ...valid, payment_status: "paid" }), true);

  const invalid = [
    { ...valid, amount_total: 1, payment_status: "paid" },
    { ...valid, amount_total: 7900, payment_status: "paid" },
    { ...valid, amount_subtotal: 7800, payment_status: "paid" },
    { ...valid, total_details: { amount_discount: 7899 }, payment_status: "paid" },
    { ...valid, payment_status: "unpaid" },
    { ...valid, status: "open" },
    { ...valid, mode: "subscription" },
    { ...valid, currency: "dkk" },
    { ...valid, metadata: { ...valid.metadata, internalTestPromotion: "promo_other" } },
    { ...valid, metadata: { ...valid.metadata, country: "FI" } },
    { ...valid, metadata: { ...valid.metadata, product: "other" } },
  ];
  for (const session of invalid) {
    assert.equal(isApprovedZeroTotalTestSession(session), false);
    await assert.rejects(fulfilOrderSession(session));
  }

  const ordinary = { ...valid, amount_total: 7900, payment_status: "paid", metadata: { ...valid.metadata } };
  delete ordinary.metadata.internalTestPromotion;
  assert.equal(isApprovedZeroTotalTestSession(ordinary), false);
  t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify({ run_id: "a".repeat(32), key: "exp_fixture" }), { status: 200 }));
  assert.deepEqual(await fulfilOrderSession(ordinary), { runId: "a".repeat(32), key: "exp_fixture" });
});

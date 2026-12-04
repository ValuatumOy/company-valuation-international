import assert from "node:assert/strict";
import test from "node:test";
import { checkoutOrigin, fulfilOrderSession, inputMetadata, orderNotices, readInput, selectedCompanyReady, productTag } from "../src/lib/orders.ts";

test("checkout returns to the configured or stable production hostname", () => {
  const settings = {
    ORDER_SITE_URL: "",
    VERCEL_ENV: "production",
    VERCEL_PROJECT_PRODUCTION_URL: "company-valuation-international.vercel.app",
    VERCEL_URL: "company-valuation-international-build.vercel.app",
  };
  const previous = Object.fromEntries(Object.keys(settings).map(key => [key, process.env[key]]));
  try {
    Object.assign(process.env, settings);
    assert.equal(checkoutOrigin(), "https://company-valuation-international.vercel.app");
    process.env.ORDER_SITE_URL = "https://company-valuation.com/";
    assert.equal(checkoutOrigin(), "https://company-valuation.com");
    delete process.env.ORDER_SITE_URL;
    process.env.VERCEL_ENV = "preview";
    assert.equal(checkoutOrigin(), "https://company-valuation-international-build.vercel.app");
    process.env.VERCEL_ENV = "production";
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    assert.throws(checkoutOrigin, /Order site URL is not configured/);
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("order context survives Stripe metadata chunks, including Unicode", () => {
  const text = "Yritys 😀 " .repeat(600);
  const metadata = inputMetadata(text);
  assert.equal(readInput(metadata), Array.from(text).slice(0, 4000).join(""));
  assert.ok(Object.values(metadata).every(value => Array.from(value).length <= 500));
});

test("readiness binds source FID, plain CVR and native currency before payment", async () => {
  const original = globalThis.fetch;
  const ready = { fid: 349862, company_code: "24256790K", company_name: "Novo Nordisk A/S", eligible: true, currency: "DKK" };
  try {
    globalThis.fetch = async () => Response.json(ready);
    assert.deepEqual(await selectedCompanyReady("DK", 349862, "24256790"), ready);
    for (const change of [{ fid: 1 }, { company_code: "13590400" }, { currency: "USD" }, { currency: "SEK" }, { eligible: false }]) {
      globalThis.fetch = async () => Response.json({ ...ready, ...change });
      await assert.rejects(selectedCompanyReady("DK", 349862, "24256790"));
    }
  } finally { globalThis.fetch = original; }
});

test("Swedish readiness binds the hyphenated organisation number and SEK", async () => {
  const original = globalThis.fetch;
  const ready = { fid: 52623, company_code: "556983-9805", company_name: "Husqvarna Stockholm Aktiebolag", eligible: true, currency: "SEK" };
  let url;
  try {
    globalThis.fetch = async (requested) => { url = new URL(requested); return Response.json(ready); };
    assert.deepEqual(await selectedCompanyReady("SE", 52623, "556983-9805"), ready);
    assert.equal(url.searchParams.get("country"), "SE");
    for (const change of [{ company_code: "5569839805" }, { currency: "EUR" }, { currency: "DKK" }]) {
      globalThis.fetch = async () => Response.json({ ...ready, ...change });
      await assert.rejects(selectedCompanyReady("SE", 52623, "556983-9805"));
    }
  } finally { globalThis.fetch = original; }
});

test("only a paid order-country session with an identified company reaches delivery", async () => {
  const original = globalThis.fetch;
  const session = { id: "cs_test_fixture", payment_status: "paid", customer_details: { email: "buyer@example.com" }, metadata: { product: productTag, country: "DK", reportLanguage: "en", reportCurrency: "DKK", businessId: "24256790", fid: "349862", companyName: "Novo Nordisk A/S", ...inputMetadata("Company context") } };
  const swedish = { ...session, metadata: { ...session.metadata, country: "SE", reportCurrency: "SEK", businessId: "556983-9805", fid: "52623", companyName: "Husqvarna Stockholm Aktiebolag" } };
  let calls = 0, payload;
  try {
    globalThis.fetch = async (_url, init) => { calls++; payload = JSON.parse(init.body); return Response.json({ run_id: "a".repeat(32), key: "exp_fixture" }); };
    for (const change of [{ payment_status: "unpaid" }, { metadata: { ...session.metadata, country: "FI" } }, { metadata: { ...session.metadata, country: "NO" } }, { metadata: { ...session.metadata, reportCurrency: "USD" } }, { metadata: { ...session.metadata, fid: "invalid" } }, { metadata: { ...swedish.metadata, reportCurrency: "DKK" } }, { metadata: { ...swedish.metadata, businessId: "5569839805" } }]) await assert.rejects(fulfilOrderSession({ ...session, ...change }));
    assert.equal(calls, 0);
    assert.deepEqual(await fulfilOrderSession(session), { runId: "a".repeat(32), key: "exp_fixture" });
    assert.equal(calls, 1);
    assert.deepEqual(payload, { country: "DK", report_language: "en", business_id: "24256790", fid: 349862, company_name: "Novo Nordisk A/S", email: "buyer@example.com", user_input: "Company context", stripe_session_id: "cs_test_fixture", mode: "forecast", website: "" });
    await fulfilOrderSession(swedish);
    assert.equal(payload.country, "SE");
    assert.equal(payload.business_id, "556983-9805");
    assert.equal(payload.fid, 52623);
  } finally { globalThis.fetch = original; }
});

test("short history and a negative cash-flow value are disclosed before payment", () => {
  const base = { fid: 52623, company_code: "556983-9805", company_name: "Husqvarna Stockholm Aktiebolag", eligible: true, currency: "SEK" };
  assert.deepEqual(orderNotices({ ...base, actual_years: [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025], negative_equity: false }), []);
  const notices = orderNotices({ ...base, actual_years: [2024, 2025], negative_equity: true });
  assert.equal(notices.length, 2);
  assert.match(notices[0], /Only 2 financial years are available for this company \(2024–2025\)/);
  assert.match(notices[1], /equity value of 0/);
  assert.match(orderNotices({ ...base, actual_years: [2025] })[0], /Only one financial year is available for this company \(2025\)/);
});

test("each order country accepts English and its own report language only", async () => {
  const { acceptsLanguage } = await import("../src/lib/order-countries.ts");
  assert.equal(acceptsLanguage("DK", "da"), true);
  assert.equal(acceptsLanguage("SE", "sv"), true);
  assert.equal(acceptsLanguage("DK", "en"), true);
  assert.equal(acceptsLanguage("DK", "sv"), false);
  assert.equal(acceptsLanguage("SE", "fi"), false);
  assert.equal(acceptsLanguage("SE", undefined), false);
});

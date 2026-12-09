import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { checkPage } from "lintapple";

const base = process.env.CHECK_BASE_URL || "http://localhost:3000";
const policy = JSON.parse(await readFile("ui-policy.json", "utf8"));
const screenshots = process.env.SCREENSHOT_DIR;
const browser = await chromium.launch();
try {
  for (const viewport of policy.viewports) {
    const page = await browser.newPage({ viewport, colorScheme: "light" });
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
      true,
      `${viewport.width}px: horizontal page overflow`,
    );
    if (viewport.width < 801) {
      await page
        .getByRole("button", { name: "Open navigation", exact: true })
        .click();
      assert.equal(
        await page
          .getByRole("navigation", { name: "Mobile navigation", exact: true })
          .isVisible(),
        true,
      );
      await page
        .getByRole("navigation", { name: "Mobile navigation", exact: true })
        .getByRole("link", { name: "Guides", exact: true })
        .click();
      await page.waitForURL(`${base}/resources`);
      assert.equal(
        await page
          .getByRole("navigation", { name: "Mobile navigation", exact: true })
          .count(),
        0,
      );
      await page.goto(base);
    }
    // The country choice is on the first screen.
    for (const card of await page.locator(".country-card").all()) {
      const box = await card.boundingBox();
      assert.ok(box.y + box.height <= viewport.height, `${viewport.width}px: country choice below the first screen`);
    }
    const closingAction = page.locator(".closing-cta").getByRole("link", { name: "Choose a country", exact: true });
    await closingAction.scrollIntoViewIfNeeded();
    assert.ok(await page.locator("#solutions").evaluate((el) => el.getBoundingClientRect().top < -1000));
    await closingAction.click();
    await page.waitForFunction(() => Math.abs(document.querySelector("#solutions").getBoundingClientRect().top - 100) < 10);
    assert.equal(await page.locator(".hero-reports").getAttribute("href"), "/sample-report");
    await page
      .locator("details")
      .filter({ hasText: "Which countries are supported?" })
      .locator("summary")
      .click();
    assert.match(
      await page.locator("details[open]").innerText(),
      /PDF upload and manual input/,
    );
    assert.equal(await page.locator("details[open]").count(), 1);
    const audit = await checkPage(page, policy);
    assert.equal(
      audit.findings.length,
      0,
      `${viewport.width}px: ${audit.findings.map((f) => `${f.rule}: ${f.message}`).join("\n")}`,
    );
    if (screenshots && [375, 1440].includes(viewport.width)) {
      await mkdir(screenshots, { recursive: true });
      await page.screenshot({
        path: path.join(screenshots, `homepage-${viewport.width}.png`),
        fullPage: true,
      });
      await page.goto(base);
      await page.screenshot({
        path: path.join(screenshots, `hero-${viewport.width}.png`),
      });
    }
    await page.goto(`${base}/business-purchase-offer-calculator`, { waitUntil: "networkidle" });
    const offerPageUrl = page.url();
    const storageBefore = await page.evaluate(() => JSON.stringify({
      local: Object.keys(localStorage),
      session: Object.keys(sessionStorage),
    }));
    const amountRequests = [];
    page.on("request", (request) => amountRequests.push(`${request.url()}\n${request.postData() || ""}`));
    const offer = page.locator('input[name="offeredAmount"]');
    const ebitda = page.locator('input[name="adjustedEbitda"]');
    const cash = page.locator('input[name="cash"]');
    const debt = page.locator('input[name="interestBearingDebt"]');
    await offer.fill("1000000");
    await ebitda.fill("200000");
    await cash.fill("100000");
    await debt.fill("300000");
    let breakdown = await page.locator(".calculator-summary").innerText();
    assert.match(breakdown, /Net debt\s*-?200,000/);
    assert.match(breakdown, /Enterprise value\s*1,200,000/);
    assert.match(breakdown, /Equity value\s*1,000,000/);
    assert.match(breakdown, /EV\/EBITDA\s*6\.00×/);
    assert.equal(await page.locator(".calculator-bridge h3").innerText(), "Equity value to enterprise value");
    assert.match(await page.locator(".calculator-equation").innerText(), /1,000,000 \+ 300,000 − 100,000 = 1,200,000/);
    assert.equal(await page.locator(".calculator-equation").count(), 1);
    assert.equal(await page.locator(".calculator-next-steps a").nth(0).getAttribute("href"), "/order/denmark");
    assert.equal(await page.locator(".calculator-next-steps a").nth(1).getAttribute("href"), "/order/sweden");
    assert.match(await page.locator(".calculator-next-steps a").nth(0).innerText(), /Denmark · €79/);
    assert.match(await page.locator(".calculator-next-steps a").nth(1).innerText(), /Sweden · €79/);
    assert.equal(await page.locator(".calculator-next-steps a").nth(5).getAttribute("href"), "/company-valuation-calculator");
    assert.equal(await ebitda.getAttribute("type"), "text", "signed EBITDA stays usable on mobile keyboards");

    await page.getByRole("radio", { name: /Enterprise value before net debt/ }).check();
    await offer.fill("1200000");
    breakdown = await page.locator(".calculator-summary").innerText();
    assert.match(breakdown, /Enterprise value\s*1,200,000/);
    assert.match(breakdown, /Equity value\s*1,000,000/);
    assert.equal(await page.locator(".calculator-bridge h3").innerText(), "Enterprise value to equity value");
    assert.match(await page.locator(".calculator-equation").innerText(), /1,200,000 − 300,000 \+ 100,000 = 1,000,000/);

    await page.getByRole("radio", { name: /Price for 100% of the shares/ }).check();
    await offer.fill("1000000");
    await ebitda.fill("100000");
    await cash.fill("300000");
    await debt.fill("100000");
    breakdown = await page.locator(".calculator-summary").innerText();
    assert.match(breakdown, /Net debt\s*-200,000/);
    assert.match(breakdown, /Enterprise value\s*800,000/);
    assert.match(breakdown, /Equity value\s*1,000,000/);
    assert.match(breakdown, /EV\/EBITDA\s*8\.00×/);

    await ebitda.fill("-100000");
    assert.match(await page.locator(".calculator-summary").innerText(), /EV\/EBITDA\s*Not shown/);
    assert.match(await page.locator(".calculator-result").innerText(), /Adjusted EBITDA is not above zero/);
    await ebitda.fill("0");
    assert.match(await page.locator(".calculator-result").innerText(), /Adjusted EBITDA is not above zero/);

    await offer.fill("50");
    await ebitda.fill("100");
    await cash.fill("100");
    await debt.fill("0");
    assert.match(await page.locator(".calculator-summary").innerText(), /Enterprise value\s*-50/);
    assert.match(await page.locator(".calculator-result").innerText(), /implied enterprise value is below zero/);
    assert.match(await page.locator(".calculator-result").innerText(), /Enterprise value is negative/);

    await offer.fill("-1");
    assert.match(await page.locator(".calculator-result").innerText(), /must be zero or more/);
    assert.equal(new URL(page.url()).pathname, new URL(offerPageUrl).pathname);
    assert.equal(new URL(page.url()).search, "");
    assert.equal(new URL(page.url()).hash, "");
    assert.equal(await page.evaluate(() => JSON.stringify({
      local: Object.keys(localStorage),
      session: Object.keys(sessionStorage),
    })), storageBefore);
    const sentAmounts = ["1000000", "200000", "300000", "1200000", "-100000", "9e307"];
    assert.equal(amountRequests.some((request) => sentAmounts.some((amount) => request.includes(amount))), false);
    const calculatorAudit = await checkPage(page, policy);
    assert.equal(
      calculatorAudit.findings.length,
      0,
      `${viewport.width}px: offer calculator accessibility findings: ${calculatorAudit.findings.map((f) => `${f.rule}: ${f.message}`).join("\n")}`,
    );
    await page.goto(`${base}/contact-international`);
    assert.equal(
      await page.locator("form").evaluate((form) => form.checkValidity()),
      false,
    );
    await page.getByLabel("Your name", { exact: true }).fill("Example Visitor");
    await page
      .getByLabel("Your email", { exact: true })
      .fill("visitor@example.com");
    await page.getByLabel("Country", { exact: true }).fill("Germany");
    await page.getByLabel("Company to value", { exact: true }).fill("Example GmbH");
    assert.equal(
      await page.locator("form").evaluate((form) => form.checkValidity()),
      true,
    );
    assert.equal(
      await page
        .getByRole("button", { name: "Prepare email", exact: true })
        .isVisible(),
      true,
    );
    assert.match(
      await page.locator("form").innerText(),
      /Review and send it there/,
    );
    // No contact submission or external service interaction.
    const contactAudit = await checkPage(page, policy);
    assert.equal(
      contactAudit.findings.length,
      0,
      `${viewport.width}px: contact form accessibility findings`,
    );
    await page.close();
  }
  const pdfPage = await browser.newPage();
  const putBodies = [];
  const brregPaths = [];
  await pdfPage.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === "/api/order/norway/search")
      return route.fulfill({ json: { companies: [{ fid: 955497643, company_name: "Norwegian test company", company_code: "955497643" }] } });
    if (url.origin === new URL(base).origin) return route.continue();
    if (url.hostname.endsWith(".lambda-url.eu-west-1.on.aws"))
      return route.fulfill({ json: { sessionId: "check-session", uploadUrl: "https://upload.example/file.pdf", s3Key: "k" } });
    if (url.hostname === "upload.example") {
      putBodies.push(route.request().method());
      return route.fulfill({ status: 200, headers: { "Access-Control-Allow-Origin": "*" } });
    }
    if (url.hostname === "pdfanalysis.valuatum.com") return route.fulfill({ body: "registration" });
    if (url.hostname === "data.brreg.no") {
      brregPaths.push(url.pathname);
      const cors = { "Access-Control-Allow-Origin": "*" };
      if (url.pathname.endsWith("/000000000/aar")) return route.fulfill({ status: 404, headers: cors });
      if (url.pathname.endsWith("/aar")) return route.fulfill({ json: ["2024", "2025"], headers: cors });
      return route.fulfill({ body: "%PDF-1.4", headers: { ...cors, "Content-Type": "application/pdf" } });
    }
    return route.abort();
  });
  await pdfPage.goto(`${base}/solutions/pdf-based-company-valuation`, { waitUntil: "networkidle" });
  await pdfPage.locator(".pdf-drop input").setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("x") });
  assert.equal(await pdfPage.locator(".pdf-drop-error").innerText(), "Choose a PDF file.");
  const dropped = await pdfPage.evaluateHandle(() => {
    const data = new DataTransfer();
    data.items.add(new File(["%PDF-1.4"], "statement.pdf", { type: "application/pdf" }));
    return data;
  });
  await pdfPage.dispatchEvent(".pdf-drop", "drop", { dataTransfer: dropped });
  await pdfPage.waitForURL(/pdfanalysis\.valuatum\.com.*uploadSession=check-session/);
  assert.deepEqual(putBodies, ["PUT"]);
  await pdfPage.goto(`${base}/solutions/norwegian-company-valuation`, { waitUntil: "networkidle" });
  const orgnr = pdfPage.getByRole("searchbox", { name: "Company name or organisation number", exact: true });
  const getAccounts = pdfPage.getByRole("button", { name: "Get latest accounts", exact: true });
  await orgnr.fill("12345");
  await pdfPage.getByText("Enter the nine-digit organisation number.", { exact: true }).waitFor();
  assert.equal(await getAccounts.count(), 0);
  await orgnr.fill("000000000");
  await getAccounts.click();
  const registerError = pdfPage.locator(".order-error", { hasText: "No published accounts" });
  await registerError.waitFor();
  assert.equal(await registerError.getByRole("link", { name: /Request a quote/ }).getAttribute("href"), "/contact-international?country=Norway&identifier=000000000");
  await orgnr.fill("Norwegian test");
  await pdfPage.getByRole("button", { name: /Norwegian test company/ }).click();
  await getAccounts.click();
  await pdfPage.waitForURL(/pdfanalysis\.valuatum\.com.*uploadSession=check-session/);
  assert.ok(brregPaths.some((p) => p.endsWith("/955497643/2025")), `latest year fetched: ${brregPaths}`);
  assert.deepEqual(putBodies, ["PUT", "PUT"]);
  await pdfPage.close();
  console.log(
    `Passed: offer value directions, net cash, signed and zero EBITDA, negative values, order links and privacy checks; PDF drop, Norwegian register, navigation, contact validation and lintapple at ${policy.viewports.map((v) => v.width).join(", ")}px.`,
  );
} finally {
  await browser.close();
}

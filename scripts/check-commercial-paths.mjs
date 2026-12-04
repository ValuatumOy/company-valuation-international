import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { checkPage } from "lintapple";
import { sitemapUrls } from "./check-site.mjs";

const base = process.env.CHECK_BASE_URL || "http://localhost:3000";
const orderLinksEnabled = process.env.ORDER_LINKS_ENABLED === "1";
const policy = JSON.parse(await readFile("ui-policy.json", "utf8"));
const screenshots = process.env.SCREENSHOT_DIR;
const jyskPdf = "/reports/jysk-as-english-example.pdf";
const nvidiaPdf = "/reports/nvidia-english-example.pdf";
for (const pdf of [jyskPdf, nvidiaPdf]) {
  const pdfResponse = await fetch(`${base}${pdf}`);
  assert.equal(pdfResponse.status, 200, `${pdf}: example PDF must be served locally`);
  assert.match(pdfResponse.headers.get("content-type") || "", /^application\/pdf(?:;|$)/i);
  assert.equal(Buffer.from(await pdfResponse.arrayBuffer()).subarray(0, 5).toString("ascii"), "%PDF-", `${pdf}: PDF magic`);
}
const browser = await chromium.launch({ channel: "chromium" });
try {
  const page = await browser.newPage();
  await page.context().route("**/*", (route) =>
    new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort(),
  );
  const companyMatches = {
    denmark: { fid: 133268, company_name: "JYSK A/S", company_code: "13590400" },
    sweden: { fid: 1, company_name: "AB Alvar Ericssons Eftr.", company_code: "556586-5986" },
    norway: { fid: 923609016, company_name: "EQUINOR ASA", company_code: "923609016" },
  };
  await page.route("**/api/order/*/search?*", (route) => {
    const url = new URL(route.request().url());
    const match = companyMatches[url.pathname.split("/")[3]];
    const query = url.searchParams.get("q").toLowerCase();
    const companies = match.company_name.toLowerCase().includes(query) ? [match] : [];
    return route.fulfill({ json: { companies } });
  });
  const urls = sitemapUrls(await (await fetch(`${base}/sitemap.xml`)).text());
  for (const url of urls) {
    await page.goto(`${base}${new URL(url).pathname}`, { waitUntil: "domcontentloaded" });
    const hrefs = await page.locator("a[href]").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    for (const href of hrefs) {
      assert.doesNotMatch(href, /valuation-finland\.valuatum\.com|luottoriskit\.fi|nokiavaluationreport/, `${url}: obsolete Finnish customer destination`);
      assert.ok(!href.startsWith("/contact-finland") && !href.startsWith("/solutions/finnish-company-valuation"), `${url}: Finnish action must lead to arvonmaaritys.fi`);
    }
  }
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base);
    const countryCard = (name) => page.locator(".country-card").filter({ has: page.getByRole("heading", { name, exact: true }) });
    assert.equal(await countryCard("Finland").getAttribute("href"), "https://arvonmaaritys.fi/");
    for (const [country, adjective, prefix] of [["Denmark", "Danish", "Jys"], ["Sweden", "Swedish", "Alvar Eric"]]) {
      const slug = country.toLowerCase();
      const company = companyMatches[slug];
      const target = orderLinksEnabled
        ? `/order/${slug}`
        : `/solutions/${adjective.toLowerCase()}-company-valuation#company-search`;
      assert.equal(await countryCard(country).getAttribute("href"), target);
      await countryCard(country).click();
      await page.waitForURL(`${base}${target}`);
      if (!orderLinksEnabled) {
        const search = page.getByRole("searchbox", { name: /Company name or/ });
        await search.fill(prefix);
        const suggestion = page.getByRole("list", { name: "Matching companies" }).getByRole("button", { name: new RegExp(prefix, "i") });
        await suggestion.waitFor();
        await search.press("ArrowDown");
        assert.equal(await suggestion.evaluate((button) => button === document.activeElement), true);
        await suggestion.press("Enter");
        const request = page.getByRole("link", { name: "Request a quote for this company", exact: true });
        await request.click();
        await page.waitForURL((url) => url.pathname === "/contact-international" && url.searchParams.get("country") === country);
        assert.equal(await page.getByLabel("Country", { exact: true }).inputValue(), country);
        assert.equal(await page.getByLabel("Company to value", { exact: true }).inputValue(), company.company_name);
        assert.equal(await page.getByLabel("Company identifier (optional)", { exact: true }).inputValue(), company.company_code);
      }
      await page.goto(base);
    }
    const norway = "/solutions/norwegian-company-valuation#company-search";
    assert.equal(await countryCard("Norway").getAttribute("href"), norway);
    assert.equal(await page.getByRole("link", { name: "Norwegian companies", exact: true }).getAttribute("href"), norway.split("#")[0]);
    await countryCard("Norway").click();
    await page.waitForURL(`${base}${norway}`);
    await page.waitForFunction(() => {
      const form = document.querySelector("#company-search form");
      return form && form.getBoundingClientRect().bottom <= window.innerHeight
        && form.getBoundingClientRect().top >= 0;
    });
    const norwegianSearch = page.getByRole("searchbox", { name: "Company name or organisation number" });
    assert.equal(await norwegianSearch.isVisible(), true);
    await norwegianSearch.fill("Equino");
    await page.getByRole("button", { name: /EQUINOR ASA/ }).click();
    assert.equal(await norwegianSearch.inputValue(), companyMatches.norway.company_name);
    assert.equal(await page.getByRole("button", { name: "Get latest accounts" }).isVisible(), true);

    await page.goto(`${base}/sample-report`);
    for (const [company, pdf] of [["Harvia Oyj", "https://arvonmaaritys.fi/samples/harvia-oyj.pdf"], ["Gofore Oyj", "https://arvonmaaritys.fi/samples/gofore-oyj.pdf"], ["Fiskars Oyj Abp", "https://arvonmaaritys.fi/samples/fiskars-oyj-abp.pdf"], ["JYSK A/S", jyskPdf], ["NVIDIA Corporation", nvidiaPdf]]) {
      const reportLink = page.locator(".company-example").filter({ hasText: company });
      assert.equal(await reportLink.getAttribute("href"), pdf);
      assert.equal(await reportLink.getAttribute("target"), "_blank");
      assert.match(await reportLink.getAttribute("rel"), /\bnoopener\b/);
      if (!pdf.startsWith("/")) continue;
      const popupPromise = page.waitForEvent("popup");
      await reportLink.click();
      const popup = await popupPromise;
      await popup.waitForURL(`${base}${pdf}`);
      await popup.close();
    }
    for (const [company, country] of [["JYSK A/S", "Denmark"], ["NVIDIA Corporation", "United States"]]) {
      await page.goto(`${base}/contact-international?country=${encodeURIComponent(country)}&company=${encodeURIComponent(company)}`);
      await page.getByLabel("Company to value", { exact: true }).waitFor();
      assert.equal(await page.getByLabel("Country", { exact: true }).inputValue(), country);
      assert.equal(await page.getByLabel("Company to value", { exact: true }).inputValue(), company);
      await page.getByLabel("Your name", { exact: true }).fill("Example Visitor");
      await page.getByLabel("Your email", { exact: true }).fill("visitor@example.com");
      await page.getByLabel("Company identifier (optional)", { exact: true }).fill("EXAMPLE-ID");
      assert.equal(await page.locator("form").evaluate((form) => form.checkValidity()), true);
      assert.deepEqual(await page.locator("form").evaluate((form) => {
        const data = new FormData(form);
        return [data.get("country"), data.get("targetCompany"), data.get("identifier")];
      }), [country, company, "EXAMPLE-ID"]);
      // No form submission, messages or live report generation.
    }
    await page.goto(`${base}/contact-international?country=Norway&identifier=955497643`);
    await page.getByLabel("Company to value", { exact: true }).waitFor();
    assert.equal(await page.getByLabel("Country", { exact: true }).inputValue(), "Norway");
    assert.equal(await page.getByLabel("Company identifier (optional)", { exact: true }).inputValue(), "955497643");
    for (const route of ["/", "/sample-report", "/contact-international?country=Denmark&company=JYSK%20A%2FS", "/contact-international?country=United%20States&company=NVIDIA%20Corporation", "/solutions/finnish-company-valuation", "/contact-finland", "/solutions/danish-company-valuation", "/solutions/swedish-company-valuation", "/solutions/norwegian-company-valuation", "/solutions/international-company-valuation", "/solutions/manual-data-input-company-valuation", "/solutions/pdf-based-company-valuation", "/support", "/support/faq"]) {
      await page.goto(`${base}${route}`);
      await page.evaluate(() => document.fonts.ready);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${width}px ${route}: overflow`);
      if (route === "/contact-finland") assert.equal(await page.locator("form").count(), 0);
      const audit = await checkPage(page, policy);
      assert.equal(audit.findings.length, 0, `${width}px ${route}: ${JSON.stringify(audit.findings)}`);
      if (screenshots && route === "/sample-report" && width !== 768) {
        await mkdir(screenshots, { recursive: true });
        await page.locator("#company-examples").screenshot({ path: path.join(screenshots, `company-examples-${width}.png`) });
      }
    }
  }
  console.log(`Passed: country navigation, country request prefills, Norwegian account form, Finnish destinations on all ${urls.length} pages, five sample report links, JYSK/NVIDIA PDF popups, and lintapple at 320/375/768/1440px.`);
} finally {
  await browser.close();
}

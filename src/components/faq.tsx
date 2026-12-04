import { countryOrderLinksEnabled } from "@/lib/site";

export const homeFaqs = [
  {
    q: "Which countries are supported?",
    a: countryOrderLinksEnabled
      ? "Order online for eligible Danish and Swedish companies. For Norway, we fetch published accounts and your first report is free with an account. Finnish reports are ordered at arvonmaaritys.fi. For any other country, request a quote. PDF upload and manual input are open to companies in any country."
      : "Search for a Danish or Swedish company and request a quote. For Norway, we fetch published accounts and your first report is free with an account. Finnish reports are ordered at arvonmaaritys.fi. For any other country, request a quote. PDF upload and manual input are open to companies in any country.",
  },
  {
    q: "What does a valuation cost?",
    a: countryOrderLinksEnabled
      ? "An online report for an eligible Danish or Swedish company costs €79 including applicable VAT. Other international reports are quoted within one business day and paid by invoice. Your first report from a PDF statement is free with an account. Finnish prices are shown at arvonmaaritys.fi."
      : "We quote English reports within one business day, and you pay by invoice after accepting. Your first report from a PDF statement is free with an account. Finnish prices are shown at arvonmaaritys.fi.",
  },
  {
    q: "What if my company is not found?",
    a: "Search with the full legal name or the registration number first. Company data does not cover every company, and some companies have no published accounts. You can still request a quote, upload a financial statement PDF or enter the figures yourself.",
  },
  {
    q: "Can I change the forecasts and assumptions?",
    a: countryOrderLinksEnabled
      ? "Yes. For an online order, you edit the revenue and operating-profit forecast before the report is created. In the PDF and manual services, you can also change growth, discount rates and multiples."
      : "In the PDF and manual services, you can change the forecasts, growth, discount rates and multiples. For a quoted report, tell us about your assumptions in the request.",
  },
  {
    q: "Which valuation methods do you use?",
    a: "Discounted cash flow (DCF) is the main method in the sample reports. The tools also support multiples, peer comparisons and asset-based approaches where the data allows. The methods guide explains when each is useful.",
  },
  {
    q: "How reliable is the result?",
    a: "It depends on the financial data and the assumptions. A valuation is an estimate, not a guaranteed sale price. Check the source figures and test the assumptions that matter for your decision.",
  },
];

export function Faq({ items = homeFaqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.q} name="home-faq">
          <summary>
            <span>{item.q}</span>
            <i aria-hidden="true">
              <span />
              <span />
            </i>
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

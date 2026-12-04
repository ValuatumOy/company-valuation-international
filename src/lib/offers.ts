import { countryOrderLinksEnabled, serviceLinks } from "./site.ts";

export type Offer = { provide: string; price: string; receive: string };

const quote = {
  price: "We send a quote within one business day. You pay by invoice after you accept it.",
  receive: "English PDF report, 2–3 business days after you accept the quote.",
};
const pdfTool = "Valuation report in our PDF service. Its layout differs from the sample reports.";

const online = {
  price: "€79 including applicable VAT, paid online in euros before the report starts.",
  receive: "English report online and as a PDF, after you review the forecast.",
};

export const offers: Record<"DK" | "SE" | "NO" | "FI" | "pdf" | "manual" | "other", Offer> = {
  DK: { provide: `Company name or CVR number.${countryOrderLinksEnabled ? " The company must have published revenue." : ""}`, ...(countryOrderLinksEnabled ? online : quote) },
  SE: { provide: "Company name or organisation number.", ...(countryOrderLinksEnabled ? online : quote) },
  NO: {
    provide: "Company name or organisation number. The company must have published accounts.",
    price: "First report free. You need an account to open it.",
    receive: pdfTool,
  },
  FI: {
    provide: "Company name.",
    price: "Shown at arvonmaaritys.fi.",
    receive: "Finnish report from arvonmaaritys.fi.",
  },
  pdf: {
    provide: "A financial statement PDF, up to 20 MB.",
    price: "First report free. You need an account to open it.",
    receive: pdfTool,
  },
  manual: {
    provide: "Income statement and balance sheet figures.",
    price: "Free option available. You need an account.",
    receive: "Forecasts, valuation and report in Valuatum Estimator. Its layout differs from the sample reports.",
  },
  other: { provide: "Company name and country.", ...quote },
};

export const countryLinks = {
  DK: countryOrderLinksEnabled ? "/order/denmark" : "/solutions/danish-company-valuation#company-search",
  SE: countryOrderLinksEnabled ? "/order/sweden" : "/solutions/swedish-company-valuation#company-search",
  NO: serviceLinks.norway,
  FI: serviceLinks.finland,
};

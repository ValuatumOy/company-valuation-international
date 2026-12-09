import { companyFacts, countryOrderLinksEnabled, serviceLinks } from "../lib/site.ts";

export type ContentSection = {
  id: string;
  /** FAQ heading this question belongs to. */
  group?: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
  facts?: [label: string, value: string][];
  image?: { src: string; alt: string };
  video?: { id: string; title: string };
  diagram?: "methods" | "selection" | "pdf-process";
};

export type ContentPage = {
  path: string;
  title: string;
  description: string;
  intro: string;
  sections: ContentSection[];
  related?: string[];
  kind?: "guide" | "solution" | "company" | "support";
  orderCountry?: "DK" | "SE" | "NO";
};

export const contentPages: ContentPage[] = [
  {
    path: "/support",
    title: "Support",
    description:
      "Help with online orders, quotes, PDF uploads and Valuatum Estimator: which address to write to, and what to include in your message.",
    intro:
      "Most questions about ordering, data and results are answered in the FAQ. If yours is not, email us.",
    sections: [
      {
        id: "contact",
        title: "Contact us",
        bullets: [
          "Order, quote or report: company-valuation@valuatum.com. Include the company name and your payment or order reference.",
          "PDF service or Valuatum Estimator: estimator@valuatum.com. Include what you uploaded or entered, what happened, and a screenshot if you can.",
        ],
        links: [
          { label: "Email about an order or quote", href: "mailto:company-valuation@valuatum.com" },
          { label: "Email about the PDF service or Estimator", href: "mailto:estimator@valuatum.com" },
          { label: "Read the FAQ", href: "/support/faq" },
        ],
      },
      {
        id: "before-you-contact-support",
        title: "If a result looks wrong",
        bullets: [
          "Compare the figures with the source statement, especially if they came from a PDF.",
          "Review the growth, margin and discount-rate assumptions.",
          "Compare the results of different methods.",
        ],
      },
    ],
    kind: "support",
    related: [
      "/resources/company-valuation/methods",
      "/solutions/manual-data-input-company-valuation/user-manual",
      "/privacy-policy",
    ],
  },
  {
    path: "/support/faq",
    title: "Company valuation FAQ",
    description:
      "Answers about choosing a valuation, prices, PDF uploads, valuation methods, editable assumptions and how to read the result.",
    intro:
      "Answers about choosing a valuation, prices, data and results.",
    sections: [
      {
        group: "Choosing and ordering",
        id: "which-valuation-workflow-should-i-choose",
        title: "Which valuation should I choose?",
        bullets: [
          "Start with the company’s country. Denmark, Sweden, Norway and Finland have their own pages.",
          "For any other country, request a quote with the company name.",
          "If you have the financial statements as a PDF, upload them.",
          "If you have the figures, enter them in Valuatum Estimator.",
        ],
        links: [
          { label: "Denmark", href: "/solutions/danish-company-valuation" },
          { label: "Sweden", href: "/solutions/swedish-company-valuation" },
          { label: "Norway", href: "/solutions/norwegian-company-valuation" },
          { label: "Finland", href: "https://arvonmaaritys.fi/" },
          { label: "Another country", href: "/contact-international" },
          { label: "PDF statement", href: "/solutions/pdf-based-company-valuation" },
          { label: "Your own figures", href: "/solutions/manual-data-input-company-valuation" },
        ],
      },
      {
        group: "Choosing and ordering",
        id: "what-information-do-i-need-to-value-a-company",
        title: "What information do I need to value a company?",
        paragraphs: [
          "For a Danish, Swedish, Norwegian or Finnish company, the name is enough to start. For another country, send us the name and country. For the other services you need a financial statement PDF or the income statement and balance sheet figures.",
        ],
      },
      {
        group: "Choosing and ordering",
        id: "what-is-free-vs-paid-on-valuatum-tools",
        title: "What is free and what is paid?",
        bullets: [
          "PDF statement and Norwegian accounts: the first report is free with an account. The service shows later prices.",
          "Valuatum Estimator: the basic version has a free option.",
          countryOrderLinksEnabled
            ? "Denmark and Sweden: an online report for an eligible company costs €79 including applicable VAT."
            : "Denmark and Sweden: English reports are quoted. You pay by invoice after you accept.",
          "Other countries: we quote each report before any work starts.",
          "Finland: prices are shown at arvonmaaritys.fi.",
        ],
      },
      {
        group: "Choosing and ordering",
        id: "how-does-danish-company-valuation-work-if-i-don-t-have-financial-statements",
        title: "Can I value a Danish or Swedish company without its financial statements?",
        paragraphs: [
          "Yes, if the company’s accounts are in the data we use. Search by name or registration number. Coverage varies, and some companies have no usable accounts.",
        ],
        links: [
          { label: "Danish company valuation", href: "/solutions/danish-company-valuation" },
          { label: "Swedish company valuation", href: "/solutions/swedish-company-valuation" },
        ],
      },
      {
        group: "Choosing and ordering",
        id: "what-s-included-in-finnish-company-valuation",
        title: "How do I value a Finnish company?",
        paragraphs: [
          "Search for the company at arvonmaaritys.fi and order its report there. You can review the assumptions and the report in that service.",
        ],
        links: [
          { label: "Finnish company valuation", href: "https://arvonmaaritys.fi/" },
        ],
      },
      {
        group: "Choosing and ordering",
        id: "how-do-i-request-an-international-company-valuation",
        title: "How do I request a valuation for another country?",
        paragraphs: [
          "Send the company name and country. Within one business day, we tell you what data is available and send a quote. The English PDF report follows 2–3 business days after you accept.",
        ],
        links: [
          { label: "Request a quote", href: "/contact-international" },
        ],
      },
      {
        group: "PDF uploads and figures",
        id: "can-i-calculate-company-value-from-a-pdf-financial-statement",
        title: "Can I calculate company value from a PDF financial statement?",
        paragraphs: [
          "Yes. The PDF service extracts the figures and builds a forecast and valuation. Check the extracted figures before you use the report.",
        ],
        links: [
          { label: "Upload a PDF", href: "/solutions/pdf-based-company-valuation" },
        ],
      },
      {
        group: "PDF uploads and figures",
        id: "my-pdf-results-look-wrong-what-should-i-check-first",
        title: "What should I check if my PDF results look wrong?",
        paragraphs: [
          "Check revenue, operating profit and the balance sheet figures against the source statement. Scanned PDFs may need more manual review.",
        ],
      },
      {
        group: "PDF uploads and figures",
        id: "do-i-need-all-three-statements-income-statement-balance-sheet-cash-flow",
        title: "Do I need the income statement, balance sheet and cash flow statement?",
        paragraphs: [
          "You can start with partial figures and add more later. Missing figures can limit the methods you can use and the conclusions you can draw.",
        ],
      },
      {
        group: "PDF uploads and figures",
        id: "the-tool-won-t-open-i-m-stuck-on-login-what-should-i-try",
        title: "What should I do if I cannot open the tool or sign in?",
        paragraphs: [
          "Reload the page, turn off extensions that block pop-ups or scripts, or try another browser. If it still fails, email us the service name, your browser and a screenshot.",
        ],
        links: [
          { label: "estimator@valuatum.com", href: "mailto:estimator@valuatum.com" },
        ],
      },
      {
        group: "Methods and results",
        id: "what-valuation-methods-does-the-tool-support",
        title: "Which valuation methods are used?",
        paragraphs: [
          "The main methods are discounted cash flow (DCF) and comparison with other companies through multiples. The methods used depend on the company’s profitability and the available data.",
        ],
        links: [
          { label: "Valuation methods", href: "/resources/company-valuation/methods" },
        ],
      },
      {
        group: "Methods and results",
        id: "what-s-the-difference-between-dcf-and-multiples-valuation",
        title: "What is the difference between DCF and multiples?",
        paragraphs: [
          "DCF discounts expected future cash flows to today. Multiples compare the company’s earnings or revenue with market references. Comparing the two shows whether the forecast agrees with the market.",
        ],
      },
      {
        group: "Methods and results",
        id: "can-i-edit-assumptions-like-growth-rates-margins-and-discount-rates",
        title: "Can I edit growth, margins and discount rates?",
        paragraphs: [
          countryOrderLinksEnabled
            ? "Yes, in the PDF service and Valuatum Estimator. Change an assumption and run the valuation again to compare cases. In an online order for a Danish or Swedish company, you edit the revenue and operating-profit forecast before the report is created."
            : "Yes, in the PDF service and Valuatum Estimator. Change an assumption and run the valuation again to compare cases.",
        ],
      },
      {
        group: "Methods and results",
        id: "why-did-the-valuation-change-a-lot-after-adjusting-one-input",
        title: "Why did the valuation change a lot after one edit?",
        paragraphs: [
          "Growth and discount rates affect every forecast year and the terminal value, so a small change can move the result a lot.",
        ],
      },
      {
        group: "Methods and results",
        id: "what-do-i-get-at-the-end-just-a-number-or-a-valuation-report",
        title: "What does the valuation report include?",
        paragraphs: [
          "The report shows the estimate with the inputs, forecast and assumptions behind it. The contents vary by service and by the data available.",
        ],
        links: [
          { label: "Sample reports", href: "/sample-report" },
        ],
      },
      {
        group: "Methods and results",
        id: "is-an-online-company-valuation-accurate",
        title: "Is an online company valuation accurate?",
        paragraphs: [
          "It is an estimate. Its usefulness depends on how well the figures and assumptions reflect the business. The price a buyer and seller agree can differ.",
        ],
      },
      {
        group: "Data",
        id: "how-is-my-data-handled",
        title: "How is my data handled?",
        paragraphs: [
          "The privacy policy explains it. If you need to know what a particular service stores, email us and name the service.",
        ],
        links: [
          { label: "Privacy policy", href: "/privacy-policy" },
        ],
      },
    ],
    kind: "support",
    related: ["/support", "/contact-international"],
  },
  {
    path: "/about-us",
    title: "About Valuatum",
    description:
      "Valuatum Oy is a Finnish financial software company founded in 2000. Business ID, VAT number, address, history, services and contact details.",
    intro:
      "Valuatum Oy is a financial software company in Helsinki, Finland. Since 2000 we have built software for company valuation, credit risk and equity research.",
    sections: [
      {
        id: "what-we-do",
        title: "What we do",
        paragraphs: [
          "We provide financial software as a service and keep developing it. Our customers include credit institutions, investment banks and asset managers on five continents.",
        ],
      },
      {
        id: "services",
        title: "Our services",
        bullets: [
          "Company valuation reports in English, Danish and Swedish, on this website.",
          "Valuatum Estimator, for building a valuation from your own figures.",
          "Arvonmaaritys.fi, for Finnish valuation reports.",
          "CreditReports.dk, for company information and credit reports in Denmark.",
          "Kreditrisker.se, for company credit information in Sweden.",
          "Platforms for credit risk analysis and equity research teams.",
        ],
        links: [
          { label: "All products at Valuatum.com", href: "https://www.valuatum.com/products/" },
        ],
      },
      {
        id: "history",
        title: "History and management",
        paragraphs: [
          "Esa Mäkeläinen, our CEO, founded the company in 2000 after working in credit risk analysis at Merita Bank, equity analysis at Nordea Securities and value-based management consulting.",
          "The company was registered on 15 May 2000 as E-Research Oy and has been called Valuatum Oy since 13 November 2000.",
        ],
        links: [{ label: "Management", href: "https://www.valuatum.com/management/" }],
      },
      {
        id: "company-details",
        title: "Company details",
        facts: companyFacts,
        links: [
          { label: "Finnish Business Information System (YTJ)", href: "https://tietopalvelu.ytj.fi/yritys/1612398-8" },
        ],
      },
      {
        id: "references",
        title: "Reference customers",
        paragraphs: [
          "Earlier reference customers include Evli, Enlight Research and Pörssisäätiö.",
        ],
      },
      {
        id: "get-in-touch",
        title: "Get in touch",
        links: [
          { label: "Request a valuation report", href: "/contact-international" },
          { label: "Get support", href: "/support" },
        ],
      },
    ],
    kind: "company",
    related: [],
  },
  {
    path: "/company-valuation-calculator",
    title: "Company valuation calculator",
    description:
      "Free company valuation calculator. Enter revenue, EBITDA margin and net debt to see a rough enterprise and equity value range from EV/EBITDA multiples.",
    intro:
      "Enter revenue, EBITDA margin and net debt to see a rough value range.",
    sections: [
      {
        id: "how-it-works",
        title: "How it works",
        paragraphs: [
          "EBITDA is revenue × EBITDA margin. Enterprise value (EV) is EBITDA × the low and the high EV/EBITDA multiple. Equity value is enterprise value − net debt.",
          "Net debt is interest-bearing debt minus cash. Enter a negative figure if the company has more cash than debt. Use figures from the same date and the same entity. The currency only labels the figures. Nothing is converted.",
        ],
      },
      {
        id: "example",
        title: "Example with invented figures",
        paragraphs: [
          "Revenue of EUR 800,000 and an EBITDA margin of 12.5% give EBITDA of EUR 100,000. At an assumed multiple of 7, enterprise value is EUR 700,000. With net debt of EUR 80,000, equity value is EUR 620,000.",
        ],
      },
      {
        id: "multiples",
        title: "Where the multiples come from",
        paragraphs: [
          "The industry ranges are fixed assumptions by Valuatum, the same as in our Finnish calculator. They do not follow the market, are not based on completed deals and do not change by country. If you know the multiples of comparable companies, enter those.",
        ],
      },
      {
        id: "what-it-leaves-out",
        title: "What it leaves out",
        paragraphs: [
          "A valuation report covers forecasts, scenarios and several methods. The calculator is not a market price, an offer or investment advice, and it leaves out:",
        ],
        bullets: [
          "Forecasts: growth, investment needs and changes in working capital.",
          "Risks of the company, such as dependence on one customer or on the owner.",
          "Adjustments to earnings, such as an owner’s salary below market level.",
          "Loss-making companies, which an EBITDA multiple cannot value.",
        ],
      },
    ],
    kind: "solution",
    related: [
      "/resources/company-valuation/methods",
      "/resources/company-valuation/what-is-company-valuation",
      "/business-purchase-offer-calculator",
    ],
  },
  {
    path: "/business-purchase-offer-calculator",
    title: "Business purchase offer calculator",
    description:
      "Free business purchase offer calculator. Convert between 100% equity and enterprise value using adjusted EBITDA, cash and interest-bearing debt.",
    intro:
      "See the enterprise value and equity value implied by a business purchase offer, cash and interest-bearing debt.",
    sections: [
      {
        id: "choose-the-offer-basis",
        title: "Choose what the offer represents",
        paragraphs: [
          "Choose a price for 100% of the shares, which is an equity value, or an enterprise value before net debt. Use figures for the same company, ownership scope and date.",
          "Net debt is interest-bearing debt minus cash.",
        ],
      },
      {
        id: "the-value-bridge",
        title: "How equity value and enterprise value relate",
        paragraphs: [
          "For an equity offer, enterprise value = equity value + interest-bearing debt − cash. For an enterprise value offer, equity value = enterprise value − interest-bearing debt + cash.",
          "The EV/EBITDA multiple divides enterprise value by adjusted EBITDA. It is shown when adjusted EBITDA is positive and enterprise value is zero or more.",
        ],
      },
      {
        id: "before-comparing-offers",
        title: "Before comparing offers",
        paragraphs: [
          "Use the result to check the arithmetic in the offer. A company valuation assesses future cash flows and risk.",
        ],
        bullets: [
          "Confirm the offer and financial figures cover the same company, ownership scope, date and currency.",
          "Check how the terms handle cash, debt-like items, working capital and taxes.",
          "Check which costs and one-off items were adjusted when calculating EBITDA.",
        ],
      },
    ],
    kind: "solution",
    related: [
      "/company-valuation-calculator",
      "/resources/company-valuation/methods",
      "/resources/company-valuation/what-is-company-valuation",
    ],
  },
  {
    path: "/privacy-policy",
    title: "Privacy and data handling",
    description:
      "How website enquiries and international report orders handle personal and company information, and where to ask about service-specific terms.",
    intro:
      "This website can prepare report enquiries in your email app. For online international orders, the checkout collects the email and billing details needed to take payment, alongside the selected company and any optional context you provide for the report. Stripe provides the checkout and payment processing. The order information is sent to Valuatum's report service so the report can be prepared and returned through a private order link. The exact retention periods, service-specific legal terms and full processor details are not set out on this page; contact us before ordering if you need them.",
    sections: [
      {
        id: "information-we-collect",
        title: "Information we collect",
        paragraphs: ["Valuatum Estimator may process the following information when you use that service:"],
        bullets: [
          "Account information: name, email address, optional phone number and company details when you register for Estimator.",
          "Financial data: statements and figures you enter for a valuation.",
          "Usage data: pages visited and features used within Estimator.",
          "Technical data: IP address, browser type, device details and service cookies.",
        ],
      },
      {
        id: "how-we-use-your-information",
        title: "How we use your information",
        paragraphs: ["In Valuatum Estimator, we use information to:"],
        bullets: [
          "Provide and maintain our valuation service",
          "Generate valuation reports based on your financial data",
          "Communicate with you about your account and our services",
          "Improve our service and develop new features",
          "Comply with legal obligations",
        ],
      },
      {
        id: "international-report-orders",
        title: "International report orders",
        paragraphs: [
          "Before payment, the order flow checks whether company data is available for the selected company. Coverage and the figures available can vary by company. After payment, you can review and edit the revenue and operating-profit forecast before report generation. The report route uses the company's reporting currency; payment is in euros.",
          "Stripe handles checkout and payment processing. For questions about the data used for an order, its retention, or the applicable order terms, contact Valuatum before paying. This page does not specify a retention period or replace the terms shown during checkout.",
        ],
        links: [
          { label: "Contact Valuatum about an order", href: "mailto:company-valuation@valuatum.com" },
          { label: "Read Stripe's privacy notice", href: "https://stripe.com/privacy" },
        ],
      },
      {
        id: "data-protection",
        title: "Data protection",
        paragraphs: [
          "For information about security measures, data processors or retention in a particular valuation service, contact Valuatum and name the service you use.",
          "We may email you about your enquiry, account or service issues.",
        ],
      },
      {
        id: "cookies",
        title: "Website cookies and embeds",
        paragraphs: [
          "This website does not run its own analytics or advertising trackers. Resource pages include YouTube videos, which connect to an external provider when the player loads or the video is played.",
        ],
      },
      {
        id: "necessary-cookies",
        title: "Cookies in the valuation tools",
        paragraphs: [
          "The valuation tools are separate services. Read the cookie and privacy information shown in the service you use.",
        ],
      },
      {
        id: "non-necessary-cookies",
        title: "Embedded YouTube videos",
        paragraphs: [
          "We use YouTube's privacy-enhanced player at youtube-nocookie.com. YouTube still provides the player, and Google's privacy policy applies to its processing. See YouTube's documentation for how privacy-enhanced mode works.",
        ],
        links: [
          {
            label: "YouTube privacy-enhanced player documentation",
            href: "https://support.google.com/youtube/answer/171780?hl=en",
          },
          {
            label: "Google privacy policy",
            href: "https://policies.google.com/privacy",
          },
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        paragraphs: ["Contact Valuatum about requests to:"],
        bullets: [
          "Access your personal data",
          "Correct inaccurate data",
          "Request deletion of your data",
          "Object to processing of your data",
          "Request data portability",
        ],
      },
      {
        id: "contact-us",
        title: "Contact us",
        paragraphs: [
          "For a question or request about your data, email us and specify the website or valuation service you used.",
          "company-valuation@valuatum.com",
        ],
        links: [
          {
            label: "company-valuation@valuatum.com",
            href: "mailto:company-valuation@valuatum.com",
          },
        ],
      },
    ],
    kind: "company",
    related: [],
  },
  {
    path: "/security",
    title: "Security & data handling",
    description:
      "How Valuatum handles data in online orders, PDF statement uploads and manual valuations, and where to ask about a specific service.",
    intro:
      "Valuation accounts and PDF uploads are handled by separate services. Read the data handling information for the service you use, or email us with a specific question.",
    sections: [
      {
        id: "data-processed-in-valuation-workflows",
        title: "Data used in the separate valuation services",
        bullets: [
          "Account email address",
          "Financial figures you enter",
          "PDF financial statements you upload",
          "Valuation assumptions such as growth rates, discount rates and peer multiples",
        ],
      },
      {
        id: "online-orders",
        title: "Data used in online orders",
        paragraphs: [
          "Payment takes place in Stripe Checkout. We send the selected company, its reporting currency, your email address and any context you add to the report service.",
        ],
      },
      {
        id: "videos",
        title: "Videos",
        paragraphs: [
          "Videos on this website use YouTube’s privacy-enhanced player. The privacy policy describes it.",
        ],
        links: [{ label: "Privacy policy", href: "/privacy-policy" }],
      },
      {
        id: "questions",
        title: "Before you share confidential data",
        paragraphs: [
          "This page does not cover retention periods, processor terms or security certifications. Ask us about the service you plan to use.",
        ],
        links: [
          { label: "company-valuation@valuatum.com", href: "mailto:company-valuation@valuatum.com" },
        ],
      },
    ],
    kind: "company",
    related: ["/privacy-policy", "/support"],
  },
  {
    path: "/contact-finland",
    title: "Finnish company valuation",
    description:
      "Order a Finnish company valuation report, and review its assumptions and results, at arvonmaaritys.fi.",
    intro:
      "Finnish reports are ordered at arvonmaaritys.fi. Search for the company there, order its report, and review the assumptions and results.",
    sections: [],
    kind: "company",
    related: [],
  },
  {
    path: "/contact-international",
    title: "Request a valuation report",
    description:
      "Request an English valuation report for a company in any country. Quote within one business day, PDF report 2–3 business days after you accept.",
    intro:
      "Tell us which company you want valued. You see the price before any work starts.",
    sections: [],
    kind: "company",
    related: [],
  },
  {
    path: "/resources",
    title: "Company valuation guides",
    description:
      "Read company valuation guides on business value, DCF, multiples and book value, with worked examples and explanations of the assumptions.",
    intro:
      "Learn what a valuation tells you, how the methods work and when to use one.",
    sections: [
      {
        id: "what-is-company-valuation",
        title: "What is company valuation?",
        paragraphs: [
          "What a valuation means, how intrinsic value differs from market price, and a video overview.",
        ],
        links: [
          { label: "Read the introduction", href: "/resources/company-valuation/what-is-company-valuation" },
        ],
      },
      {
        id: "company-valuation-methods",
        title: "Company valuation methods",
        paragraphs: [
          "DCF, multiples and book value compared, with examples and when to use each.",
        ],
        links: [
          { label: "Read the methods guide", href: "/resources/company-valuation/methods" },
        ],
      },
      {
        id: "when-to-value-a-company",
        title: "When to value a company",
        paragraphs: [
          "Sales, acquisitions, fundraising, ownership changes and financing.",
        ],
        links: [
          { label: "Read about the uses", href: "/solutions/why-do-you-need-company-valuation" },
        ],
      },
    ],
    kind: "guide",
    related: [],
  },
  {
    path: "/resources/company-valuation/what-is-company-valuation",
    title: "What is company valuation?",
    description:
      "Learn what company valuation is, how to estimate business value using methods like DCF and multiples, and how to generate a valuation report from financial data.",
    intro:
      "Company valuation estimates what a business is worth using financial data, forecasts and methods such as discounted cash flow (DCF) and valuation multiples. Buyers, sellers and investors use it to assess an opportunity and prepare for negotiations.",
    sections: [
      {
        id: "key-takeaways",
        title: "Key takeaways",
        bullets: [
          "Company valuation estimates what a business is worth based on its financials and future prospects.",
          "Compare DCF, multiples and book value where they fit the company and available data.",
          "Value depends on the assumptions used; price is the amount paid in a transaction.",
          "Use a valuation to prepare for buying, selling, raising capital or planning an ownership change.",
        ],
        paragraphs: [
          "A valuation estimates business value for a sale, investment or planning decision. It documents the financial data and assumptions behind that estimate.",
          "Different investors may value the same company differently. One might estimate a technology company at €5 million from its cash flows, while another estimates €8 million because it could combine the business with an existing portfolio.",
          "Price is the amount paid in a transaction. Value is an estimate based on the business and the assumptions of a particular buyer or seller. Negotiation, timing and strategic fit can make the final price differ from the valuation.",
          "The video below explains business valuation. To work with your own figures, register for the manual input tool.",
        ],
        links: [
          {
            label: "register for free",
            href: "https://estimator.valuatum.com/AspAndUserCreation.action?templateAspQueryKey=PPVTemplate&userType=&popup=true",
          },
          {
            label: "How to Value a Company - Business Valuation Explained",
            href: "https://www.youtube.com/watch?v=3_R14_eFCOg",
          },
        ],
        video: {
          id: "3_R14_eFCOg",
          title: "How to value a company - business valuation explained",
        },
      },
      {
        id: "why-is-accurate-company-valuation-important",
        title: "Why is accurate company valuation important?",
        paragraphs: [
          "You may need a company valuation when:",
          "A valuation tool calculates the results while letting you adjust assumptions to reflect what you know about the business.",
        ],
        bullets: [
          "Buying or selling a business: assess offers and explain your proposed price",
          "Raising investment capital: explain your valuation to investors",
          "Strategic planning: track how business decisions affect estimated value",
          "Ownership transitions: estimate share value for buyouts, succession or divorce proceedings",
          "Financing: document your valuation for lenders and creditors",
        ],
      },
      {
        id: "selecting-the-right-valuation-approach",
        title: "Selecting the right valuation approach",
        diagram: "selection",
        paragraphs: [
          "Choose methods that fit the company’s profitability and available data. The diagram below shows the methods used for companies with positive or negative earnings and EBITDA. Comparing methods can help you assess a valuation range.",
        ],
        bullets: [
          "Positive net earnings: ROE-% vs. P/BV, P/E and EV/EBITDA multiples, and discounted cash flow.",
          "Negative net earnings with positive EBITDA: ROE-% vs. P/BV, valuation multiples, EBIT-% vs. P/Sales, and DCF when positive.",
          "Negative net earnings and EBITDA: EBIT-% vs. P/Sales and book value of equity, with DCF included when positive.",
        ],
      },
      {
        id: "company-valuation-methods",
        title: "Company valuation methods",
        paragraphs: [
          "The valuation tools use the following methods where the financial data supports them:",
          "To learn more about these methods and how they are applied in our company valuation software, visit our Company Valuation Methods page.",
        ],
        bullets: [
          "Discounted cash flow (DCF): discounts expected future cash flows to present value",
          "Valuation multiples (P/E, EV/EBITDA): compare the company with publicly traded peers",
          "Book value of equity: use the accounting value of net assets as a reference",
          "ROE vs. P/BV: compare return on equity with price-to-book ratios",
          "EBIT-% vs. P/Sales: compare revenue and operating margins for loss-making companies",
        ],
        links: [
          {
            label: "Company Valuation Methods",
            href: "/resources/company-valuation/methods",
          },
        ],
      },
      {
        id: "get-started-with-company-valuation",
        title: "Get started with company valuation",
        paragraphs: [
          "Enter your financial figures manually or upload a PDF statement to start a valuation.",
        ],
        links: [
          {
            label: "Try Free Valuation Tool",
            href: "/solutions/manual-data-input-company-valuation",
          },
          {
            label: "PDF-Based Valuation",
            href: "/solutions/pdf-based-company-valuation",
          },
          {
            label: "Calculate the value bridge implied by a purchase offer",
            href: "/business-purchase-offer-calculator",
          },
        ],
      },
      {
        id: "what-does-company-valuation-mean",
        title: "What does company valuation mean?",
        paragraphs: [
          "Company valuation is the process of estimating the economic worth of a business using financial data, forecasts, and established methods such as DCF and multiples.",
        ],
      },
      {
        id: "why-is-company-valuation-important",
        title: "Why is company valuation important?",
        paragraphs: [
          "It helps buyers, sellers, investors, and business owners make informed decisions about transactions, fundraising, and strategic planning.",
        ],
      },
      {
        id: "what-is-the-difference-between-value-and-price",
        title: "What is the difference between value and price?",
        paragraphs: [
          "Value estimates what a business is worth based on financial data and assumptions. Price is the amount paid in a transaction and may differ because of negotiation, timing or strategic factors.",
        ],
      },
      {
        id: "how-do-i-calculate-company-value",
        title: "How do I calculate company value?",
        paragraphs: [
          "You can use a company valuation tool that applies methods like DCF, multiples, and comparable analysis to your financial data. The tool generates forecasts and a valuation range.",
        ],
      },
      {
        id: "can-i-value-a-company-for-free",
        title: "Can I value a company for free?",
        paragraphs: [
          "The manual data input service has a free option. PDF-based valuation has free and paid access options. Check the selected service for current limits and prices.",
        ],
      },
    ],
    kind: "guide",
    related: [
      "/resources/company-valuation/methods",
      "/solutions/manual-data-input-company-valuation",
      "/solutions/pdf-based-company-valuation",
    ],
  },
  {
    path: "/resources/company-valuation/methods",
    title: "Company valuation methods",
    description:
      "Detailed guide to company valuation methods including DCF, EBITDA multiples, comparable analysis, and book value. Learn when to use each method and how they are combined.",
    intro:
      "DCF estimates value from future cash flows. Multiples compare a company with market benchmarks, while asset-based methods examine its assets and liabilities. The combination you use depends on profitability, industry and the available data.",
    sections: [
      {
        id: "understanding",
        title: "Understanding business valuation approaches",
        diagram: "methods",
        paragraphs: [
          "Businesses need different valuation approaches. An established manufacturer with predictable cash flows may suit DCF, while a technology startup with negative earnings may need revenue-based comparisons and a closer review of its forecasts.",
          "Comparing methods helps you check the results and identify assumptions that need more review. How much weight you give each method depends on profitability, industry, available data and the purpose of the valuation.",
          "The valuation tool automatically selects and weights appropriate methods based on the company's financial state, using historical data and automatically generated forecasts. Users can review these assumptions and adjust them based on their specific knowledge of the business.",
        ],
        bullets: [
          "Based on history: book value of equity, EBIT-% vs. P/Sales, ROE-% vs. P/BV, and other multiples methods.",
          "Based on future estimates: discounted cash flow, using automatically generated forecasts.",
        ],
      },
      {
        id: "income-based-valuation-models",
        title: "Income-based valuation models",
        paragraphs: [
          "Income-based methods estimate value from the earnings or cash flows a business is expected to generate.",
        ],
      },
      {
        id: "dcf",
        title: "Discounted cash flow (DCF)",
        paragraphs: [
          "DCF estimates a company’s value by forecasting future free cash flows and discounting them to present value. The discount rate reflects the required return on capital.",
        ],
      },
      {
        id: "when-dcf-works-best",
        title: "When DCF works best",
        paragraphs: [
          "DCF is easier to apply when a business has predictable cash flows and stable operations, for example utilities or businesses with long-term contracts. The result still depends on the forecasts and discount rate.",
        ],
      },
      {
        id: "key-assumptions",
        title: "Key assumptions",
        paragraphs: [
          "Review the forecast inputs before using a DCF result. The manual input tool uses the following default assumptions, which users can adjust:",
          "The weighted average cost of capital (WACC) discounts future cash flows. The model estimates the required return on equity using the Capital Asset Pricing Model (CAPM) and includes the company’s borrowing costs in the cost of debt.",
          "Example:",
          "If next year’s free cash flow is €1 million, perpetual growth is 3% and WACC is 10%, the simplified perpetuity value is €1M ÷ (10% - 3%) = approximately €14.3 million. This illustration assumes constant growth and a constant discount rate.",
        ],
        bullets: [
          "Revenue growth settles to GDP growth rate (approximately 3%) in the long term",
          "Operating margins (EBIT %) remain at the weighted average of the past four years",
        ],
      },
      {
        id: "limitations",
        title: "Limitations",
        paragraphs: [
          "DCF valuations are highly sensitive to assumptions about growth rates, margins, and discount rates. Small changes in these inputs can lead to significantly different valuations. The method is less suitable for early-stage companies, turnaround situations, or businesses with highly volatile cash flows.",
        ],
      },
      {
        id: "market-based-valuation-methods",
        title: "Market-based valuation methods",
        paragraphs: [
          "Market-based approaches derive value by comparing a company to similar businesses that have been valued by the market. These methods are grounded in the principle that similar assets should trade at similar prices.",
        ],
      },
      {
        id: "multiples",
        title: "Multiples valuation",
        paragraphs: [
          "In multiples valuation, a company's value is estimated by comparing it to publicly traded peers in the same industry. A key financial metric—such as earnings, EBITDA, or revenue—is multiplied by the average ratio at which comparable companies trade.",
        ],
      },
      {
        id: "how-it-works",
        title: "How it works",
        paragraphs: [
          "Reference companies are typically publicly traded firms with available market prices. The target company's financial figure is multiplied by the average multiple from the peer group, and a private company discount may be applied to account for reduced liquidity.",
          "Example:",
          "Companies A and B operate in the same industry. Company A is publicly traded with a net profit of €10 and a market value of €200, giving it a P/E ratio of 20. Company B, a private firm, has a net profit of €5. If both companies are similar, the estimated value of B would be 20 × €5 = €100.",
        ],
      },
      {
        id: "when-multiples-work-best",
        title: "When multiples work best",
        paragraphs: [
          "Multiples are useful when there are comparable public companies and the target’s financial figures can be compared with theirs. They are often used as benchmarks in acquisition discussions.",
        ],
        links: [
          { label: "Use the free business purchase offer calculator", href: "/business-purchase-offer-calculator" },
        ],
      },
      {
        id: "common-multiples",
        title: "Common multiples",
        bullets: [
          "P/E (price-to-earnings): compares market value with net income for profitable companies",
          "EV/EBITDA: compares enterprise value with operating earnings before depreciation and amortisation",
        ],
      },
      {
        id: "limitations-2",
        title: "Limitations",
        paragraphs: [
          "Multiples do not account for company-specific factors such as unique growth prospects, management quality, or competitive advantages. They reflect only the average market valuation of an industry at a given time.",
        ],
      },
      {
        id: "roe-pbv",
        title: "ROE vs. P/BV",
        paragraphs: [
          "This method establishes a statistical relationship between a company's return on equity (ROE) and its price-to-book ratio (P/BV). Companies generating higher returns on their equity capital typically command higher market valuations relative to their book value.",
        ],
      },
      {
        id: "when-this-method-works-best",
        title: "When this method works best",
        paragraphs: [
          "The ROE vs. P/BV approach is effective for companies with stable and predictable returns on equity, particularly in industries where book value is a meaningful measure of invested capital, such as financial services and manufacturing.",
        ],
      },
      {
        id: "how-it-is-applied",
        title: "How it is applied",
        paragraphs: [
          "If the difference between the current year's and last year's ROE is within 10 percentage points, a weighted average is used. Otherwise, the current year's ROE is applied. The relationship between ROE and P/BV is then estimated statistically from empirical market data.",
          "Example:",
          "A company has €500,000 in book value and generates a 15% return on equity. Statistical analysis of comparable companies shows that firms with 15% ROE typically trade at 1.8× book value. The estimated company value would be €500,000 × 1.8 = €900,000.",
        ],
      },
      {
        id: "limitations-3",
        title: "Limitations",
        paragraphs: [
          "This method is less reliable for companies with highly volatile profitability or those undergoing significant operational changes that affect ROE.",
        ],
      },
      {
        id: "ebit-psales",
        title: "EBIT-% vs. P/Sales",
        paragraphs: [
          "For companies that are not currently profitable, traditional earnings-based multiples cannot be applied. This method uses the statistical relationship between operating margin (EBIT-%) and price-to-sales ratio among publicly traded companies.",
        ],
      },
      {
        id: "when-this-method-works-best-2",
        title: "When this method works best",
        paragraphs: [
          "This approach is specifically designed for unprofitable companies that have revenue but negative earnings. It is commonly applied to growth-stage companies, startups, or businesses undergoing restructuring.",
        ],
      },
      {
        id: "key-assumption",
        title: "Key assumption",
        paragraphs: [
          "The method assumes that the company will eventually achieve the average operating margin of its industry. The current price-to-sales ratio reflects the market's expectation of future profitability.",
          "Example:",
          "A startup has €2 million in revenue but is currently unprofitable with a -5% EBIT margin. Statistical analysis shows that companies in its industry with similar margin profiles trade at 0.8× revenue. The estimated value would be €2M × 0.8 = €1.6 million, reflecting the market's expectation of future profitability.",
        ],
      },
      {
        id: "limitations-4",
        title: "Limitations",
        paragraphs: [
          "This method is only applicable to loss-making companies and relies heavily on the assumption that profitability will eventually be achieved.",
        ],
      },
      {
        id: "book-value",
        title: "Asset-based valuation",
        paragraphs: [
          "Asset-based methods value a company based on the worth of its underlying assets rather than its earnings potential. These approaches are most relevant when a company's assets have significant standalone value.",
        ],
      },
      {
        id: "book-value-of-equity",
        title: "Book value of equity",
        paragraphs: [
          "Book value of equity is an accounting reference: the carrying value of assets minus the carrying value of liabilities. It reflects items such as share capital, retained earnings, and reserves. It does not measure the proceeds shareholders would receive from selling the assets or liquidating the company.",
        ],
      },
      {
        id: "when-book-value-works-best",
        title: "When book value works best",
        paragraphs: [
          "Book value can provide an accounting reference for asset-intensive businesses, holding companies, and financial institutions. It is not a guaranteed minimum company value. An asset-sale or liquidation analysis must separately assess realizable asset values, the liabilities to settle, and disposal costs.",
          "Example:",
          "A real estate holding company records €10 million in assets and €6 million in liabilities. Its book value of equity is €10M - €6M = €4 million. Actual sale proceeds for shareholders could differ because property sale prices, liabilities, and disposal costs may differ from those accounting amounts.",
        ],
      },
      {
        id: "limitations-5",
        title: "Limitations",
        paragraphs: [
          "For most operating businesses, book value is not a meaningful indicator of market value. Companies with strong earnings, competitive advantages, or growth potential are typically worth far more than their book value. Conversely, distressed companies may have book values that overstate their actual worth due to impaired assets.",
        ],
      },
      {
        id: "selecting",
        title: "Selecting the right valuation approach",
        diagram: "selection",
        paragraphs: [
          "The appropriate combination of valuation methods depends on a company's financial situation. Three key financial indicators—net income, EBITDA, and DCF valuation—determine which methods are applicable.",
        ],
        bullets: [
          "Positive net earnings: ROE-% vs. P/BV, P/E and EV/EBITDA multiples, and discounted cash flow.",
          "Negative net earnings with positive EBITDA: ROE-% vs. P/BV, valuation multiples, EBIT-% vs. P/Sales, and DCF when positive.",
          "Negative net earnings and EBITDA: EBIT-% vs. P/Sales and book value of equity, with DCF included when positive.",
        ],
      },
      {
        id: "profitable-companies-green-path",
        title: "Profitable companies (green path)",
        paragraphs: [
          "When a company has positive net income, all major valuation methods are available. In practice, a common approach is to combine four methods: ROE vs. P/BV, Discounted Cash Flow, EV/EBITDA multiples, and P/E multiples. These methods are weighted to produce a final valuation.",
          "Compare the results from these methods and investigate differences before choosing the final weights.",
        ],
      },
      {
        id: "negative-earnings-positive-operating-profit-yellow-path",
        title: "Negative earnings, positive EBITDA (yellow path)",
        paragraphs: [
          "When net income is negative but EBITDA remains positive, valuation options become more limited. The P/E multiple cannot be used (as it would produce a negative value), but EV/EBITDA remains applicable because EBITDA is positive.",
          "If DCF valuation also produces a negative result, it is excluded from the final calculation, and the valuation relies primarily on EV/EBITDA.",
        ],
      },
      {
        id: "deeply-unprofitable-companies-purple-path",
        title: "Deeply unprofitable companies (purple path)",
        paragraphs: [
          "When both net income and EBITDA are negative, valuation options are highly constrained. Only two methods remain applicable: book value of equity and EBIT-% vs. P/Sales.",
          "If DCF produces a positive value despite current losses (reflecting expected future profitability), it can be included in the final valuation.",
        ],
      },
      {
        id: "the-challenge-of-valuing-loss-making-companies",
        title: "The challenge of valuing loss-making companies",
        paragraphs: [
          "Loss-making company valuations depend heavily on forecasts of recovery and future profitability. Review those assumptions closely; a change in the expected recovery can have a large effect on value.",
        ],
      },
      {
        id: "applying",
        title: "Applying multiple valuation methods",
        paragraphs: [
          "The manual input tool selects methods from the company’s financial profile, calculates a value for each applicable method, and combines the results using built-in weights.",
          "In the tool, users can review and adjust revenue growth, operating margins, discount rates and other assumptions. Compare scenarios to see which inputs have the greatest effect on value.",
        ],
      },
      {
        id: "faq-methods",
        title: "What is the best valuation method?",
        paragraphs: [
          "The choice depends on the company and available data. DCF uses expected cash flows, multiples use market comparisons, and asset-based approaches assess the assets and liabilities. Compare applicable methods before choosing the weights.",
        ],
      },
      {
        id: "when-should-i-use-dcf-valuation",
        title: "When should I use DCF valuation?",
        paragraphs: [
          "DCF works best for established companies with predictable cash flows. It is less suitable for early-stage companies or businesses with highly volatile earnings.",
        ],
      },
      {
        id: "what-are-valuation-multiples",
        title: "What are valuation multiples?",
        paragraphs: [
          "Multiples compare a company's financial metrics (such as earnings or EBITDA) to the market values of similar public companies, providing a relative benchmark.",
        ],
      },
      {
        id: "how-does-the-tool-select-which-methods-to-apply",
        title: "How does the tool select which methods to apply?",
        paragraphs: [
          "The manual input tool selects methods from the company's financial profile, including whether earnings and EBITDA are positive or negative.",
        ],
      },
      {
        id: "can-i-adjust-the-valuation-weights",
        title: "Can I adjust the valuation weights?",
        paragraphs: [
          "Yes. The tool applies built-in weighting logic by default, but users can review and adjust assumptions, forecasts, and method parameters.",
        ],
      },
    ],
    kind: "guide",
    related: [],
  },
  {
    path: "/solutions/manual-data-input-company-valuation",
    title: "Value a company from your own figures",
    description:
      "Enter financial figures in Valuatum Estimator to estimate business value. Review the forecast, compare scenarios and create a report.",
    intro:
      "Enter the figures in Valuatum Estimator, review the forecast and create a report.",
    sections: [
      {
        id: "overview",
        title: "What you can do in Estimator",
        bullets: [
          "Edit forecasts for sales, operating profit and investments",
          "Compare methods, including DCF, P/E and EV/EBITDA",
          "Build your own scenarios",
          "Compare the company with peers where data is available",
          "Create a valuation report",
        ],
        links: [
          { label: "Open the demo", href: "https://estimator-demo.valuatum.com" },
          { label: "Key features", href: "/solutions/manual-data-input-company-valuation/key-features" },
          { label: "User manual", href: "/solutions/manual-data-input-company-valuation/user-manual" },
          { label: "Sign in", href: "https://estimator.valuatum.com/" },
        ],
      },
      {
        id: "estimator-premium",
        title: "Estimator Premium",
        paragraphs: [
          "Premium adds your logo and lets you choose the tables, figures and graphs in the report. You can also create accounts for colleagues or clients. Custom report templates cost a one-time fee.",
          "Earlier prices were €100 per month, €240 for three months and €600 per year. Ask for current prices.",
        ],
        links: [
          { label: "Ask about Premium", href: "mailto:contact@valuatum.com" },
        ],
      },
      {
        id: "sample-report-pdf",
        title: "Earlier report example",
        paragraphs: [
          "An example of the Estimator report format. The current layout can differ.",
        ],
        links: [
          {
            label: "Open the example PDF",
            href: "https://www.valuatum.com/wp-content/uploads/sites/10/2025/11/DemoCompanyValuationReport.pdf",
          },
        ],
        image: {
          src: "/legacy-assets/legacy-manual-input-sample-report.png",
          alt: "Sample company valuation report (earlier interface)",
        },
      },
    ],
    kind: "solution",
    related: [
      "/solutions/pdf-based-company-valuation",
      "/resources/company-valuation/methods",
      "/support/faq",
    ],
  },
  {
    path: "/solutions/manual-data-input-company-valuation/key-features",
    title: "Key features",
    description:
      "Explore key features like editable assumptions, scenarios, peer comparisons, and valuation report export.",
    intro:
      "Valuatum Estimator lets you enter company financials, generate forecasts, compare valuation methods and create reports. Watch the preview video below to see the interface.",
    sections: [
      {
        id: "overview",
        title: "What Estimator does",
        bullets: [
          "Create automatic valuation reports and estimates",
          "Peer comparisons; earlier service documentation described up to 200,000 companies",
          "Create and modify your own scenarios with easy-to-use tools",
          "Compare results from several valuation methods",
        ],
        links: [
          {
            label: "Valuatum Estimator Key Features",
            href: "https://www.youtube.com/watch?v=RCqo-1ph-Gs",
          },
          {
            label: "Register for manual input valuation",
            href: "https://estimator.valuatum.com/AspAndUserCreation.action?templateAspQueryKey=PPVTemplate&userType=&popup=true",
          },
        ],
        video: {
          id: "RCqo-1ph-Gs",
          title: "Valuatum Estimator key features",
        },
      },
      {
        id: "how-does-the-system-work",
        title: "How does the system work?",
        paragraphs: [
          "The business valuation and analysis system is designed for professional organizations and individual users. Enter financial figures, generate estimates, review assumptions, and create a report.",
          "The tool combines historical figures, industry data and forecasts. It selects methods and weights based on the company’s financial position and explains them in the report. Read the valuation methods guide for details.",
        ],
        bullets: [
          "Enter your company's financials through our online data form and save to Valuatum database",
          "Valuatum system creates a valuation estimate using several multiples valuation methods.",
          "View financial statements and key figures, generate forecasts, adjust them, and create a valuation report.",
        ],
        image: {
          src: "/legacy-assets/legacy-ProductFeatures_kuuva-1024x519.png",
          alt: "Business valuation tool workflow (earlier interface)",
        },
        links: [
          {
            label: "valuation methods",
            href: "/resources/company-valuation/methods",
          },
        ],
      },
    ],
    kind: "solution",
    related: [
      "/resources/company-valuation/methods",
      "/solutions/manual-data-input-company-valuation",
      "/solutions/manual-data-input-company-valuation/user-manual",
      "/resources/company-valuation/what-is-company-valuation",
      "/support/faq",
    ],
  },
  {
    path: "/solutions/manual-data-input-company-valuation/user-manual",
    title: "User manual",
    description:
      "Step-by-step instructions for entering data, editing assumptions, and creating valuation reports in Valuatum Tools.",
    intro:
      "Use this guide to enter data, generate and adjust forecasts, create reports, and review formulas in Valuatum Estimator. The screenshots show an earlier interface. Contact support during European business hours if your service looks different.",
    sections: [
      {
        id: "notice-that-the-data-can-be-entered-in-one-minute",
        title: "Start with summary figures",
        paragraphs: [
          "You can start with summary financial figures and add detail later. Review the results before using the report.",
          'See more in "Entering your own data" section.',
        ],
      },
      {
        id: "log-into-the-system",
        title: "Log into the system",
        paragraphs: [
          "Enter your username and password to sign in. If you have forgotten either, click 'I forgot my password' and follow the instructions.",
        ],
        image: {
          src: "/legacy-assets/legacy-kirjautuminen.png",
          alt: "Valuatum Estimator login screen (earlier interface)",
        },
      },
      {
        id: "personal-info",
        title: "Personal Info",
        paragraphs: [
          "Open 'Personal Info' to edit your account details. Keep your email address up to date so you can receive password reset instructions. A red asterisk marks required fields; phone number and address are optional. Read the service's privacy information for data handling details. We may email you about service issues.",
        ],
        image: {
          src: "/legacy-assets/legacy-basic-information.png",
          alt: "Personal information form in Valuatum Estimator (earlier interface)",
        },
      },
      {
        id: "changing-the-password",
        title: "Changing the password",
        paragraphs: [
          "Open 'Password' under 'Personal Info'. Enter your old password and the new password twice, then click update. Follow the password requirements shown in your service. If you have forgotten your password, click 'I forgot my password' on the login page.",
        ],
        image: {
          src: "/legacy-assets/legacy-password.png",
          alt: "Password change form in Valuatum Estimator (earlier interface)",
        },
      },
      {
        id: "entering-your-own-data",
        title: "Entering your own data",
        image: {
          src: "/legacy-assets/legacy-estimator_data_entry.png",
          alt: "Financial data entry form with income statement and balance sheet fields (earlier interface)",
        },
        paragraphs: [
          "Enter your financial figures on 'Data entry'. Instructions appear at the top of the page. Red cells contain invalid inputs that must be corrected before saving. Pink cells have an unexpected sign, such as negative net sales; the model can still be saved. Hover over a pink cell to read the warning. Check the figures before continuing.",
        ],
      },
      {
        id: "summary",
        title: "Summary",
        bullets: [
          "Fill in the company information.",
          "Fill in the latest fiscal year in column Y-1. Other columns can be empty.",
          "Make sure that the fiscal year dates do not overlap.",
          "Make sure that total assets are equal to total equity + liabilities.",
          "Save the model by pressing Save. This saves your financial figures into database; you can view them in the 'Company Views' page.",
        ],
      },
      {
        id: "the-data-can-be-entered-in-one-minute",
        title: "Add financial detail",
        paragraphs: [
          "For an initial estimate, you can enter a summary amount in one of its subitems. For example, enter total intangible assets under Other capitalised long-term expenditures. Review the results and add the full financial information when it is available.",
          "If you want the report to be even more accurate, you can always return to the 'Data entry' page and complete the rest of the financial information.",
        ],
        image: {
          src: "/legacy-assets/legacy-Screenshot-Estimaattorin-tutoriaaliin.jpg",
          alt: "Example of entering summary figures for a quick valuation (earlier interface)",
        },
      },
      {
        id: "company-views",
        title: "Company Views",
        paragraphs: [
          "Open 'Company Views' to see your financial figures and calculated ratios. You can also generate forecasts and valuation reports from this page.",
        ],
      },
      {
        id: "generate-estimates",
        title: "Generate estimates",
        image: {
          src: "/legacy-assets/legacy-CV-overview.png",
          alt: "Company Views page showing financial data, estimates, and report generation (earlier interface)",
        },
        paragraphs: [
          "Generate forecasts before creating the valuation report. The tool uses the figures on 'Data entry' and predefined rules to estimate future years. Forecast years have an 'e' next to them. The date below the year shows the fiscal year end: 2014/12 means December 2014. Use the arrows to move through the table.",
        ],
      },
      {
        id: "changing-the-estimates",
        title: "Changing the estimates",
        paragraphs: [
          "After generating the estimates, you can make changes to them by clicking 'Change estimates'. All the numbers displayed in blue font can be changed. Click the number, insert the new value and click the update button or press Enter. Some numbers are shown in black – these cannot be changed directly, as they are calculated from other values (e.g. net earnings, balance sheet total).",
          "It is possible to change the value of single income statement or balance sheet items, but using estimate parameters is usually much more efficient. Estimate parameters are in the section 'Estimate Parameters' on this page. Changing estimates is optional. Review the automatic forecasts to decide whether they fit the company before using the valuation.",
        ],
        image: {
          src: "/legacy-assets/legacy-change-estimates_1.png",
          alt: "Editing forecast estimates with editable blue-highlighted cells (earlier interface)",
        },
      },
      {
        id: "generate-valuation-report",
        title: "Generate valuation report",
        paragraphs: [
          "This screenshot shows the earlier report format. For current examples, visit the sample reports page.",
          "After generating forecasts, click 'Generate Valuation Report' to create a PDF using the historical financial data and estimates.",
        ],
        image: {
          src: "/legacy-assets/legacy-geenrate-valuation-report.png",
          alt: "Generate Valuation Report button in Valuatum Estimator (earlier interface)",
        },
      },
      {
        id: "formula-window",
        title: "Formula Window",
        paragraphs: [
          "The Company Views page displays many financial ratios and key figures that can be calculated in more than one way. In the Valuatum system, you can access the formulas easily: click the name of a variable to open a new window. In this window, the calculations are presented in detail. The name of the variable is in the top left corner.",
        ],
        image: {
          src: "/legacy-assets/legacy-formulas-for-variable.png",
          alt: "Formula detail window showing how a financial variable is calculated (earlier interface)",
        },
      },
      {
        id: "formulas-used-in-variables",
        title: "Formulas used in variables",
        paragraphs: [
          "Most of the variables are calculated using only basic arithmetic operators (+, -, /, *, ^). However, some variables require more complicated calculations. The table below explains the various functions used in the more complicated formulas.",
        ],
        bullets: [
          "Function: action",
          "abs(x): gives the absolute value of x",
          "ceil(x): rounds the number up to the closest integer",
          "exp(x), e^x: calculates e to the power of x",
          "floor(x): rounds the number down to the closest integer",
          "if(c,x,y): if c is true, returns x, otherwise returns y",
          "log(x), ln(x): calculates the natural logarithm of the number",
          "max(x,y): returns whichever of x and y is larger",
          "min(x,y): returns whichever of x and y is smaller",
          "round(x): rounds x to the closest integer using conventional rounding rules",
          "sqrt(x): calculates the square root of x",
        ],
      },
      {
        id: "estimate-parameters",
        title: "Estimate parameters",
        paragraphs: [
          "Single row items in the balance sheet and income statement can be changed directly, but often the easier way is to use the estimate parameters that can be found in the 'Financial Statements' tab below the income statement and balance sheet. Parameter values can be changed using the process outlined in section 'Company Views' under the headline 'Changing the Estimates'.",
        ],
        image: {
          src: "/legacy-assets/legacy-estimate-parameters.png",
          alt: "Estimate parameters table with growth, EBIT, depreciation, and tax rate fields (earlier interface)",
        },
      },
      {
        id: "income-statement-estimate-parameters",
        title: "Income statement estimate parameters",
        paragraphs: [
          "There are four estimate parameters that directly affect the income statement: net sales growth, EBIT %, Depreciation % and Tax rate %.",
        ],
        bullets: [
          "Net sales growth calculates net sales from the previous year's value.",
          "EBIT % is calculated as EBIT / net sales.",
          "Depreciation % has an effect on both balance sheet and income statement.",
          "Tax rate % affects paid income taxes.",
        ],
      },
      {
        id: "valuation-method-used-by-valuatum",
        title: "Valuation method used by valuatum",
        image: {
          src: "/legacy-assets/legacy-valuaatiopolku_valuatum_en1.png",
          alt: "Valuation method selection flow diagram showing paths for profitable and unprofitable companies (earlier interface)",
        },
        paragraphs: [
          "The picture above is a representation of the valuation paths used in the Valuatum system. Depending on the current and estimated financial situation of a company, different valuation methods are used.",
          "More information on the individual methods can be found on the valuation methods page. For a broader introduction, see what company valuation is.",
        ],
        links: [
          {
            label: "valuation methods",
            href: "/resources/company-valuation/methods",
          },
          {
            label: "what company valuation is",
            href: "/resources/company-valuation/what-is-company-valuation",
          },
        ],
      },
      {
        id: "balancing-assets-and-equity-liabilities",
        title: "Balancing assets and equity/liabilities",
        paragraphs: [
          "A company's balance sheet assets must always be equal to the sum of equity and liabilities. When balance sheet estimates are changed, there is a temporary difference between the two sides; however, the Valuatum system evens them out automatically.",
        ],
      },
      {
        id: "assets-liabilities",
        title: "Assets > liabilities",
        paragraphs: [
          "In case there are more assets on the balance sheet than there are equity and liabilities, the system generates additional liabilities to balance the sides of the balance sheet. The difference is added to current and non-current loans from credit institutions.",
        ],
      },
      {
        id: "equity-and-liabilities-assets",
        title: "Equity and liabilities > assets",
        paragraphs: [
          "When equity and liabilities exceed assets, the system adds the difference to 'Cash (generated)'.",
        ],
      },
    ],
    kind: "solution",
    related: [
      "/resources/company-valuation/methods",
      "/resources/company-valuation/what-is-company-valuation",
      "/solutions/manual-data-input-company-valuation",
      "/solutions/manual-data-input-company-valuation/key-features",
      "/support",
      "/support/faq",
    ],
  },
  {
    path: "/solutions/pdf-based-company-valuation",
    title: "Value a company from a PDF statement",
    description:
      "Upload a PDF financial statement to extract key figures and estimate company value. Edit assumptions and generate a valuation report.",
    intro:
      "Upload a financial statement for a company in any country. The service extracts the figures, builds a forecast and estimates the value.",
    sections: [
      {
        id: "from-statement-to-report",
        title: "From statement to report",
        diagram: "pdf-process",
        paragraphs: [
          "Check the extracted figures against the statement before you use the report. Extraction depends on the file, and scanned PDFs may need more review.",
        ],
        video: {
          id: "TkujkI6Riu4",
          title: "How PDF-based company valuation works",
        },
      },
      {
        id: "what-the-report-covers",
        title: "What the PDF service includes",
        bullets: [
          "Editable forecasts and assumptions",
          "Up to five valuation methods, where the data supports them",
          "Key figures and a credit risk analysis",
          "Industry and peer comparisons",
          "A PDF report with your adjusted figures",
        ],
        image: {
          src: "/legacy-assets/legacy-pdf-import-report.png",
          alt: "Company valuation report from the PDF service (earlier interface)",
        },
        links: [
          { label: "How the methods work", href: "/resources/company-valuation/methods" },
        ],
      },
      {
        id: "norwegian-accounts",
        title: "Norwegian companies",
        paragraphs: [
          "We can fetch the published accounts for you.",
        ],
        links: [
          { label: "Find a Norwegian company", href: serviceLinks.norway },
        ],
      },
      {
        id: "service-access",
        title: "Sign in",
        links: [
          { label: "Sign in to PDF analysis", href: "https://pdfanalysis.valuatum.com/Login.action" },
        ],
      },
    ],
    kind: "solution",
    related: [
      "/solutions/manual-data-input-company-valuation",
      "/support/faq",
    ],
  },
  {
    path: "/solutions/danish-company-valuation",
    title: "Danish company valuation",
    description: countryOrderLinksEnabled
      ? "Order a valuation report in English or Danish for an eligible Danish company. Search by name or CVR number. €79 including applicable VAT."
      : "Request an English valuation report for a Danish company. Search by name or CVR number. Quote within one business day.",
    intro: "Find the company and get a valuation report.",
    orderCountry: "DK",
    sections: [
      {
        id: "data-and-currency",
        title: "Data and currency",
        paragraphs: [
          "The report uses financial statements in Valuatum’s Danish company database. Available years and fields vary by company, and some companies have no usable accounts.",
          "Online reports need the company’s published revenue. Many smaller Danish companies publish gross profit instead. For those, request a quote or use your own figures.",
          "Figures stay in the company’s reporting currency, DKK or EUR.",
        ],
        links: [
          { label: "Request a quote", href: "/contact-international?country=Denmark" },
          { label: "Use your own figures", href: "/solutions/manual-data-input-company-valuation" },
        ],
      },
      {
        id: "valuation-methods",
        title: "How to read the result",
        paragraphs: [
          "The valuation is an estimate based on the available data and assumptions. The price a buyer and seller agree can differ.",
        ],
        links: [
          { label: "Read a Danish sample report (JYSK A/S, PDF)", href: "/reports/jysk-as-english-example.pdf" },
          { label: "How the methods work", href: "/resources/company-valuation/methods" },
        ],
      },
      {
        id: "creditreports",
        title: "Danish company information",
        paragraphs: [
          "CreditReports.dk is a separate service with Danish company information and its own reports and prices.",
        ],
        links: [
          { label: "Browse CreditReports.dk", href: "https://companies.creditreports.dk/en/" },
        ],
      },
    ],
    kind: "solution",
    related: [],
  },
  {
    path: "/solutions/swedish-company-valuation",
    title: "Swedish company valuation",
    description: countryOrderLinksEnabled
      ? "Order a valuation report in English or Swedish for an eligible Swedish company, with figures in SEK. €79 including applicable VAT."
      : "Request an English valuation report for a Swedish company, with figures in SEK. Quote within one business day.",
    intro: "Find the company and get a valuation report.",
    orderCountry: "SE",
    sections: [
      {
        id: "coverage-and-input",
        title: "Data and currency",
        paragraphs: [
          "The report uses annual reports filed with Bolagsverket. Coverage is partial: some companies are missing, and the available years or figures can be incomplete.",
          "Figures stay in SEK.",
        ],
      },
      {
        id: "valuation-methods",
        title: "How to read the result",
        paragraphs: [
          "The valuation is an estimate based on the available data and assumptions. The price a buyer and seller agree can differ.",
        ],
        links: [
          { label: "Read a sample report", href: "/sample-report" },
          { label: "How the methods work", href: "/resources/company-valuation/methods" },
        ],
      },
    ],
    kind: "solution",
    related: [],
  },
  {
    path: "/solutions/norwegian-company-valuation",
    title: "Norwegian company valuation",
    description:
      "Find a Norwegian company and value it from its latest published accounts. The first report is free with an account.",
    intro: "Find the company and value it from its latest published accounts.",
    orderCountry: "NO",
    sections: [
      {
        id: "how-it-works",
        title: "How it works",
        bullets: [
          "Choose the company. We fetch its latest published accounts from the Brønnøysund register.",
          "The accounts go to our PDF service. Create an account there to open the report.",
          "Check the extracted figures against the accounts and adjust the assumptions.",
        ],
      },
      {
        id: "valuation-methods",
        title: "How to read the result",
        paragraphs: [
          "The valuation is an estimate based on the extracted figures and assumptions. The price a buyer and seller agree can differ.",
        ],
        links: [
          { label: "Request a quote for an English report instead", href: "/contact-international?country=Norway" },
          { label: "How the methods work", href: "/resources/company-valuation/methods" },
        ],
      },
    ],
    kind: "solution",
    related: [],
  },
  {
    path: "/solutions/finnish-company-valuation",
    title: "Finnish company valuations",
    description:
      "Search for a Finnish company and order a valuation report through arvonmaaritys.fi.",
    intro:
      "Finnish companies have their own service. Search for the company at arvonmaaritys.fi, order its report, and review the assumptions and results there.",
    sections: [
      {
        id: "another-route",
        title: "Use your own statements",
        paragraphs: ["If you have the financial statements, you can also upload them as a PDF."],
        links: [
          { label: "Upload a PDF statement", href: "/solutions/pdf-based-company-valuation" },
        ],
      },
    ],
    kind: "solution",
    related: [],
  },
  {
    path: "/solutions/international-company-valuation",
    title: "Valuation for any other country",
    description:
      "Request a valuation report for a company in any country. Quote within one business day, PDF report 2–3 business days after you accept.",
    intro:
      "Send us the company name and country. We check what data is available and quote a price.",
    sections: [
      {
        id: "price-and-payment",
        title: "Why we quote each report",
        paragraphs: [
          "The price depends on the data available for the company and the scope of the report. You see the price before any work starts.",
        ],
      },
      {
        id: "have-the-financial-statements",
        title: "Use your own statements",
        paragraphs: [
          "If you have the financial statements, upload a PDF or enter the figures yourself.",
        ],
        links: [
          { label: "Upload a PDF statement", href: "/solutions/pdf-based-company-valuation" },
          { label: "Enter the figures", href: "/solutions/manual-data-input-company-valuation" },
        ],
      },
    ],
    kind: "solution",
    related: [],
  },
  {
    path: "/solutions/why-do-you-need-company-valuation",
    title: "Why do you need company valuation?",
    description:
      "Learn when to use a business valuation for a sale, fundraising, ownership change or financing, and which assumptions affect the estimate.",
    intro:
      "Use a company valuation to prepare for a sale, assess an investment, raise capital or plan an ownership change. Reviewing the data, forecasts and assumptions helps you explain the estimated value to the people involved.",
    sections: [
      {
        id: "who-uses-company-valuation-tools",
        title: "Who uses company valuation tools?",
        bullets: [
          "Founders and CEOs: estimate company value when raising capital, preparing a sale or planning an ownership change.",
          "Buyers and sellers: review a valuation and its assumptions before negotiating.",
          "Financial advisors: prepare reports documenting the data, forecasts, methods and scenarios.",
          "Investors: screen opportunities using consistent methods and compare the assumptions.",
          "Accountants: use valuations as supporting analysis for audit, tax and compliance work, subject to professional review of the purpose, assumptions and requirements.",
        ],
      },
      {
        id: "overview",
        title: "When a valuation helps",
        paragraphs: [
          "A valuation helps you estimate business value, compare it with peers, and examine the drivers and risks behind the result.",
          "Company valuation is useful in many different situations, for example:",
          'If you wish to learn more, visit our "What Is Company Valuation?" guide or explore the specific valuation methods we use.',
        ],
        bullets: [
          "To estimate company value and assess the growth potential of your business",
          "To buy or sell a business at a fair price",
          "For partner investments or buyouts",
          "When planning changes in ownership or succession",
          "When considering funding opportunities or bank financing",
        ],
        links: [
          {
            label: '"What Is Company Valuation?"',
            href: "/resources/company-valuation/what-is-company-valuation",
          },
          {
            label: "valuation methods",
            href: "/resources/company-valuation/methods",
          },
          {
            label: "Company valuation explained – Valuatum Tools",
            href: "https://www.youtube.com/watch?v=vHu7WsCF-5Y",
          },
        ],
        video: {
          id: "vHu7WsCF-5Y",
          title: "Company valuation explained – Valuatum Tools",
        },
      },
      {
        id: "business-sales-acquisitions",
        title: "Business sales & acquisitions",
        paragraphs: [
          "A valuation gives buyers and sellers an estimate to discuss before agreeing a price. Both parties can review the financial data, forecasts and assumptions behind it.",
          "An owner preparing to sell can use a valuation to assess offers. A buyer considering several targets can compare them using consistent methods and assumptions.",
        ],
        links: [
          { label: "Calculate the equity and enterprise value implied by an offer", href: "/business-purchase-offer-calculator" },
        ],
      },
      {
        id: "investment-decisions-fundraising",
        title: "Investment decisions & fundraising",
        paragraphs: [
          "Investors use valuations to assess opportunities and negotiate deal terms. Founders seeking capital need to explain the forecasts and assumptions that support their proposed value.",
          "A startup seeking seed funding must justify its pre-money value. An established company raising growth equity also needs to explain the data, forecasts and methods behind its estimate.",
        ],
      },
      {
        id: "strategic-planning-performance-tracking",
        title: "Strategic planning & performance tracking",
        paragraphs: [
          "Tracking a valuation over time can help management assess how investment, growth and margin changes affect business value.",
          "R&D investment may reduce current profit while increasing forecast cash flows. An underperforming business unit may reduce the estimated value of the whole company. In both cases, the conclusion depends on the forecast assumptions.",
        ],
      },
      {
        id: "ownership-changes-shareholder-transitions",
        title: "Ownership changes & shareholder transitions",
        paragraphs: [
          "Partner buyouts, inheritance, divorce settlements and employee share schemes may require a valuation of the shares being transferred. The purpose and applicable requirements determine the scope of the analysis.",
          "A family succession or co-founder exit needs a documented basis for pricing the shares. Agree the valuation date, scope and assumptions before relying on the result.",
        ],
      },
      {
        id: "financing-lending",
        title: "Financing & lending",
        paragraphs: [
          "A valuation can support financing discussions by documenting the business’s earnings, assets and expected cash flows. Lenders assess these alongside their own credit criteria.",
          "Review debt levels alongside forecast cash flows to assess how borrowing affects the company and its shareholders.",
        ],
      },
      {
        id: "company-valuation-supports-better-decisions",
        title: "Using the valuation to compare decisions",
        paragraphs: [
          "Use the valuation to examine which assumptions drive the result. Management can then compare the effects of changes in revenue, margins, investment and financing.",
          "Compare scenarios for revenue growth, margins, discount rates and terminal value to see how sensitive the estimate is.",
        ],
      },
      {
        id: "how-often-should-a-company-be-valued",
        title: "How often should a company be valued?",
        paragraphs: [
          "Choose a review schedule that fits the business and the purpose of the valuation. Update the financial data and forecasts when performance or market conditions change.",
          "Review the valuation when you receive an acquisition offer, raise capital, bring in a partner or see a substantial change in financial performance.",
        ],
      },
      {
        id: "how-a-company-valuation-tool-helps",
        title: "How a company valuation tool helps",
        paragraphs: [
          "A valuation tool calculates results from financial data and forecasts. You still need to check the inputs and decide whether the assumptions fit the business.",
          "Upload a financial statement or enter the figures manually, review the data, adjust assumptions and create a report.",
          "Before sharing a report with investors, buyers or the board, check that it documents the inputs, forecasts and methods used.",
        ],
      },
      {
        id: "get-started-with-company-valuation",
        title: "Get started with company valuation",
        paragraphs: [
          "Choose a valuation service based on the financial data you have.",
        ],
        links: [
          {
            label: "Manual Data Input (Free)",
            href: "/solutions/manual-data-input-company-valuation",
          },
          {
            label: "PDF Statement Valuation",
            href: "/solutions/pdf-based-company-valuation",
          },
          {
            label: "FAQ",
            href: "/support/faq",
          },
        ],
      },
    ],
    kind: "solution",
    related: [
      "/resources/company-valuation/what-is-company-valuation",
      "/resources/company-valuation/methods",
      "/solutions/manual-data-input-company-valuation",
      "/solutions/pdf-based-company-valuation",
      "/support/faq",
    ],
  },
];

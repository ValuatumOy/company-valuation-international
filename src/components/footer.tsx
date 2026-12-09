import Link from "next/link";
import { Arrow, Mark } from "./icon";
import { company, serviceLinks } from "@/lib/site";

const groups = [
  {
    title: "Value a company",
    links: [
      ["Danish companies", "/solutions/danish-company-valuation"],
      ["Swedish companies", "/solutions/swedish-company-valuation"],
      ["Norwegian companies", "/solutions/norwegian-company-valuation"],
      ["Finnish companies", serviceLinks.finland],
      ["Other countries", "/solutions/international-company-valuation"],
      ["From a PDF statement", "/solutions/pdf-based-company-valuation"],
      ["From your own figures", "/solutions/manual-data-input-company-valuation"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["Sample reports", "/sample-report"],
      ["Valuation calculator", "/company-valuation-calculator"],
      ["Offer calculator", "/business-purchase-offer-calculator"],
      ["Valuation guides", "/resources"],
      ["Valuation methods", "/resources/company-valuation/methods"],
      ["Why value a company?", "/solutions/why-do-you-need-company-valuation"],
    ],
  },
  {
    title: "Valuatum",
    links: [
      ["About Valuatum", "/about-us"],
      ["Contact", "/contact-international"],
      ["Support", "/support"],
      ["Frequently asked questions", "/support/faq"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link className="brand" href="/">
            <Mark />
            <span>
              company<span className="brand-light">valuation</span>
              <small>by Valuatum</small>
            </span>
          </Link>
          <a className="direct-email" href="mailto:company-valuation@valuatum.com">
            company-valuation@valuatum.com
          </a>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => href.startsWith("https:") ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ) : (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {company.legalName}, Business ID {company.businessId}, {company.city}, Finland</span>
        <div>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/security">Security</Link>
          <a href="https://www.valuatum.com/">
            Valuatum.com <Arrow diagonal />
          </a>
        </div>
      </div>
    </footer>
  );
}

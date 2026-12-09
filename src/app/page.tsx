import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icon";
import { Faq, homeFaqs } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { OfferTable } from "@/components/offer-facts";
import { ReportPreview } from "@/components/report-preview";
import { countryLinks } from "@/lib/offers";
import { countryOrderLinksEnabled, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Company Valuation | Understand Your Business Value",
  "Find a Danish, Swedish, Norwegian or Finnish company, upload a financial statement or request a quote for another country. Read sample valuation reports.",
  "/",
);

const reportPrice = (language: string) => countryOrderLinksEnabled ? `English or ${language} report, €79` : "English report by quote";

const countries = [
  { name: "Denmark", terms: reportPrice("Danish"), href: countryLinks.DK },
  { name: "Sweden", terms: reportPrice("Swedish"), href: countryLinks.SE },
  { name: "Norway", terms: "First report free", href: countryLinks.NO },
  { name: "Finland", terms: "Order at arvonmaaritys.fi", href: countryLinks.FI },
];

const otherRoutes = [
  { name: "I have a PDF statement", terms: "First report free", href: "/solutions/pdf-based-company-valuation" },
  { name: "I have the figures", terms: "Enter them yourself", href: "/solutions/manual-data-input-company-valuation" },
  { name: "I want a rough estimate", terms: "Free calculator", href: "/company-valuation-calculator" },
  { name: "I have a purchase offer", terms: "Free offer calculator", href: "/business-purchase-offer-calculator" },
  { name: "Another country", terms: "Quote in one business day", href: "/solutions/international-company-valuation" },
];

const guides = [
  { title: "What is company valuation?", href: "/resources/company-valuation/what-is-company-valuation" },
  { title: "How the methods work", href: "/resources/company-valuation/methods" },
  { title: "When to value a company", href: "/solutions/why-do-you-need-company-valuation" },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-copy">
          <h1>What is your company worth?</h1>
          <p>
            Get a valuation report with the forecast, the methods and the assumptions behind the estimate.
          </p>
        </div>
        <nav className="start-panel" id="solutions" aria-labelledby="start-title">
          <h2 id="start-title">Where is the company registered?</h2>
          <div className="country-grid">
            {countries.map((country) => {
              const external = country.href.startsWith("https:");
              return (
                <Link
                  className="country-card"
                  key={country.name}
                  href={country.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <h3>{country.name} <Arrow diagonal={external} /></h3>
                  <p>{country.terms}</p>
                </Link>
              );
            })}
          </div>
          <ul className="route-list">
            {otherRoutes.map((route) => (
              <li key={route.href}>
                <Link href={route.href}>
                  <strong>{route.name}</strong>
                  <span>{route.terms}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="hero-reports" href="/sample-report">
          <span className="hero-covers">
            <Image className="hero-report hero-report-left" src="/reports/covers/harvia-oyj.webp" alt="" width={827} height={1170} sizes="220px" />
            <Image className="hero-report hero-report-right" src="/reports/covers/jysk-as-english-example.webp" alt="" width={827} height={1170} sizes="220px" />
            <Image className="hero-report" src="/reports/covers/nvidia-english-example.webp" alt="" width={827} height={1170} sizes="(max-width: 600px) 45vw, 260px" preload />
          </span>
          <span className="text-link">Read a sample report <Arrow /></span>
        </Link>
      </section>
      <section className="section" id="report">
        <div className="section-heading">
          <h2>What the report shows</h2>
          <Link className="text-link" href="/sample-report">All sample reports <Arrow /></Link>
        </div>
        <ReportPreview />
      </section>
      <section className="section" id="how-it-works">
        <div className="section-heading">
          <h2>Price and delivery</h2>
        </div>
        <OfferTable />
        <p className="preview-source">
          A valuation is an estimate based on financial data and assumptions. An agreed sale price can differ.
        </p>
      </section>
      <section className="faq-section">
        <div className="faq-heading">
          <h2>Common questions</h2>
          <Link className="text-link" href="/support/faq">
            All questions <Arrow />
          </Link>
        </div>
        <Faq items={homeFaqs} />
      </section>
      <section className="section guides-section">
        <div className="section-heading">
          <h2>Learn how businesses are valued</h2>
        </div>
        <ul className="route-list guide-list">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href}><strong>{guide.title}</strong><Arrow /></Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="closing-cta">
        <h2>Start with your company</h2>
        <div>
          <a className="button" href="#solutions">
            Choose a country <Arrow />
          </a>
          <Link className="text-link" href="/contact-international">
            Request a quote <Arrow />
          </Link>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </main>
  );
}

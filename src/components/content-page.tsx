import Link from "next/link";
import { Suspense } from "react";
import Image from "next/image";
import { contentPages, type ContentPage, type ContentSection } from "@/content/pages";
import { Arrow } from "./icon";
import { ContactForm } from "./contact-form";
import { JsonLd } from "./json-ld";
import { canonicalUrl, countryOrderLinksEnabled, siteUrl, serviceLinks } from "@/lib/site";
import { countryLinks, offers, type Offer } from "@/lib/offers";
import { contentBreadcrumbs, contentSchemaType, isValuationArticle } from "@/lib/content-seo";
import imageSizes from "@/content/image-sizes.json";
import { ValuationDiagram } from "./valuation-diagram";
import { NorwegianAccounts } from "./norwegian-accounts";
import { OfferFacts } from "./offer-facts";
import { PdfDrop } from "./pdf-drop";
import { ValuationCalculator } from "./valuation-calculator";
import { BusinessOfferCalculator } from "./offer-calculator";
import { CountryQuoteSearch } from "./country-quote-search";

const actions: Record<string, { label: string; href: string }> = {
  "/solutions/manual-data-input-company-valuation": {
    label: "Register for manual valuation",
    href: serviceLinks.manualRegistration,
  },
  "/solutions/finnish-company-valuation": {
    label: "Visit arvonmaaritys.fi",
    href: serviceLinks.finland,
  },
  "/contact-finland": {
    label: "Visit arvonmaaritys.fi",
    href: serviceLinks.finland,
  },
  "/solutions/international-company-valuation": {
    label: "Request a quote",
    href: serviceLinks.reportRequest,
  },
};

const pageOffers: Record<string, Offer> = {
  "/solutions/pdf-based-company-valuation": offers.pdf,
  "/solutions/manual-data-input-company-valuation": offers.manual,
  "/solutions/international-company-valuation": offers.other,
};

const legacyNote = "Earlier interface. Your screen may look different.";
const sizes = imageSizes as Record<string, { width: number; height: number }>;

function SectionImage({ image, collapsed }: { image: NonNullable<ContentSection["image"]>; collapsed: boolean }) {
  const figure = (
    <figure className="legacy-figure">
      <Image
        src={image.src}
        alt={image.alt}
        width={sizes[image.src]?.width || 1000}
        height={sizes[image.src]?.height || 650}
        sizes="(max-width: 800px) 90vw, 760px"
        style={{ width: "100%", height: "auto" }}
      />
      <figcaption>{legacyNote}</figcaption>
    </figure>
  );
  return collapsed ? <details className="legacy-details"><summary>Show a screenshot</summary>{figure}</details> : figure;
}

function SectionBody({ section, collapsed }: { section: ContentSection; collapsed: boolean }) {
  return (
    <>
      {section.paragraphs?.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      {section.bullets && (
        <ul>
          {section.bullets.map((text, i) => (
            <li key={i}>{text}</li>
          ))}
        </ul>
      )}
      {section.facts && (
        <dl className="offer-facts company-facts">
          {section.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
      {section.diagram && <ValuationDiagram kind={section.diagram} />}
      {section.image && <SectionImage image={section.image} collapsed={collapsed} />}
      {section.video && (
        <figure className="video-figure">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${section.video.id}`}
            title={section.video.title}
            width="760"
            height="428"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <figcaption>Playing this video connects to YouTube.</figcaption>
        </figure>
      )}
      {section.links && (
        <div className="article-links">
          {section.links.map((link, i) => (
            <a
              href={link.href}
              key={i}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {link.label}
              <Arrow diagonal={link.href.startsWith("http")} />
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function PageTool({ page }: { page: ContentPage }) {
  const country = page.orderCountry;
  const offer = country ? offers[country] : pageOffers[page.path];
  if (!offer) return null;
  const orderOnline = country && country !== "NO" && countryOrderLinksEnabled;
  return (
    <div className={country || page.path.includes("pdf-based") ? "search-layout" : undefined}>
      {country === "NO" ? <NorwegianAccounts />
        : orderOnline ? (
          <section className="search-panel" id="company-search">
            <h2>Check a company and order</h2>
            <p>Search by name or registration number. We check the company’s data before you pay.</p>
            <a className="button" href={countryLinks[country]}>
              {country === "DK" ? "Search Danish companies" : "Search Swedish companies"} <Arrow />
            </a>
          </section>
        )
        : country ? <CountryQuoteSearch country={country} />
        : page.path.includes("pdf-based") ? <PdfDrop /> : null}
      <OfferFacts offer={offer} />
    </div>
  );
}

export function ContentPageView({ page }: { page: ContentPage }) {
  const action = actions[page.path];
  const { sections } = page;
  const related = page.related
    ?.map((path) => contentPages.find((item) => item.path === path))
    .filter((item): item is ContentPage => !!item);
  const isContact = page.path === "/contact-international";
  const isFaq = page.path === "/support/faq";
  const isFinland = page.path === "/solutions/finnish-company-valuation" || page.path === "/contact-finland";
  const showContents = !isFaq && sections.length > 4;
  const collapsed = page.path !== "/solutions/manual-data-input-company-valuation/user-manual" && page.path !== "/about-us";
  const breadcrumbs = contentBreadcrumbs(page, contentPages);
  const isArticle = isValuationArticle(page);
  const faqSections = sections.filter(
    (section) => section.title.endsWith("?") && (section.paragraphs?.length || section.bullets?.length),
  );
  return (
    <main id="main">
      <div className="page-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          {breadcrumbs.map((item, i) => (
            <span key={item.path} style={{ display: "contents" }}>
              {i > 0 && <Arrow />}
              {i === breadcrumbs.length - 1 ? (
                <span aria-current="page">{item.title}</span>
              ) : <Link href={item.path}>{item.title}</Link>}
            </span>
          ))}
        </nav>
        <h1>{page.title}</h1>
        <p className="intro">{page.intro}</p>
        {isArticle && <p>By <Link href="/about-us">Valuatum Oy</Link></p>}
        <PageTool page={page} />
        {page.path === "/company-valuation-calculator" && <ValuationCalculator />}
        {page.path === "/business-purchase-offer-calculator" && <BusinessOfferCalculator />}
        {action && (
          <div className="actions">
            <a
              className="button"
              href={action.href}
              target={action.href.startsWith("https:") ? "_blank" : undefined}
              rel={action.href.startsWith("https:") ? "noopener noreferrer" : undefined}
            >
              {action.label}
              <Arrow diagonal={action.href.startsWith("https:")} />
            </a>
            {isFinland && (
              <a className="text-link" href={serviceLinks.finlandSample} target="_blank" rel="noopener noreferrer">
                View Finnish sample report <Arrow diagonal />
              </a>
            )}
          </div>
        )}
      </div>
      <div className={`content-shell${showContents ? "" : " content-shell-single"}`}>
        {showContents && (
          <aside className="page-toc">
            <h2>On this page</h2>
            <nav aria-label="Page contents">
              {sections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
        )}
        <article className="article-content">
          {isContact && (
            <div className="search-layout">
              <Suspense fallback={<p>To request a report, email company-valuation@valuatum.com with the company name and country.</p>}>
                <ContactForm />
              </Suspense>
              <aside className="offer-aside">
                <h2>What happens next</h2>
                <ol className="step-list">
                  <li>Within one business day, we tell you what data is available and send a quote.</li>
                  <li>You accept the quote. You pay by invoice.</li>
                  <li>We send the English PDF report 2–3 business days after you accept.</li>
                </ol>
                <Link className="text-link" href="/sample-report">Read a sample report</Link>
              </aside>
            </div>
          )}
          {isFaq
            ? sections.map((section, i) => (
              <div key={section.id} className="faq-list">
                {section.group && section.group !== sections[i - 1]?.group && <h2>{section.group}</h2>}
                <details id={section.id}>
                  <summary>
                    <h3>{section.title}</h3>
                    <i aria-hidden="true"><span /><span /></i>
                  </summary>
                  <SectionBody section={section} collapsed={collapsed} />
                </details>
              </div>
            ))
            : sections.map((section) => (
              <section className="article-section" key={section.id} id={section.id}>
                <h2>{section.title}</h2>
                <SectionBody section={section} collapsed={collapsed} />
              </section>
            ))}
          {related?.length ? (
            <div className="related-pages">
              <h2>Keep exploring</h2>
              {related.map((item) => (
                item.path === "/solutions/finnish-company-valuation" || item.path === "/contact-finland" ? (
                  <a key={item.path} href={serviceLinks.finland} target="_blank" rel="noopener noreferrer">
                    Finnish valuations at arvonmaaritys.fi <Arrow diagonal />
                  </a>
                ) : <Link key={item.path} href={item.path}>
                  {item.title}
                  <Arrow />
                </Link>
              ))}
            </div>
          ) : null}
        </article>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": `${canonicalUrl(page.path)}#breadcrumb`,
          itemListElement: breadcrumbs.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.title,
              item: canonicalUrl(item.path),
          })),
        }}
      />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": contentSchemaType(page),
        "@id": `${canonicalUrl(page.path)}#webpage`,
        url: canonicalUrl(page.path),
        name: page.title,
        description: page.description,
        inLanguage: "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        publisher: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${canonicalUrl(page.path)}#breadcrumb` },
        ...(isArticle ? { mainEntity: { "@id": `${canonicalUrl(page.path)}#article` } } : {}),
        ...(page.path === "/about-us" ? { mainEntity: { "@id": `${siteUrl}/#organization` } } : {}),
      }} />
      {isArticle && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${canonicalUrl(page.path)}#article`,
            headline: page.title,
            description: page.description,
            inLanguage: "en",
            mainEntityOfPage: { "@id": `${canonicalUrl(page.path)}#webpage` },
            author: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Valuatum Oy", url: canonicalUrl("/about-us") },
            publisher: { "@id": `${siteUrl}/#organization` },
          }}
        />
      )}
      {faqSections.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqSections.map((section) => ({
              "@type": "Question",
              name: section.title,
              acceptedAnswer: {
                "@type": "Answer",
                text: [...(section.paragraphs || []), ...(section.bullets || [])].join(" "),
              },
            })),
          }}
        />
      )}
    </main>
  );
}
